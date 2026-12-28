import { expect, Locator, Page } from '@playwright/test';
import { getEnvConfig } from '../config/environments/envConfig';
import { getLocationConfig, LocationKey } from '../config/locations/locationConfig';
import { escapeRegex, getFooter } from '../utils/web/pageObjectUtils';
import { BasePage } from './BasePage';
import { Header } from './Header';

/* Favorites ("Homes I Love") page object, plus saving a home via the heart toggle on cards. */

/** What a detail page can save: a community, a plan, or a quick move-in home. */
export type FavoriteKind = 'community' | 'plan' | 'qmi';

/** The Favorites results tab each kind of saved item is listed under. */
const FAVORITES_TAB: Record<FavoriteKind, string> = {
  community: 'Communities',
  plan: 'Plans',
  qmi: 'Quick Move-Ins',
};

export class FavoritesPage extends BasePage {
  static readonly PATH = '/favorites';

  readonly header: Locator;
  readonly main: Locator;
  readonly footer: Locator;

  /** Sets up the page object with the locators it needs. */
  constructor(page: Page) {
    super(page);

    this.header = page.locator('header').first();
    this.main = page.locator('main').first();
    this.footer = getFooter(page);
  }

  /** Gets the unsaved favorite controls, matched by aria-label since they are role="button" divs, not buttons. */
  private unsavedFavoriteToggles(): Locator {
    return this.page.locator('[aria-label^="Add " i][aria-label$=" to favorites" i]:visible');
  }

  /** Gets only the already-saved favorite controls. */
  private savedFavoriteToggles(): Locator {
    return this.page.locator('[aria-label^="Remove " i][aria-label$=" from favorites" i]:visible');
  }

  /** Opens the Favorites page through the header link on the country home page. */
  async navigateToFavorites(overrideLocation?: LocationKey): Promise<void> {
    await this.step('Navigate to Favorites', async () => {
      const { envName } = getEnvConfig();
      const location = getLocationConfig(overrideLocation);
      const header = new Header(this.page);

      await this.reportValue(
        'Navigating to Favorites',
        `ENV=${envName} | COUNTRY=${location.country} | ENTRY=header Go to Favorites link`,
      );

      await this.navigate(overrideLocation);
      await header.verifyFavoritesLinkVisible();
      await header.clickFavorites();

      await this.ensurePageRendered();
      await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
      await this.ensureConfiguredCountrySelected(overrideLocation);
      await this.waitForPageReady();
    });
  }

  /** Checks the Favorites page shell (title, route, header, footer). */
  async validatePageShell(): Promise<void> {
    await this.step('Validate Favorites page shell', async () => {
      await this.assertPageTitle(
        /Homes I Love \| Mattamy Homes/i,
        'Favorites page title should match expected value',
      );
      await this.assertPageUrl(
        new RegExp(`${escapeRegex(FavoritesPage.PATH)}(?:\\?.*)?$`, 'i'),
        'Favorites should keep the expected route',
      );
      await this.assertAttached(
        this.header,
        'Favorites should keep the global header mounted',
        15_000,
      );
      await this.assertAttached(
        this.footer,
        'Favorites should keep the global footer mounted',
        15_000,
      );
    });
  }

  /** Checks the header exposes the "Go to Favorites" link. */
  async validateHeaderFavoritesLink(): Promise<void> {
    await this.step('Validate header Go to Favorites link', async () => {
      await new Header(this.page).verifyFavoritesLinkVisible();
    });
  }

  /** Checks the no-saved-homes empty state, identified by title since the page renders no h1. */
  async validateEmptyState(): Promise<void> {
    await this.step('Validate Favorites empty state', async () => {
      await expect(this.page, 'Favorites page should expose its "Homes I Love" title').toHaveTitle(
        /Homes I Love/i,
        { timeout: 20_000 },
      );

      await expect(
        this.page.getByText(/No Results Found/i).first(),
        'With no saved homes the Favorites page should show a no-results state',
      ).toBeVisible({ timeout: 20_000 });

      expect(
        await this.getSavedCardCount(),
        'With no saved homes the Favorites page should list no saved cards',
      ).toBe(0);
    });
  }

  /** Saves the first visible home on the current page; returns whether a toggle was found. */
  async saveFirstVisibleHome(): Promise<boolean> {
    return this.step('Save first visible home via favorite toggle', async () => {
      // Favorite controls render per card, so wait for the cards before looking for them.
      await expect
        .poll(() => this.page.locator('#ProductInfo').count(), {
          message: 'Search results should render before saving a favorite',
          timeout: 45_000,
        })
        .toBeGreaterThan(0);

      const toggles = this.unsavedFavoriteToggles();

      const found = await toggles
        .first()
        .waitFor({ state: 'visible', timeout: 15000 })
        .then(() => true)
        .catch(() => false);

      if (!found) {
        await this.reportValue('No favorite toggle found on the current page');
        return false;
      }

      const toggle = toggles.first();
      const homeName = ((await toggle.getAttribute('aria-label')) ?? '')
        .replace(/^Add\s+/i, '')
        .replace(/\s+to favorites$/i, '');
      await toggle.scrollIntoViewIfNeeded().catch(() => undefined);
      await toggle.click();

      // The control relabels to "Remove ... from favorites" once the save registers.
      await expect(
        this.page
          .getByRole('button', { name: `Remove ${homeName} from favorites`, exact: true })
          .first(),
        `Favorite toggle for ${homeName} should switch to the saved state after clicking`,
      ).toBeVisible({ timeout: 10_000 });

      await this.settle(1000);
      await this.reportValue('Saved first visible home to favorites');
      return true;
    });
  }

