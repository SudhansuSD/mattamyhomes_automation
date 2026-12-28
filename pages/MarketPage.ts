import { Locator, Page, expect } from '@playwright/test';
import { getEnvConfig } from '../config/environments/envConfig';
import { escapeRegex, getNormalizedText } from '../utils/web/pageObjectUtils';
import {
  clickSubmit,
  expectInvalidEmailErrorInForm,
  expectRequiredErrorsInForm,
  fillLeadFormByFormId,
  fillLeadFormFields,
  getSubmitButton,
  getInvalidLeadData,
  getValidLeadData,
} from '../utils/leadform/leadFormHelper';
import { BasePage } from './BasePage';

export interface MarketConfig {
  name: string;
  url: string;
}

export class MarketPage extends BasePage {
  /** The market page's main heading. */
  readonly heading: Locator;

  /** The hero banner at the top of the market page. */
  readonly heroSection: Locator;

  /** The section holding the community cards. */
  readonly communitySection: Locator;

  /** The market lead form. */
  readonly leadForm: Locator;

  /** The Discover Our Homes section heading. */
  readonly discoverOurHomesSection: Locator;

  /** The links into plan and quick move-in search results. */
  readonly marketSearchLinks: Locator;

  /** The confirmation modal shown after a successful submission. */
  readonly successDialogModal: Locator;

  /** Sets up the page object with the locators it needs. */
  constructor(page: Page) {
    super(page);

    this.heading = page.locator('#HeaderPlanPage h1');
    this.heroSection = page.locator('#HeaderPlanPage');
    this.communitySection = page.locator('#CommunityCards');
    this.leadForm = page
      .getByRole('group')
      .filter({
        has: page.getByRole('combobox', { name: /Community of Interest/i }),
      })
      .filter({
        has: page.getByRole('button', { name: /submit/i }),
      });
    this.discoverOurHomesSection = page.locator('h2:has-text("Discover our homes")');
    this.marketSearchLinks = page.locator('a[href*="/search"][href*="productType="]');
    this.successDialogModal = page.locator('.ReactModal__Content');
  }

  // UTIL HELPERS

  /** Returns the community cards - the list items that actually link somewhere. */
  private getCommunityCards(section = this.communitySection): Locator {
    return section.locator('li').filter({
      has: this.page.locator('a[href]'),
    });
  }

  /** Returns a community card's title text. */
  private async getCommunityCardTitle(card: Locator): Promise<string> {
    const title = card.locator('h2, h3, h4, a div.block, a').first();
    return getNormalizedText(title);
  }

  /** Builds a heading matcher that accepts any of the market's configured aliases. */
  private getMarketNamePattern(marketName: string): RegExp {
    const aliases = marketName
      .split('||')
      .map((name) => name.trim())
      .filter(Boolean);
    const escapedAliases = aliases.flatMap((name) => {
      const escapedName = escapeRegex(name);
      const andVariant = escapedName.replace(/-/g, '\\s+(?:-|and)\\s+');

      return [escapedName, andVariant];
    });

    return new RegExp(`(?:${escapedAliases.join('|')})`, 'i');
  }

  /** Builds a URL matcher that also accepts the market's known redirect targets. */
  private getMarketUrlPattern(market: MarketConfig): RegExp {
    const paths = [market.url];

    if (market.url === '/florida/sarasota-bradenton') {
      paths.push('/florida/sarasota');
    }

    return new RegExp(`(?:${paths.map((path) => escapeRegex(path)).join('|')})(?:\\?.*)?$`, 'i');
  }

  /** Finds the community cards section, falling back to the Explore Communities heading. */
  private async getCommunitySection(): Promise<Locator | null> {
    if (await this.communitySection.count()) {
      return this.communitySection.first();
    }

    const communityHeading = this.page
      .getByRole('heading', {
        name: /Explore (our )?communities/i,
      })
      .first();

    await communityHeading.waitFor({ state: 'attached', timeout: 5000 }).catch(() => undefined);

    if (!(await communityHeading.count())) {
      return null;
    }

    return communityHeading.locator('xpath=ancestor::*[.//li][1]');
  }

  /** Returns the Discover Our Homes section, or null when the market has none. */
  private async getDiscoverOurHomesSection(): Promise<Locator | null> {
    await this.discoverOurHomesSection
      .waitFor({ state: 'attached', timeout: 5000 })
      .catch(() => undefined);

    if (!(await this.discoverOurHomesSection.count())) {
      return null;
    }

    // The heading has no <section> of its own, so use the nearest ancestor holding its links.
    return this.discoverOurHomesSection.locator('xpath=ancestor::*[.//a][1]');
  }

