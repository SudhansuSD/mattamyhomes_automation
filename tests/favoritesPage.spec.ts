/**
 * ENV=STAGE LOCATION=USA npx playwright test tests/favoritesPage.spec.ts --project=Chrome
 * Favorites ("Homes I Love") validation: page shell, empty state and the
 * cross-page save -> view -> remove workflow.
 */

import { expect, type Page, test } from '@playwright/test';
import { getLocationConfig, getLocationKey } from '../config/locations/locationConfig';
import { CommunityPage } from '../pages/CommunityPage';
import { type FavoriteKind, FavoritesPage } from '../pages/FavoritesPage';
import { PlanDetailPage } from '../pages/PlanDetailPage';
import { QMIPage } from '../pages/QMIPage';
import type { SearchablePage } from '../pages/SearchablePage';
import { SearchPage } from '../pages/SearchPage';
import { annotate, Severity } from '../utils/reporting/allureMeta';

const locationKey = getLocationKey();
const location = getLocationConfig(locationKey);

/** How each detail page is reached: its page object and the configured value to search for. */
const DETAIL_PAGES: ReadonlyArray<{
  kind: FavoriteKind;
  label: string;
  open: (page: Page) => SearchablePage;
  value: string;
}> = [
  {
    kind: 'community',
    label: 'community',
    open: (page) => new CommunityPage(page),
    value: location.community,
  },
  {
    kind: 'plan',
    label: 'plan',
    open: (page) => new PlanDetailPage(page),
    value: location.planName,
  },
  {
    kind: 'qmi',
    label: 'quick move-in home',
    open: (page) => new QMIPage(page),
    value: location.qmiAddress,
  },
];

test.describe(`Favorites Page - ${location.country}`, () => {
  let favoritesPage: FavoritesPage;

  test.beforeEach(async ({ page }) => {
    favoritesPage = new FavoritesPage(page);
    await annotate({
      location: location.country,
      feature: 'Favorites',
      owner: 'QA Automation',
      severity: Severity.NORMAL,
      tags: ['regression'],
    });
  });

  test(`@regression | ${location.country} | Favorites page should load with a valid shell`, async () => {
    await test.step('Navigate to Favorites', async () => {
      await favoritesPage.navigateToFavorites(locationKey);
    });
    await test.step('Validate page shell', async () => {
      await favoritesPage.validatePageShell();
    });
    await test.step('Validate header Go to Favorites link', async () => {
      await favoritesPage.validateHeaderFavoritesLink();
    });
  });

  test(`@regression | ${location.country} | Favorites page should show an empty state with no saved homes`, async ({
    page,
  }) => {
    await test.step('Clear any previously saved favorites', async () => {
      await page.context().clearCookies();
    });
    await test.step('Navigate to Favorites', async () => {
      await favoritesPage.navigateToFavorites(locationKey);
      await page
        .evaluate(() => {
          try {
            window.localStorage.clear();
            window.sessionStorage.clear();
          } catch {
            /* storage may be unavailable */
          }
        })
        .catch(() => undefined);
      await favoritesPage.navigateToFavorites(locationKey);
    });
    await test.step('Validate empty state', async () => {
      await favoritesPage.validateEmptyState();
    });
  });

  test(`@regression | ${location.country} | Saving a home from search should surface it on Favorites`, async ({
    page,
  }) => {
    const searchPage = new SearchPage(page);

    await test.step('Open search results', async () => {
      await searchPage.searchAndValidateByValue('market', location.market);
    });

    let saved = false;
    await test.step('Save the first home from search results', async () => {
      saved = await favoritesPage.saveFirstVisibleHome();
    });

    // Assert, not skip: search cards always have a favorite control, so absence is a regression.
    expect(saved, 'Search result cards should expose a favorite control to save a home').toBe(true);

    await test.step('Open the Favorites page', async () => {
      await favoritesPage.navigateToFavorites(locationKey);
      await favoritesPage.validatePageShell();
    });

    await test.step('Validate the saved home is listed', async () => {
      await favoritesPage.validateSavedHomesPresent();
    });

    await test.step('Remove the saved home', async () => {
      await favoritesPage.removeFirstSavedHome();
    });
  });

  test.describe('Saving from detail pages', () => {
    for (const detail of DETAIL_PAGES) {
      test(`@regression | ${location.country} | Saving a ${detail.label} from its detail page should list it on Favorites`, async ({
        page,
      }) => {
        await test.step(`Open the ${detail.label} detail page`, async () => {
          await detail.open(page).searchAndValidateByValue(detail.kind, detail.value);
        });

        const savedName =
          await test.step(`Save the ${detail.label} with its favorite toggle`, async () =>
            favoritesPage.saveCurrentDetailPage(detail.kind));

        await test.step('Open the Favorites page', async () => {
          await favoritesPage.navigateToFavorites(locationKey);
        });

        await test.step(`Validate the ${detail.label} is listed`, async () => {
          await favoritesPage.validateSavedItemListed(detail.kind, savedName);
        });

        await test.step(`Remove the ${detail.label} from Favorites`, async () => {
          await favoritesPage.removeSavedItem(savedName);
        });
      });
    }
  });
});