  /** Checks at least one saved home renders on the Favorites page. */
  async validateSavedHomesPresent(): Promise<void> {
    await this.step('Validate saved homes are listed', async () => {
      await expect
        .poll(async () => this.getSavedCardCount(), {
          message: 'Favorites page should list at least one saved home after saving',
          timeout: 15000,
        })
        .toBeGreaterThan(0);

      await this.reportValue('Saved homes on Favorites page', await this.getSavedCardCount());
    });
  }

  /** Removes the first saved home and validates the list shrinks. */
  async removeFirstSavedHome(): Promise<void> {
    await this.step('Remove first saved home', async () => {
      const before = await this.getSavedCardCount();
      if (before === 0) {
        await this.reportValue('No saved homes to remove (skipping)');
        return;
      }

      const toggle = this.savedFavoriteToggles().first();
      await toggle.scrollIntoViewIfNeeded().catch(() => undefined);
      await toggle.click();
      await this.settle(1000);

      await expect
        .poll(async () => this.getSavedCardCount(), {
          message: 'Removing a favorite should reduce the saved-homes count',
          timeout: 12000,
        })
        .toBeLessThan(before);
    });
  }

  /** The detail page's own heart: the community hero button, or the plan/QMI title-bar toggle. */
  private detailFavoriteToggle(): Locator {
    // Card hearts are <button>s outside the hero, so neither selector reaches them. Desktop and
    // phone title bars both render, so only the on-screen copy counts.
    return this.page
      .locator(
        '#HeaderPlanPage [aria-pressed][aria-label*="favorite" i], div[role="button"][aria-pressed][aria-label*="favorite" i]',
      )
      .filter({ visible: true });
  }

  /** Scrolls until the detail page's heart is on screen; plan and QMI title bars slide in on scroll. */
  private async revealDetailFavoriteToggle(): Promise<Locator> {
    const toggle = this.detailFavoriteToggle();

    await expect
      .poll(
        async () => {
          if (await toggle.count()) {
            return true;
          }
          await this.page.mouse.wheel(0, 600);
          return false;
        },
        {
          message: 'The detail page should show its own favorite toggle',
          timeout: 20_000,
          intervals: [500],
        },
      )
      .toBe(true);

    return toggle.first();
  }

  /**
   * Saves the open community, plan or QMI page with its own heart and returns the saved name.
   * Favorites are stored for the browser session, so the save is proven by the item appearing on
   * the Favorites page in the same session; the heart's aria-pressed is reported, not asserted,
   * because the community heart saves without flipping it.
   */
  async saveCurrentDetailPage(kind: FavoriteKind): Promise<string> {
    return this.step(`Save this ${kind} with its favorite toggle`, async () => {
      const name = (await this.page.getByRole('heading', { level: 1 }).first().innerText()).trim();
      const toggle = await this.revealDetailFavoriteToggle();

      await expect(toggle, `${name} should start unsaved`).toHaveAttribute('aria-pressed', 'false');
      await toggle.click();

      await this.reportValue(`Saved ${kind} to favorites`, name);
      await this.reportValue(
        `${kind} heart aria-pressed after saving`,
        await toggle.getAttribute('aria-pressed'),
      );
      return name;
    });
  }

  /** The Favorites results tab for one kind of item, named "<tab> <count>". */
  private favoritesTab(kind: FavoriteKind): Locator {
    return this.page
      .getByRole('button', { name: new RegExp(`^${FAVORITES_TAB[kind]}\\s+\\d+`, 'i') })
      .filter({ visible: true })
      .first();
  }

  /** The Remove control on a saved item's card. */
  private removeFavoriteControl(name: string): Locator {
    return this.page.getByRole('button', { name: `Remove ${name} from favorites`, exact: true });
  }

  /** Checks a saved item is counted on its Favorites tab and listed with a Remove control. */
  async validateSavedItemListed(kind: FavoriteKind, name: string): Promise<void> {
    await this.step(`Validate ${name} is listed under ${FAVORITES_TAB[kind]}`, async () => {
      const tab = this.favoritesTab(kind);

      await expect(
        tab,
        `${FAVORITES_TAB[kind]} tab should count the saved ${kind}`,
      ).toHaveAccessibleName(new RegExp(`^${FAVORITES_TAB[kind]}\\s+[1-9]`, 'i'), {
        timeout: 20_000,
      });
      await tab.click();
      await expect(
        this.removeFavoriteControl(name),
        `${name} should be listed on Favorites with a Remove control`,
      ).toBeVisible({ timeout: 15_000 });
    });
  }

  /** Removes a saved item from the Favorites page and checks it is no longer listed. */
  async removeSavedItem(name: string): Promise<void> {
    await this.step(`Remove ${name} from favorites`, async () => {
      const remove = this.removeFavoriteControl(name);

      await remove.scrollIntoViewIfNeeded();
      await remove.click();
      await expect(remove, `${name} should leave Favorites once removed`).toBeHidden({
        timeout: 12_000,
      });
    });
  }

  /** Gets the number of saved-home cards currently rendered. */
  private async getSavedCardCount(): Promise<number> {
    const cards = this.page.locator('#ProductInfo:visible, [class*="card" i]:has(a[href]):visible');
    return cards.count();
  }
}