  /** Returns the community cards section scrolled into view, or null when it is not shown. */
  private async getVisibleCommunitySection(): Promise<Locator | null> {
    const communitySection = await this.getCommunitySection();

    if (!communitySection || !(await this.isSectionVisible(communitySection))) {
      return null;
    }

    await this.prepareSection(communitySection);

    return communitySection;
  }

  /** Scrolls a section into view and waits for the page to settle. */
  private async prepareSection(section: Locator): Promise<void> {
    await section.scrollIntoViewIfNeeded();
    await this.waitForPageReady();
  }

  /** The thank-you message shown after the lead form is submitted. */
  private get formSuccessMessage(): Locator {
    return this.page.getByText(/Thank you for your interest in Mattamy Homes/i).last();
  }

  // NAVIGATION

  /** Opens a market page straight from its relative URL. */
  async navigateToMarket(relativeUrl: string): Promise<void> {
    await this.step(`Navigate to market page: ${relativeUrl}`, async () => {
      const { baseURL } = getEnvConfig();
      const targetUrl = `${baseURL}${relativeUrl}`;

      await this.page
        .goto(targetUrl, {
          waitUntil: 'domcontentloaded',
          timeout: 90_000,
        })
        .catch(async () => {
          await this.page.goto(targetUrl, {
            waitUntil: 'domcontentloaded',
            timeout: 90_000,
          });
        });
      await this.waitForPageReady();

      // goto() skips the render guard navigate() applies, so run it here.
      await this.ensurePageRendered();

      const landedUrl = this.page.url();

      // Report a failed load as such, rather than letting it fail a later route assertion.
      if (/^(chrome-error|about:blank)/i.test(landedUrl)) {
        throw new Error(
          [
            `Navigation to ${relativeUrl} failed to load a page.`,
            `  requested: ${targetUrl}`,
            `  browser is on: ${landedUrl}`,
            '',
            'The browser reported a navigation error rather than serving the page.',
            'This is a load failure - network, server, or a crashed renderer - not a',
            'configuration problem. Re-run the single test to see whether it persists.',
          ].join('\n'),
        );
      }

      await this.ensureConfiguredCountrySelected();
      await this.waitForPageReady();
      await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
    });
  }

  // MARKET PAGE VALIDATION

  /** Checks the URL and heading match the market we asked for. */
  async verifyMarketPage(market: MarketConfig): Promise<void> {
    await this.step(`Verify market page: ${market.name}`, async () => {
      await this.waitForPageReady();

      await this.assertPageUrl(
        this.getMarketUrlPattern(market),
        `${market.name} market page URL should match configured path`,
      );
      await this.assertTextContains(
        this.heading,
        this.getMarketNamePattern(market.name),
        `${market.name} market heading should match configured name`,
        15_000,
      );

      await this.reportValue('Market verified', `${market.name} at ${this.page.url()}`);
    });
  }

  /** Checks the hero shows its copy, image and search CTAs. */
  async validateHeroContent(market: MarketConfig): Promise<void> {
    await this.step(`Validate market hero content: ${market.name}`, async () => {
      await this.assertVisible(
        this.heroSection,
        `${market.name} market hero section should be visible`,
        15_000,
      );
      await this.assertTextContains(
        this.heading,
        this.getMarketNamePattern(market.name),
        `${market.name} market heading should be visible in hero`,
      );

      const heroImage = this.heroSection.locator('img').first();
      if (await heroImage.count()) {
        await this.assertVisible(heroImage, `${market.name} market hero image should be visible`);
      }

      const heroText = await getNormalizedText(this.heroSection);
      this.assertTruthy(heroText, 'Hero should include visible market copy');

      const pageSearchLinkCount = await this.marketSearchLinks.count();
      this.assertGreaterThan(pageSearchLinkCount, 0, 'Market page should include search CTAs');
    });
  }

  // COMMUNITY CARDS (DETAILED)

  /** Checks the market lists communities and records their names and URLs. */
  async validateCommunityCards(): Promise<void> {
    await this.step('Validate community cards are listed', async () => {
      const communitySection = await this.requireFeature(
        await this.getVisibleCommunitySection(),
        'market.communitySection',
        'Community Cards section',
      );

      if (!communitySection) {
        return;
      }
      const cards = this.getCommunityCards(communitySection);

      const count = await cards.count();
      this.assertGreaterThan(count, 0, 'Market page should list community cards');

      await this.reportValue(`Found ${count} community card(s)`);
    });
  }

  /** Checks each community card has a title, a link and a loaded image. */
  async validateCommunityCardDetails(): Promise<void> {
    await this.step('Validate community card details', async () => {
      const communitySection = await this.requireFeature(
        await this.getVisibleCommunitySection(),
        'market.communitySection',
        'Community Cards section',
      );

      if (!communitySection) {
        return;
      }

      const cards = this.getCommunityCards(communitySection);
      const count = await cards.count();
      this.assertGreaterThan(count, 0, 'Market page should list at least one community card');

      for (let i = 0; i < count; i++) {
        const card = cards.nth(i);
        const title = await this.getCommunityCardTitle(card);
        const href = await card.locator('a[href]').first().getAttribute('href');

        expect(title, `Community card ${i + 1} title missing`).toBeTruthy();
        expect(href, `Community card ${i + 1} href missing`).toBeTruthy();
        expect(href, `Community card ${i + 1} should not link to current page`).not.toBe(
          new URL(this.page.url()).pathname,
        );

        await this.reportValue(`${i + 1}. ${title}`, this.buildFullUrl(href));

        const image = card.locator('img').first();
        if (await image.count()) {
          await this.assertAttribute(
            image,
            'src',
            /.+/,
            `Community card ${i + 1} image should expose a src`,
          );
        }
      }

      await this.reportValue(`Validated details on ${count} community card(s)`);
    });
  }

  /** Clicks the first community card and checks it opens that community's page. */
  async validateFirstCommunityCardNavigation(): Promise<void> {
    await this.step('Validate first community card navigation', async () => {
      const communitySection = await this.requireFeature(
        await this.getVisibleCommunitySection(),
        'market.communitySection',
        'Community Cards section',
      );

      if (!communitySection) {
        return;
      }

      const firstCardLink = this.getCommunityCards(communitySection)
        .first()
        .locator('a[href]')
        .first();

      await this.assertVisible(firstCardLink, 'No community card link available');

      const href = await firstCardLink.getAttribute('href');
      this.assertTruthy(href, 'First community card href missing');

      await this.reportValue('First community card', this.buildFullUrl(href));

      await firstCardLink.scrollIntoViewIfNeeded();
      await Promise.all([this.page.waitForLoadState('domcontentloaded'), firstCardLink.click()]);
      await this.waitForPageReady();
      await this.assertPageUrlContains(href, `First community card should navigate to ${href}`);
    });
  }

  // LEAD FORM VALIDATION

  /** Checks the market lead form rejects invalid data. */
  async validateLeadForm(marketName: string): Promise<void> {
    await this.validateLeadFormInvalidData(marketName);
  }

  /** Returns the market lead form scrolled into view, failing if the page has none. */
  private async getAvailableLeadForm(marketName: string): Promise<Locator> {
    await this.waitForFooterSectionVisible(`the market lead form on ${marketName}`);

    const form = this.leadForm.first();

    if (!(await form.count())) {
      throw new Error(`Expected a lead form on ${marketName}, but none was found.`);
    }

    await form.scrollIntoViewIfNeeded();
    await this.waitForPageReady();

    await expect(form, `Lead form not in viewport on ${marketName}`).toBeInViewport({
      timeout: 10000,
    });
    await this.assertVisible(form, `Lead form not visible on ${marketName}`);

    return form;
  }

  /** Returns every field of the market lead form in one object. */
  private getLeadFormFields(form: Locator) {
    return {
      community: form.getByRole('combobox', { name: /Community of Interest/i }),
      firstName: form.getByRole('textbox', { name: /First name/i }),
      lastName: form.getByRole('textbox', { name: /Last name/i }),
      email: form.getByRole('textbox', { name: /^Email/i }),
      country: form.getByRole('combobox', { name: /Country of Residence/i }),
      zip: form.getByRole('textbox', { name: /Zip|Postal/i }),
      phone: form.getByRole('textbox', { name: /Phone/i }),
      submit: form.getByRole('button', { name: /SUBMIT/i }),
    };
  }

  /** Checks every market lead form field is visible. */
  private async expectLeadFormFieldsVisible(
    fields: ReturnType<MarketPage['getLeadFormFields']>,
  ): Promise<void> {
    for (const field of Object.values(fields)) {
      await expect(field).toBeVisible({ timeout: 10000 });
    }
  }

  /** Submits the empty lead form and checks the required-field errors appear. */
  async validateLeadFormRequiredErrors(marketName: string): Promise<void> {
    await this.step(`Validate lead form required errors: ${marketName}`, async () => {
      const form = await this.getAvailableLeadForm(marketName);
      const fields = this.getLeadFormFields(form);

      await this.expectLeadFormFieldsVisible(fields);
      await clickSubmit(this.page, form);
      await expectRequiredErrorsInForm(form);
      await expect(
        form.locator('text=/Community of Interest.*Required|Community.*Required/i').first(),
      ).toBeVisible({ timeout: 10000 });
    });
  }

  /** Checks the lead form rejects an invalid email address. */
  async validateLeadFormInvalidData(marketName: string): Promise<void> {
    await this.step(`Validate lead form invalid data: ${marketName}`, async () => {
      const form = await this.getAvailableLeadForm(marketName);
      const fields = this.getLeadFormFields(form);

      await this.expectLeadFormFieldsVisible(fields);
      const invalid = getInvalidLeadData('market');

      await fillLeadFormFields(form, invalid, { selectCommunity: true });

      await clickSubmit(this.page, form);

      await expectInvalidEmailErrorInForm(form);
    });
  }

  /** Fills the lead form with valid data and checks it submits. */
  async submitLeadFormSuccessfully(marketName: string): Promise<void> {
    await this.step(`Submit lead form successfully: ${marketName}`, async () => {
      const form = await this.getAvailableLeadForm(marketName);
      const fields = this.getLeadFormFields(form);

      await this.expectLeadFormFieldsVisible(fields);
      const valid = getValidLeadData('market');

      // Check the form id first, then fill: Canada forms also get the four extra fields.
      await fillLeadFormByFormId(form, valid, { selectCommunity: true });

      await this.submitLeadFormAndCaptureApi({
        form: form,
        formName: `${marketName} market lead form`,
        submitButton: getSubmitButton(form),
        successModal: this.successDialogModal,
        successMessage: this.formSuccessMessage,
        validateApiResponse: true,
      });
    });
  }

  // DISCOVER OUR HOMES

  /** Checks the Discover Our Homes links point at the right search results. */
  async validateDiscoverOurHomesSection(): Promise<void> {
    await this.step('Validate Discover Our Homes section links', async () => {
      await this.waitForPageReady();
      await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      const section = await this.getDiscoverOurHomesSection();

      const isVisible = !!section && (await this.isSectionVisible(section));
      const discoverSection = await this.requireFeature(
        isVisible ? section : null,
        'market.discoverOurHomesSection',
        'Discover Our Homes section',
      );

      if (!discoverSection) {
        return;
      }

      await discoverSection.scrollIntoViewIfNeeded();
      await this.waitForPageReady();
      const links = discoverSection.locator('a');
      const count = await links.count();
      await this.reportValue(`Discover Our Homes links found: ${count}`);
      for (let i = 0; i < count; i++) {
        const link = links.nth(i);
        await this.waitForPageReady();
        const text = await getNormalizedText(link);
        const href = await link.getAttribute('href');
        expect(href).toBeTruthy();
        await this.reportValue(`Discover link ${i + 1}: ${text}`, this.buildFullUrl(href));
        const normalizedText = text.toLowerCase();
        if (normalizedText.includes('floorplan')) {
          expect(href).toContain('productType=plan');
        }
        if (normalizedText.includes('quick move-in')) {
          expect(href).toContain('productType=qmi');
        }
      }
    });
  }

  /** The search-results tab named "<tab> <count>", e.g. "Plans 31". */
  private searchResultsTab(tabName: string): Locator {
    return this.page
      .getByRole('button', { name: new RegExp(`^${escapeRegex(tabName)}\\s+\\d+`, 'i') })
      .filter({ visible: true })
      .first();
  }

  /** Reads the count a search-results tab shows right now; quick, so it can be polled. */
  private async readSearchTabCount(tabName: string): Promise<number> {
    const tab = this.searchResultsTab(tabName);
    const name =
      (await tab.getAttribute('aria-label', { timeout: 2_000 }).catch(() => null)) ??
      (await tab.innerText({ timeout: 2_000 }).catch(() => ''));

    return Number((name.match(/\d+/) ?? ['NaN'])[0]);
  }

  /** Checks each "View N Floorplans / Quick Move-Ins" link opens search showing those N results. */
  async validateDiscoverOurHomesCounts(): Promise<void> {
    await this.step('Validate Discover Our Homes counts match search results', async () => {
      await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      const section = await this.getDiscoverOurHomesSection();
      const discoverSection = await this.requireFeature(
        section && (await this.isSectionVisible(section)) ? section : null,
        'market.discoverOurHomesSection',
        'Discover Our Homes section',
      );

      if (!discoverSection) {
        return;
      }

      const countLinks = discoverSection.getByRole('link', {
        name: /^View \d+ (?:Floorplans|Quick Move-Ins)$/i,
      });
      const linkCount = await countLinks.count();
      expect(linkCount, 'Discover Our Homes should show its result counts').toBeGreaterThan(0);

      const marketUrl = this.page.url();

      for (let index = 0; index < linkCount; index++) {
        const link = countLinks.nth(index);
        const label = (await link.innerText()).trim();
        const promised = Number((label.match(/\d+/) ?? ['NaN'])[0]);
        const tabName = /Floorplans/i.test(label) ? 'Plans' : 'Quick Move-Ins';

        await link.scrollIntoViewIfNeeded();
        await link.click();
        await expect(this.page, `${label} should open search results`).toHaveURL(/\/search\?/i, {
          timeout: 30_000,
        });

        await expect(
          this.searchResultsTab(tabName),
          `Search should show a ${tabName} results tab`,
        ).toBeVisible({ timeout: 30_000 });
        await this.waitForPageReady();

        // The tabs read 0 while results load, so poll until the count settles on the promised value.
        let shown = Number.NaN;
        await expect
          .poll(
            async () => {
              shown = await this.readSearchTabCount(tabName);
              return shown;
            },
            {
              message: `"${label}" should open search showing ${promised} ${tabName}`,
              timeout: 30_000,
            },
          )
          .toBe(promised);
        await this.reportValue(`${label} opened`, `${this.page.url()} | ${tabName} tab: ${shown}`);

        await this.gotoAndVerifyResponse(marketUrl);
        await this.waitForPageReady();
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      }
    });
  }

  /** The city links in the market intro, each into search filtered to that city. */
  private get cityLinks(): Locator {
    return this.page
      .getByRole('region', { name: /Sales center contact and quick links/i })
      .locator('a[href*="city="]');
  }

  /** Checks every city link targets its own city, and the first opens results in that city only. */
  async validateCityLinks(): Promise<void> {
    await this.step('Validate market city links', async () => {
      if (!(await this.isFeaturePresent(this.cityLinks, 'market.cityLinks', 'Market city links'))) {
        return;
      }

      const links = this.cityLinks;
      const count = await links.count();

      for (let index = 0; index < count; index++) {
        const link = links.nth(index);
        const city = (await link.innerText()).trim();
        const target = new URL(this.buildFullUrl(await link.getAttribute('href')));

        expect(target.pathname, `${city} link should open search`).toMatch(/\/search$/i);
        expect(target.searchParams.get('city'), `${city} link should filter to ${city}`).toBe(city);
      }

      await this.reportValue('City links checked', count);

      const first = links.first();
      const city = (await first.innerText()).trim();
      const cards = this.page.locator('#ProductInfo:visible');

      await first.scrollIntoViewIfNeeded();
      await first.click();
      await expect(this.page, `${city} link should open search filtered to ${city}`).toHaveURL(
        (url) => url.searchParams.get('city') === city,
        { timeout: 30_000 },
      );
      await expect(cards.first(), `${city} should return at least one community`).toBeVisible({
        timeout: 30_000,
      });

      const outsideCity = (await cards.allInnerTexts()).filter(
        (text) => !new RegExp(escapeRegex(city), 'i').test(text),
      );
      expect(outsideCity, `Every result should be in ${city}`).toEqual([]);
    });
  }

  /** Checks the market links to both plan and quick move-in search results. */
  async validateMarketSearchLinks(): Promise<void> {
    await this.step('Validate market search links', async () => {
      const count = await this.marketSearchLinks.count();
      expect(count, `Market search links not present on ${this.page.url()}`).toBeGreaterThan(0);

      if (!count) {
        return;
      }

      let hasPlanLink = false;
      let hasQmiLink = false;

      for (let i = 0; i < count; i++) {
        const href = await this.marketSearchLinks.nth(i).getAttribute('href');
        expect(href).toBeTruthy();

        await this.reportValue(`Market search link ${i + 1}`, this.buildFullUrl(href));

        const normalizedHref = href!.toLowerCase();
        hasPlanLink = hasPlanLink || normalizedHref.includes('producttype=plan');
        hasQmiLink = hasQmiLink || normalizedHref.includes('producttype=qmi');
        expect(normalizedHref).toContain('/search');
      }

      expect(hasPlanLink, 'Market page should link to plan search results').toBeTruthy();
      expect(hasQmiLink, 'Market page should link to QMI search results').toBeTruthy();
    });
  }
}
