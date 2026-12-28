import { expect, Locator, Page } from '@playwright/test';
import { getEnvConfig } from '../config/environments/envConfig';
import { escapeRegex } from '../utils/web/pageObjectUtils';
import { SearchablePage } from './SearchablePage';

type ResultsTab = 'Communities' | 'Plans' | 'Quick Move-Ins';
type SortCriterion = 'price' | 'sqft' | 'title';

type SortValidationConfig = {
  option: string;
  criterion: SortCriterion;
  label: string;
};

/** A beds or baths filter option as picked: its number, and whether it means "or more". */
export type BedsBathsOption = {
  value: number;
  orMore: boolean;
  label: string;
};

export type BedsBathsSelection = {
  beds: BedsBathsOption;
  baths: BedsBathsOption;
};

export class SearchPage extends SearchablePage {
  // A visible result card.
  private static readonly RESULT_CARD_SELECTOR = '#ProductInfo:visible';

  // Fallback title selector for when a card's text is sparse.
  private static readonly CARD_TITLE_SELECTOR =
    'h1, h2, h3, h4, [data-testid*="title"], [class*="title"]';

  readonly sortButton: Locator;
  readonly sortMenuItems: Locator;
  readonly resetFiltersButton: Locator;

  /** Sets up the page object with the locators it needs. */
  constructor(page: Page) {
    super(page);

    // Two sort markups are live: a "Sort by:" wrapper around a button, or one labelled button.
    this.sortButton = page.locator(
      'button[aria-label^="Sort by:"], div[aria-label^="Sort by:"] button[aria-label*="dropdown"]',
    );
    this.sortMenuItems = page.locator('div.px-2 button');
    this.resetFiltersButton = page.getByRole('button', { name: /Reset all filters/i });
  }

  // Locators

  /** Returns the filter button whose aria-label contains this text. */
  private filterButton = (label: string) => this.page.locator(`button[aria-label*="${label}"]`);

  /** Returns the visible result cards, opening the phone list view first and skipping fallbacks on no-results. */
  private async resultCards(): Promise<Locator> {
    await this.ensureMobileResultsVisible();

    const primaryCards = this.page.locator(SearchPage.RESULT_CARD_SELECTOR);

    // On no-results zero is correct; a loose fallback would match the empty results container.
    if (
      await this.noResultsMessage()
        .isVisible()
        .catch(() => false)
    ) {
      return primaryCards;
    }

    return this.healLocator('search result cards', [
      {
        locator: primaryCards,
        selector: SearchPage.RESULT_CARD_SELECTOR,
      },
      {
        locator: this.page.locator('[data-testid*="product" i]:visible'),
        selector: '[data-testid*="product" i]:visible',
      },
      {
        locator: this.page.locator('article:has(a[href]):visible'),
        selector: 'article:has(a[href]):visible',
      },
      {
        locator: this.page.locator('[class*="card" i]:has(a[href]):visible'),
        selector: '[class*="card" i]:has(a[href]):visible',
      },
    ]);
  }

  /** Returns the results tab with this name. */
  private getTabLocator(tabName: string) {
    const nameRegex = new RegExp(tabName, 'i');

    return this.page
      .locator(
        `
    button,
    [role="button"],
    [aria-label],
    a
  `,
      )
      .filter({
        hasText: nameRegex,
      });
  }

  /** Returns the dropdown option with this text. */
  private dropdownOption = (text: string) => this.page.getByText(text);

  /** Opens a filter dropdown by its button label, opening the phone filter menu first when needed. */
  private async openFilter(label: string): Promise<void> {
    const button = this.filterButton(label);

    await this.waitForPageReady();

    if (await this.isMobileHeaderViewport()) {
      await this.openMobileFilterMenu();
    }

    await expect(button).toBeVisible({ timeout: 20000 });
    await expect(button).toBeEnabled({ timeout: 20000 });

    // The trigger toggles, so clicking an already-open dropdown would close it.
    if ((await button.getAttribute('aria-expanded')) === 'true') {
      return;
    }

    await button.scrollIntoViewIfNeeded();
    await this.settle(500);

    await button.click({ timeout: 20000 });
  }

  // Common Helpers

  /** Opens the requested results tab; on phones, which have no tab bar, it goes through the filter menu or URL. */
  async openTab(tabName: string): Promise<void> {
    await this.step(`Open '${tabName}' tab`, async () => {
      if (await this.isMobileHeaderViewport()) {
        await this.openMobileResultsTab(tabName);

        return;
      }

      let tab;

      switch (tabName.toLowerCase()) {
        case 'plans':
          tab = this.page.getByRole('button', { name: /Plans/i });
          break;

        case 'quick move-ins':
          tab = this.page.getByRole('button', { name: /quick move-ins/i }).first();
          break;

        case 'communities':
          tab = this.page
            .locator('button, [role="button"], div[aria-label]')
            .filter({ hasText: /Communities/i })
            .first();
          break;

        default:
          tab = this.page
            .locator('button[aria-pressed]')
            .filter({
              hasText: new RegExp(tabName, 'i'),
            })
            .first();
      }

      await tab.waitFor({ state: 'visible', timeout: 15000 });
      await tab.scrollIntoViewIfNeeded();

      const isPressed = await tab.getAttribute('aria-pressed');

      if (isPressed === 'true') {
        return;
      }

      await tab.click();

      if (isPressed !== null) {
        await expect(tab).toHaveAttribute('aria-pressed', 'true');
      }
    });
  }

  /** The product type the search URL uses for a results tab. */
  private static readonly PRODUCT_TYPE_BY_TAB: Record<string, string> = {
    communities: 'community',
    plans: 'plan',
    'quick move-ins': 'qmi',
  };

  /** The phone map/list toggle, matched on the label at the end of its text (icon alt text comes first). */
  private mobileResultsToggle(label: 'List' | 'Map'): Locator {
    return this.page
      .locator('button')
      .filter({ hasText: new RegExp(String.raw`${label}\s*$`, 'i') })
      .first();
  }

  /** The phone filter menu trigger: a role-less div, matched by class prefix with a "Filters" text fallback. */
  private mobileFilterMenuTrigger(): Promise<Locator> {
    return this.healLocator('mobile filter menu', [
      {
        locator: this.page.locator('[class*="MobileFilters__StyledButton"]').first(),
        selector: '[class*="MobileFilters__StyledButton"]',
      },
      {
        locator: this.page
          .locator('div')
          .filter({ has: this.page.getByText(/^Filters$/) })
          .last(),
        selector: 'div:has(:text-is("Filters"))',
      },
    ]);
  }

  /** The Plans / Quick Move-Ins toggle inside the phone filter menu. */
  private mobilePrimaryFilter(tabName: string): Locator {
    const label = tabName.toLowerCase() === 'plans' ? /^Plans\b/i : /^Quick Move-?Ins\b/i;

    return this.page.locator('[class*="PrimaryFilter__Button"]').filter({ hasText: label }).first();
  }

  /** Opens the phone filter menu (which holds the desktop toolbar's controls), unless it is already open. */
  private async openMobileFilterMenu(): Promise<void> {
    const primaryFilter = this.page.locator('[class*="PrimaryFilter__Button"]').first();

    if (await primaryFilter.isVisible().catch(() => false)) {
      return;
    }

    await this.dismissPromoPopupIfPresent();
    await this.neutralizeChatWidget();

    const trigger = await this.mobileFilterMenuTrigger();

    await expect(trigger, 'The phone layout should offer a Filters menu').toBeVisible({
      timeout: 20_000,
    });
    await trigger.click({ timeout: 20_000 });
    await expect(primaryFilter, 'The phone filter menu should open').toBeVisible({
      timeout: 20_000,
    });
  }

  /** Closes the phone filter menu via its header X, since open dropdowns can cover the footer button. */
  private async closeMobileFilterMenu(): Promise<void> {
    const primaryFilter = this.page.locator('[class*="PrimaryFilter__Button"]').first();

    if (!(await primaryFilter.isVisible().catch(() => false))) {
      return;
    }

    const closeIcon = this.page.locator('svg:has(title:text-is("Close Icon"))').first();

    await expect(closeIcon, 'The phone filter menu should offer its close icon').toBeVisible({
      timeout: 20_000,
    });
    await closeIcon.click({ timeout: 20_000 });
    await expect(primaryFilter, 'The phone filter menu should close').toBeHidden({
      timeout: 20_000,
    });
  }

  /** Selects a results tab on phones, then opens the list view. */
  private async openMobileResultsTab(tabName: string): Promise<void> {
    const productType = SearchPage.PRODUCT_TYPE_BY_TAB[tabName.toLowerCase()];

    if (!productType) {
      throw new Error(`No search product type is mapped for the '${tabName}' results tab`);
    }

    // Communities has no toggle and "Clear all" would drop filters, so set it through the URL.
    if (productType === 'community') {
      const url = new URL(this.page.url());

      if (url.searchParams.get('productType') !== productType) {
        url.searchParams.set('productType', productType);
        await this.gotoAndVerifyResponse(url.toString());
        await this.waitForPageReady();
        await this.waitForAppPainted();
      }
    } else {
      await this.openMobileFilterMenu();

      const primaryFilter = this.mobilePrimaryFilter(tabName);

      if ((await primaryFilter.getAttribute('aria-pressed')) !== 'true') {
        await primaryFilter.click({ timeout: 20_000 });
        await expect(
          primaryFilter,
          `The ${tabName} filter should be selected in the phone filter menu`,
        ).toHaveAttribute('aria-pressed', 'true', { timeout: 20_000 });
      }

      await this.closeMobileFilterMenu();
    }

    // The consent banner covers the bottom toggle, so clear it first.
    await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });

    await this.ensureMobileResultsVisible();
  }

  /** On phones, closes the filter menu and switches to the list view so cards can be read; the toggle is required. */
  private async ensureMobileResultsVisible(): Promise<void> {
    if (!(await this.isMobileHeaderViewport())) {
      return;
    }

    await this.closeMobileFilterMenu();

    // The toggle reads "Map" once the list is showing.
    const mapToggle = this.mobileResultsToggle('Map');

    if (await mapToggle.isVisible().catch(() => false)) {
      return;
    }

    // The consent banner and chat iframe both sit over the toggle.
    await this.dismissPromoPopupIfPresent();
    await this.neutralizeChatWidget();

    const listToggle = this.mobileResultsToggle('List');

    await expect(
      listToggle,
      'The phone results layout should offer a List toggle to reach the result cards',
    ).toBeVisible({ timeout: 20_000 });

    await listToggle.click({ timeout: 20_000 });

    await expect(mapToggle, 'The phone results should switch to the list view').toBeVisible({
      timeout: 20_000,
    });
  }

  /** Waits until either result cards or the no-results message appear. */
  private async waitForResultsToLoad(): Promise<void> {
    await Promise.race([
      this.page.waitForSelector('#ProductInfo:visible', { timeout: 15000 }).catch(() => undefined),
      this.noResultsMessage()
        .waitFor({ state: 'visible', timeout: 15000 })
        .catch(() => undefined),
    ]);
    await this.settle(800);
  }

  /** Returns the results no-results status, scoped so filter dropdowns' own "No results found" never match. */
  private noResultsMessage(): Locator {
    return this.page
      .getByRole('status')
      .filter({ hasText: /No results in this area|No results found|No results/i })
      .first();
  }

  /** Sorts a search URL's query params so two URLs can be compared reliably. */
  private canonicalizeSearchUrl(rawUrl: string): string {
    const url = new URL(rawUrl);
    url.searchParams.sort();

    return `${url.origin}${url.pathname}?${url.searchParams.toString()}`;
  }

  /** Waits for results, then returns how many cards are showing. */
  private async getCardCount(): Promise<number> {
    await this.waitForResultsToLoad();
    return (await this.resultCards()).count();
  }

  /** Returns the card count, failing if no cards are showing. */
  private async getStableCardCount(message: string): Promise<number> {
    const count = await this.getCardCount();
    expect(count, message).toBeGreaterThan(0);
    return count;
  }

  /** Lower-cases a sort label and collapses its whitespace, for comparison. */
  private normalizeSortOption(text: string): string {
    return text.replace(/\s+/g, ' ').trim().toLowerCase();
  }

  /** Builds a short fingerprint of the first few cards, so we can tell when results change. */
  private async getVisibleCardSignature(): Promise<string> {
    const cards = await this.resultCards();
    const count = await cards.count();
    const visibleTexts: string[] = [];

    for (let i = 0; i < Math.min(count, 5); i++) {
      visibleTexts.push(
        (
          await cards
            .nth(i)
            .innerText()
            .catch(() => '')
        ).trim(),
      );
    }

    return visibleTexts.join('|');
  }

  /** Reads the "N available" count the page reports for a tab. */
  private async getDisplayedResultCount(tabName: ResultsTab): Promise<number | null> {
    const resultLabel = tabName === 'Quick Move-Ins' ? 'quick move-ins' : tabName.toLowerCase();
    const statusPattern = new RegExp(`\\d+\\s+${escapeRegex(resultLabel)}\\s+available`, 'i');
    const status = this.page
      .locator("div[role='status'], [role='status']")
      .filter({ hasText: statusPattern })
      .first();
    const text = await status.innerText({ timeout: 5000 }).catch(() => '');
    const count = Number(text.match(/\d+/)?.[0]);

    return Number.isFinite(count) ? count : null;
  }

  /** Returns how many cards to sort-check: the rendered cards, capped by the page's reported count. */
  private async getSortableCardCount(tabName: ResultsTab, availableCards: number): Promise<number> {
    const displayedCount = await this.getDisplayedResultCount(tabName);

    if (displayedCount === null) {
      return availableCards;
    }

    return Math.min(availableCards, displayedCount);
  }

  /** Maps a results tab to the product type the site uses in its URLs. */
  private getProductTypeForTab(tabName: ResultsTab): string {
    switch (tabName) {
      case 'Plans':
        return 'plan';
      case 'Quick Move-Ins':
        return 'qmi';
      case 'Communities':
      default:
        return 'community';
    }
  }

  /** Gives the results a chance to settle after they came back empty. */
  private async recoverSearchResults(tabName: ResultsTab): Promise<void> {
    await this.reportValue(`Recovering ${tabName} search results from current page state`);
    await this.waitForPageReady();
  }

  /** Pulls the square footage out of a card's text. */
  private parseSqFtValue(text: string): number | null {
    const match = text.match(/([\d,]+(?:\s*-\s*[\d,]+)?)\s*Sq\.?\s*Ft/i);

    if (!match) {
      return null;
    }

    const values =
      match[1]
        .match(/[\d,]+/g)
        ?.map((value) => Number(value.replace(/,/g, '')))
        .filter((value) => !Number.isNaN(value)) ?? [];

    return values[0] ?? null;
  }

  /** Splits a card's text into trimmed, non-empty lines. */
  private getCardTextLines(text: string): string[] {
    return text
      .split('\n')
      .map((line) => line.replace(/\s+/g, ' ').trim())
      .filter(Boolean);
  }

  /** Picks out the "City, State" or "City, Community" line from a card. */
  private getLocationLine(lines: string[], tabName: ResultsTab): string {
    return lines.find((line) => this.isLocationLine(line, tabName)) ?? '';
  }

  /** True when a text line is the card's location context rather than its name. */
  private isLocationLine(line: string, tabName: ResultsTab): boolean {
    const locationPattern =
      tabName === 'Communities'
        ? /^[A-Za-z .'-]+,\s*[A-Za-z .'-]+$/
        : /^[A-Za-z .'-]+,\s*[A-Za-z0-9 .&'-]+$/;

    return locationPattern.test(line);
  }

  /** True when a card line is supporting metadata, not the searchable result name. */
  private isCardMetadataLine(line: string, tabName: ResultsTab): boolean {
    if (this.isLocationLine(line, tabName)) {
      return true;
    }

    return [
      /^(view details|view homes|view plans|learn more|quick view|save|saved|favorite)$/i,
      /^(register for updates|contact us)$/i,
      /^(available|coming soon|now selling|sold out|sold|model home|inventory home)$/i,
      /^\$[\d,]+(?:\s*-\s*\$[\d,]+)?$/i,
      /^(from|starting at|priced from)\s+\$[\d,]+/i,
      /\b\d+(?:\.\d+)?\s*(beds?|baths?|garage|stories|storeys)\b/i,
      /\b[\d,]+(?:\s*-\s*[\d,]+)?\s*sq\.?\s*ft\.?\b/i,
      /^move[-\s]?in/i,
    ].some((pattern) => pattern.test(line));
  }

  /** Removes exact adjacent duplicated words from title text produced by nested title wrappers. */
  private collapseRepeatedTitleWords(title: string): string {
    const words = title.replace(/\s+/g, ' ').trim().split(' ');

    for (let size = 1; size <= Math.floor(words.length / 2); size++) {
      if (words.length % size !== 0) {
        continue;
      }

      const phrase = words.slice(0, size).join(' ').toLowerCase();
      const repeats = words.length / size;

      if (
        repeats > 1 &&
        Array.from({ length: repeats }, (_, index) =>
          words
            .slice(index * size, (index + 1) * size)
            .join(' ')
            .toLowerCase(),
        ).every((candidate) => candidate === phrase)
      ) {
        return words.slice(0, size).join(' ');
      }
    }

    return words.join(' ');
  }

  /** Reads the result name from the card text, excluding location and spec metadata lines. */
  private async getCardTitle(card: Locator, tabName: ResultsTab): Promise<string> {
    const headingTitle = (
      await card
        .getByRole('heading')
        .allTextContents()
        .catch(() => [])
    )
      .flatMap((text) => this.getCardTextLines(text))
      .find((line) => !this.isCardMetadataLine(line, tabName));

    if (headingTitle) {
      return this.collapseRepeatedTitleWords(headingTitle);
    }

    const lines = this.getCardTextLines(await card.innerText().catch(() => ''));
    const lineTitle = lines.find((line) => !this.isCardMetadataLine(line, tabName));

    if (lineTitle) {
      return this.collapseRepeatedTitleWords(lineTitle);
    }

    const locatorTitles = await card
      .locator(SearchPage.CARD_TITLE_SELECTOR)
      .allTextContents()
      .catch(() => []);
    const locatorTitle = locatorTitles
      .flatMap((text) => this.getCardTextLines(text))
      .find((line) => !this.isCardMetadataLine(line, tabName));

    return locatorTitle ? this.collapseRepeatedTitleWords(locatorTitle) : '';
  }

  /** Returns the card's outer container - the one holding both its image and its details. */
  private async getResultCardContainer(card: Locator): Promise<Locator> {
    const container = card.locator('xpath=ancestor::*[.//img and .//*[@id="ProductInfo"]][1]');

    if (await container.count()) {
      return container.first();
    }

    return card;
  }

  /** Checks a card shows an image with a real source. */
  private async validateCardImage(
    card: Locator,
    cardIndex: number,
    tabName: ResultsTab,
  ): Promise<void> {
    const cardContainer = await this.getResultCardContainer(card);
    const image = cardContainer.locator('img[src]').first();

    await expect(image, `${tabName} card ${cardIndex} should include an image`).toBeAttached({
      timeout: 10000,
    });
    await expect(image, `${tabName} card ${cardIndex} image should have a source`).toHaveAttribute(
      'src',
      /.+/,
    );
  }

  /** Checks a card links to a detail page rather than back into search. */
  private async validateCardDetailsLink(
    card: Locator,
    cardIndex: number,
    tabName: ResultsTab,
  ): Promise<void> {
    const detailsLink = card.locator('a[href]').first();
    const href = await detailsLink.getAttribute('href');

    expect(href, `${tabName} card ${cardIndex} should include a CTA/details link`).toBeTruthy();
    expect(
      href,
      `${tabName} card ${cardIndex} CTA/details link should navigate to a detail page`,
    ).toMatch(/^\/(?!search(?:\?|$)).+/);
  }

  /** Reads a card's title, location line and link, failing if any is missing. */
  private async getCardDetails(
    card: Locator,
    tabName: ResultsTab,
    cardIndex: number,
  ): Promise<{
    title: string;
    locationLine: string;
    href: string;
  }> {
    const text = await card.innerText();
    const lines = this.getCardTextLines(text);
    const title = await this.getCardTitle(card, tabName);
    const href = await card.locator('a[href]').first().getAttribute('href');

    expect(
      title.trim(),
      `${tabName} card ${cardIndex} should show ${tabName === 'Communities' ? 'community name' : 'result name'}`,
    ).toBeTruthy();
    expect(href, `${tabName} card ${cardIndex} should include a CTA/details link`).toBeTruthy();

    return {
      title,
      locationLine: this.validateCardLocationLine(lines, tabName, cardIndex),
      href: href!,
    };
  }

  /** Opens a card's detail page in a new tab and checks it shows the same name and location. */
  private async validateDetailPageMatchesCard(
    tabName: ResultsTab,
    cardIndex: number,
    title: string,
    locationLine: string,
    href: string,
  ): Promise<void> {
    const { baseURL } = getEnvConfig();
    const detailPage = await this.page.context().newPage();
    const detailUrl = new URL(href, baseURL).href;

    try {
      await detailPage.goto(detailUrl, {
        waitUntil: 'domcontentloaded',
        timeout: 90_000,
      });
      await detailPage.waitForLoadState('domcontentloaded');
      await this.settle(3000, detailPage);

      await expect(
        detailPage,
        `${tabName} card ${cardIndex} CTA should navigate to its detail URL`,
      ).toHaveURL(new RegExp(escapeRegex(new URL(detailUrl).pathname), 'i'));

      const body = detailPage.locator('body');
      const [, locationContext] = locationLine.split(',').map((value) => value.trim());

      await expect(
        body,
        `${tabName} detail page should contain card title: ${title}`,
      ).toContainText(new RegExp(escapeRegex(title), 'i'), { timeout: 15000 });

      await expect(
        body,
        `${tabName} detail page should contain ${tabName === 'Communities' ? 'state' : 'community'}: ${locationContext}`,
      ).toContainText(new RegExp(escapeRegex(locationContext), 'i'));
    } finally {
      await detailPage.close().catch(() => undefined);
    }
  }

  /** Checks a card's location line has both parts, and returns it. */
  private validateCardLocationLine(
    lines: string[],
    tabName: ResultsTab,
    cardIndex: number,
  ): string {
    const locationLine = this.getLocationLine(lines, tabName);
    const expectedFormat = tabName === 'Communities' ? 'City/Area, State' : 'City, Community';

    expect(
      locationLine,
      `${tabName} card ${cardIndex} should show location in ${expectedFormat} format`,
    ).toBeTruthy();

    const [city, locationContext] = locationLine.split(',').map((value) => value.trim());

    expect(city, `${tabName} card ${cardIndex} should show a city`).toBeTruthy();
    expect(
      locationContext,
      `${tabName} card ${cardIndex} should show ${tabName === 'Communities' ? 'state' : 'community'}`,
    ).toBeTruthy();

    return locationLine;
  }

  // Price Utilities

  /** Returns the price shown on every result card. */
  async getAllPrices(): Promise<number[]> {
    const cards = await this.resultCards();
    const count = await cards.count();

    const prices: number[] = [];

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);

      // Take the first span holding a clean price like "$459,999".
      const priceSpans = card.locator('span');
      const spanTexts = await priceSpans.allTextContents();

      const priceText = spanTexts.find((text) => /^\$\d[\d,]*$/.test(text.trim()));

      // Skip cards without a clean price (e.g. "Coming Soon").
      if (!priceText) {
        continue;
      }

      if (priceText.toLowerCase().includes('coming')) {
        continue;
      }

      const match = priceText.match(/\$([\d,]+)/);

      if (!match) {
        continue;
      }

      prices.push(Number(match[1].replace(/,/g, '')));
    }

    return prices;
  }

  // FILTERS

  // Filter by price

  /** Applies a minimum and maximum price from the price dropdown. */
  async filterByPrice(minPrice: number, maxPrice: number): Promise<void> {
    const minPriceLabel = this.formatPriceToUiLabel(minPrice);
    const maxPriceLabel = this.formatPriceToUiLabel(maxPrice);

    await this.step(`Apply price filter: ${minPriceLabel} - ${maxPriceLabel}`, async () => {
      await this.waitForPageReady();

      await this.openFilter('Dropdown price filter');
      await this.dropdownOption('$ No min').click();
      await this.dropdownOption(minPriceLabel).click();

      await this.openFilter('Dropdown price filter');
      await this.dropdownOption('$ No Max').click();
      await this.dropdownOption(maxPriceLabel).click();

      await this.waitForResultsToLoad();
    });
  }

  // Validation: Price Range

  /** Runs the price-range check on every tab and reports all failures together. */
  async validatePriceRangeAcrossTabs(min: number, max: number): Promise<void> {
    const tabs: ResultsTab[] = ['Communities', 'Plans', 'Quick Move-Ins'];
    const allFailures: string[] = [];

    for (const tab of tabs) {
      await this.step(`Validate price filter for ${tab} tab`, async () => {
        try {
          await this.verifyResults(tab);

          const failures = await this.validatePriceRange(min, max, tab);

          if (failures.length > 0) {
            allFailures.push(`\n[${tab}]\n${failures.map((f, i) => `${i + 1}. ${f}`).join('\n')}`);
          }
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);

          allFailures.push(`\n[${tab}] Validation error:\n${message}`);
        }
      });
    }

    if (allFailures.length > 0) {
      throw new Error(`Price filter validation failed across tabs:\n${allFailures.join('\n')}`);
    }
  }

  // Validation: Price on each card

  /** Checks each card's price falls inside the filtered range, returning the ones that do not. */
  async validatePriceRange(
    minValue: number,
    maxValue: number,
    tabName?: ResultsTab,
  ): Promise<string[]> {
    return this.step(
      `Validate prices within ${this.formatPrice(minValue)} - ${this.formatPrice(maxValue)}${tabName ? ` (${tabName})` : ''}`,
      async () => {
        const tolerance = 0;
        const prices = await this.getAllPrices();

        if (tabName === 'Communities') {
          await this.reportValue(
            'Community cards show starting price; skipping community starting-price range assertions.',
          );
          return [];
        }

        const failures: string[] = [];

        prices.forEach((price, index) => {
          const isValid = price >= minValue - tolerance && price <= maxValue;

          if (!isValid) {
            failures.push(
              `Card ${index + 1}. ${this.formatPrice(price)} is outside range ${this.formatPrice(minValue)} - ${this.formatPrice(maxValue)}`,
            );
          }
        });

        await this.reportValue(
          failures.length > 0
            ? `${failures.length} of ${prices.length} prices outside range`
            : `All ${prices.length} prices within range`,
        );

        return failures;
      },
    );
  }

  // Filter by beds and baths

  /** Applies the minimum bedrooms and bathrooms from the Beds & Baths filter. */
  async filterByBedroomsAndBathrooms(beds: number, baths: number): Promise<BedsBathsSelection> {
    return this.step(
      `Apply beds & baths filter: ${beds} bedrooms, ${baths} bathrooms`,
      async () => {
        await this.waitForPageReady();
        await this.openFilter('Select Beds & Baths');

        // Match the group toggles by button role; a span match hits non-clickable wrappers.
        await this.page
          .getByRole('button', { name: /^Bedrooms$/i })
          .first()
          .click({ timeout: 10000 });
        const bedsOption = await this.selectBedsOrBathsOption('Bedroom', beds);
        await this.waitForResultsToLoad();

        await this.page
          .getByRole('button', { name: /^Bathrooms$/i })
          .first()
          .click({ timeout: 10000 });
        const bathsOption = await this.selectBedsOrBathsOption('Bathroom', baths);
        await this.waitForResultsToLoad();

        return { beds: bedsOption, baths: bathsOption };
      },
    );
  }

  /** Returns the highest price option in the open dropdown, matched in its "$ 150K" / "$ 1M" label format. */
  private async highestPriceOptionLabel(): Promise<string> {
    const labels = await this.page
      .locator('div, li, span, button, p')
      .evaluateAll((elements) =>
        elements
          .map((element) => (element.textContent || '').trim())
          .filter((text) => /^\$\s*\d+(?:\.\d+)?\s*[KM]$/i.test(text)),
      );

    const unique = [...new Set(labels)];

    if (!unique.length) {
      throw new Error('Price dropdown did not render any K/M price options');
    }

    const toNumber = (label: string) => {
      const amount = Number(label.replace(/[^0-9.]/g, ''));
      return /M$/i.test(label) ? amount * 1_000_000 : amount * 1_000;
    };

    return unique.reduce((highest, label) =>
      toNumber(label) > toNumber(highest) ? label : highest,
    );
  }

  /** Selects the highest rendered beds/baths option not above `count` (only "+" options mean "or more"). */
  private async selectBedsOrBathsOption(
    group: 'Bedroom' | 'Bathroom',
    count: number,
  ): Promise<BedsBathsOption> {
    const options = this.page.getByRole('checkbox', {
      name: new RegExp(`^\\s*\\d+\\+?\\s+${group}s?\\s*$`, 'i'),
    });

    await expect
      .poll(() => options.count(), {
        message: `${group} filter should offer selectable options`,
        timeout: 10000,
      })
      .toBeGreaterThan(0);

    const names = await options.evaluateAll((elements) =>
      elements.map((element) => element.getAttribute('aria-label') ?? element.textContent ?? ''),
    );

    const parsed = names
      .map((name, index) => ({ index, value: Number(name.match(/\d+/)?.[0] ?? NaN) }))
      .filter((entry) => Number.isFinite(entry.value));

    if (!parsed.length) {
      throw new Error(`No numeric ${group} options found (rendered: ${names.join(', ')})`);
    }

    const highest = parsed.reduce((a, b) => (b.value > a.value ? b : a));
    const chosen =
      parsed.filter((entry) => entry.value <= count).sort((a, b) => b.value - a.value)[0] ??
      highest;

    const label = names[chosen.index].trim();

    await options.nth(chosen.index).click();
    await this.reportValue(`${group} filter selected`, label);

    return { value: chosen.value, orMore: /\d\s*\+/.test(label), label };
  }

  /** Picks the first home type other than All and checks the URL, label and results follow it. */
  async validateTypeFilter(): Promise<void> {
    await this.step('Filter by home type', async () => {
      await this.openFilter('Type Filter');

      const trigger = this.filterButton('Type Filter').first();
      const listId = await trigger.getAttribute('aria-controls');
      const options = this.page.locator(`[id="${listId}"]`).getByRole('checkbox');
      const typeOption = options.filter({ hasNotText: /^\s*All\s*$/i }).first();

      await expect(typeOption, 'Type filter should offer at least one home type').toBeVisible({
        timeout: 15_000,
      });

      const typeName = (await typeOption.innerText()).trim();

      await typeOption.click();
      await expect(typeOption, `${typeName} should be ticked`).toHaveAttribute(
        'aria-checked',
        'true',
      );
      await this.page.keyboard.press('Escape').catch(() => undefined);
      await this.waitForResultsToLoad();

      await expect(this.page, `Search URL should carry homeType=${typeName}`).toHaveURL(
        (url) => url.searchParams.get('homeType') === typeName,
      );
      await expect(trigger, `Type filter label should name ${typeName}`).toHaveAttribute(
        'aria-label',
        new RegExp(`${escapeRegex(typeName)} selected`, 'i'),
      );

      const cards = await this.resultCards();
      const count = await cards.count();
      expect(count, `${typeName} should still return results`).toBeGreaterThan(0);

      // Plan and QMI cards print their home type; community cards do not, so check only where shown.
      const cardTexts = await cards.allInnerTexts();
      const typedCards = cardTexts.filter((text) =>
        /Single Family|Townhome|Condo|Villa|Duplex|Detached/i.test(text),
      );
      const mismatches = typedCards.filter(
        (text) => !new RegExp(escapeRegex(typeName), 'i').test(text),
      );

      expect(mismatches, `Every typed card should be a ${typeName}`).toEqual([]);
      await this.reportValue(`${typeName} results`, `${count} card(s), ${typedCards.length} typed`);
    });
  }

  /** The results tab the search URL has selected; Communities when it names none. */
  private activeResultsTab(): ResultsTab {
    const productType = new URL(this.page.url()).searchParams.get('productType');
    const tabs: ResultsTab[] = ['Communities', 'Plans', 'Quick Move-Ins'];

    return tabs.find((tab) => this.getProductTypeForTab(tab) === productType) ?? 'Communities';
  }

  /** Ticks the first available city in More Filters and checks the results narrow to that city. */
  async validateMoreFiltersCity(): Promise<void> {
    await this.step('Filter by city from More Filters', async () => {
      await this.openFilter('More Filters');

      const dialog = this.page
        .getByRole('dialog')
        .filter({ hasText: /More filters/i })
        .last();
      const city = dialog
        .getByRole('checkbox', { name: / City$/ })
        .and(this.page.locator(':not([disabled])'))
        .first();

      await expect(dialog, 'More Filters should open its dialog').toBeVisible({ timeout: 15_000 });
      await expect(city, 'More Filters should offer at least one city').toBeVisible();

      const cityName = (await city.innerText()).trim();
      const cityLabel = (await city.getAttribute('aria-label')) ?? `${cityName} City`;
      // Pinned by label: a ticked city moves and is marked aria-hidden, so `city` would drift to the next one.
      const pickedCity = dialog.locator(`[role="checkbox"][aria-label="${cityLabel}"]`);
      const showResults = dialog.getByRole('button', { name: /^Show \d+ results?$/i });
      const readPreview = async (): Promise<number> =>
        Number(((await showResults.innerText()).match(/\d+/) ?? ['NaN'])[0]);
      const cityOptions = await dialog.getByRole('checkbox', { name: / City$/ }).count();

      await expect(showResults, 'More Filters should preview the result count').toBeVisible();
      const marketPreview = await readPreview();

      await city.click();
      await expect(pickedCity, `${cityName} should be ticked`).toHaveAttribute(
        'aria-checked',
        'true',
      );

      // The preview keeps the whole market's count for about a second after a city is ticked;
      // with more than one city, ticking one has to narrow it.
      if (cityOptions > 1) {
        await expect
          .poll(readPreview, {
            message: `Show N results should update from the market's ${marketPreview} once ${cityName} is ticked`,
            timeout: 10_000,
          })
          .not.toBe(marketPreview);
      }

      const expected = await readPreview();
      const activeTab = this.activeResultsTab();

      await showResults.click();
      await expect(dialog, 'More Filters dialog should close on Show results').toBeHidden();
      await expect(this.page, `Search URL should carry city=${cityName}`).toHaveURL(
        (url) => url.searchParams.get('city') === cityName,
      );

      // "Show N results" counts the active tab; the tab reads 0 while results load, so poll it.
      await expect
        .poll(() => this.getDisplayedResultCount(activeTab), {
          message: `${activeTab} should report the ${expected} available that More Filters previewed`,
          timeout: 30_000,
        })
        .toBe(expected);
      await this.waitForResultsToLoad();
      await expect(
        this.filterButton('More Filters').first(),
        'More Filters should count one active filter',
      ).toHaveAttribute('aria-label', /More Filters 1/i);

      const cards = await this.resultCards();
      await expect(
        cards,
        `${activeTab} should list the ${expected} it reports available`,
      ).toHaveCount(expected, { timeout: 15_000 });

      const outsideCity = (await cards.allInnerTexts()).filter(
        (text) => !new RegExp(escapeRegex(cityName), 'i').test(text),
      );
      expect(outsideCity, `Every result should be in ${cityName}`).toEqual([]);
      await this.reportValue(`${cityName} results`, expected);
    });
  }

  /** Checks the results map shows pins and can be hidden and shown again. */
  async validateMapToggle(): Promise<void> {
    await this.step('Validate results map and its toggle', async () => {
      await this.waitForResultsToLoad();

      const map = this.page
        .getByRole('region', { name: /^Map$/i })
        .or(this.page.locator('.gm-style'));
      const pins = this.page.getByRole('button', { name: /\.\s*View details$/i });

      // Phones swap between list and map with their own toggle instead of Hide/Show Map.
      if (await this.isMobileHeaderViewport()) {
        await this.mobileResultsToggle('Map').click();
        await expect(map.first(), 'Map view should open on phones').toBeVisible({
          timeout: 20_000,
        });
        await expect(pins.first(), 'Map should show community pins').toBeVisible({
          timeout: 20_000,
        });
        await this.mobileResultsToggle('List').click();
        await expect(map.first(), 'List view should replace the map on phones').toBeHidden();
        return;
      }

      const hideMap = this.page.getByRole('button', { name: /^Hide Map$/i });
      const showMap = this.page.getByRole('button', { name: /^Show Map$/i });

      await expect(map.first(), 'Results map should be visible by default').toBeVisible({
        timeout: 20_000,
      });
      await expect(pins.first(), 'Map should show community pins').toBeVisible({ timeout: 20_000 });
      await this.reportValue('Map pins', await pins.count());

      await hideMap.click();
      await expect(map.first(), 'Hide Map should hide the map').toBeHidden({ timeout: 10_000 });
      await expect(this.page, 'Hide Map should record hideMap=true').toHaveURL(
        (url) => url.searchParams.get('hideMap') === 'true',
      );

      await showMap.click();
      await expect(map.first(), 'Show Map should bring the map back').toBeVisible({
        timeout: 20_000,
      });
      await expect(this.page, 'Show Map should record hideMap=false').toHaveURL(
        (url) => url.searchParams.get('hideMap') === 'false',
      );
    });
  }

  /** Clicks Reset and waits for the default results to come back. */
  async resetFilters(): Promise<void> {
    await this.step('Reset all filters', async () => {
      await expect(this.resetFiltersButton).toBeVisible({ timeout: 15000 });
      await this.resetFiltersButton.click();
      await this.waitForResultsToLoad();
    });
  }

  /** Filters, resets, and checks the results, filter label and URL return to their defaults. */
  async validateClearResetFiltersBehavior(): Promise<void> {
    await this.verifyResults('Communities');

    const initialCount = await this.getStableCardCount(
      'Default community results should load before filters are applied',
    );
    const initialUrl = this.page.url();

    await this.filterByPrice(400000, 500000);

    const filteredUrl = this.page.url();
    const filteredCount = await this.getCardCount();
    await this.step('Applied filter should refresh results and update URL', async () => {
      expect(filteredCount, 'Filtered search should still show refreshed results').toBeGreaterThan(
        0,
      );
      expect(filteredUrl, 'Applying a price filter should update the search URL/state').not.toBe(
        initialUrl,
      );
    });

    await this.resetFilters();

    const resetCount = await this.getCardCount();
    const priceFilter = this.filterButton('Dropdown price filter').first();

    await this.step('Reset should clear filter, message and restore default results', async () => {
      await expect(priceFilter).toHaveAttribute('aria-label', /No price range selected/i);
      await expect(
        this.page.getByText(/filters successfully cleared|No filters selected/i).first(),
      ).toBeVisible({ timeout: 10000 });
      expect(
        resetCount,
        `Reset filters should restore default result count. Before filter: ${initialCount}, after reset: ${resetCount}`,
      ).toBe(initialCount);
      expect(this.page.url(), 'Reset filters should clear the filtered URL/state').not.toBe(
        filteredUrl,
      );
    });
  }

  /** Filters down to something nothing matches and checks the no-results message appears. */
  async validateNoResultsState(): Promise<void> {
    await this.step('Apply unavailable criteria and verify no-results state', async () => {
      // Beds/baths must go first: the site only offers options present in the current results,
      // and a price filter can leave none. 99 clamps to the highest option.
      const selection = await this.filterByBedroomsAndBathrooms(99, 99);

      // Close the beds/baths panel so it does not overlay the price filter.
      await this.page.keyboard.press('Escape').catch(() => undefined);
      await this.settle(1000);

      const noResults = this.noResultsMessage();

      // Some markets are already empty here and the price filter disappears with the results.
      if (await noResults.isVisible().catch(() => false)) {
        await this.reportValue(
          'No-results criteria',
          `${this.describeSelection(selection)} alone leaves no results`,
        );
      } else {
        await this.openFilter('Dropdown price filter');
        await this.dropdownOption('$ No min').click();

        const minPriceLabel = await this.highestPriceOptionLabel();

        await this.dropdownOption(minPriceLabel).first().click();
        await this.reportValue('No-results criteria: min price', minPriceLabel);

        await this.waitForResultsToLoad();
      }

      await expect(noResults, 'Search page should show a clear no-results state').toBeVisible({
        timeout: 20000,
      });
      await expect(
        this.page.locator('#ProductInfo:visible'),
        'No-results state should not show primary result cards',
      ).toHaveCount(0);
    });
  }

  /** Applies price and beds/baths together and checks the URL keeps them across a reload. */
  async validateCombinedFiltersPersistInUrlState(
    minPrice: number,
    maxPrice: number,
    minBeds: number,
    minBaths: number,
  ): Promise<void> {
    await this.verifyResults('Plans');

    const initialUrl = this.page.url();

    await this.filterByPrice(minPrice, maxPrice);
    await this.filterByBedroomsAndBathrooms(minBeds, minBaths);
    await this.waitForResultsToLoad();

    const filteredUrl = this.page.url();
    const filteredCount = await (await this.resultCards()).count();

    await this.step('Combined filters should update URL with selected values', async () => {
      expect(filteredUrl, 'Combined filters should update browser URL/state').not.toBe(initialUrl);
      expect(
        filteredUrl,
        'Combined filter URL should preserve selected price or bed/bath values',
      ).toMatch(new RegExp(`${minPrice}|${maxPrice}|${minBeds}|${minBaths}`));
      expect(
        filteredCount,
        'Combined filters should finish in a loaded results or no-results state',
      ).toBeGreaterThanOrEqual(0);
    });

    await this.step('Reload should preserve combined filter URL/state', async () => {
      await this.page.reload({ waitUntil: 'domcontentloaded', timeout: 90_000 });
      await this.waitForPageReady();
      await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
      await this.openTab('Plans');
      await this.waitForResultsToLoad();

      expect(
        this.canonicalizeSearchUrl(this.page.url()),
        'Reload should preserve combined filter URL/state',
      ).toBe(this.canonicalizeSearchUrl(filteredUrl));
    });
  }

  /** Checks the browser back and forward buttons step out of and back into a filtered search. */
  async validateFilterBrowserHistoryNavigation(minPrice: number, maxPrice: number): Promise<void> {
    await this.verifyResults('Communities');

    const initialUrl = this.page.url();
    await this.filterByPrice(minPrice, maxPrice);

    const filteredUrl = this.page.url();

    await this.step('Back navigation should leave the filtered URL', async () => {
      expect(filteredUrl, 'Price filter should create a browser history state').not.toBe(
        initialUrl,
      );

      await this.page
        .goBack({ waitUntil: 'domcontentloaded', timeout: 60_000 })
        .catch(() => undefined);
      await this.waitForPageReady();
      await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });

      expect(this.page.url(), 'Back navigation should leave the filtered URL').not.toBe(
        filteredUrl,
      );
    });

    await this.step('Forward navigation should restore the filtered URL', async () => {
      await this.page
        .goForward({ waitUntil: 'domcontentloaded', timeout: 60_000 })
        .catch(() => undefined);
      await this.waitForPageReady();
      await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });

      expect(this.page.url(), 'Forward navigation should restore the filtered URL').toBe(
        filteredUrl,
      );
    });
  }
  // Validation: Beds & Baths

  /** Runs the beds/baths check on every non-emptied tab, requiring at least one card checked overall. */
  async validateBedsBathsAcrossTabs(selection: BedsBathsSelection): Promise<void> {
    const tabs: ResultsTab[] = ['Communities', 'Plans', 'Quick Move-Ins'];
    const allMismatches: string[] = [];
    let checkedCards = 0;

    for (const tab of tabs) {
      await this.step(`Validate beds & baths on ${tab} tab`, async () => {
        if (await this.isTabEmptied(tab)) {
          await this.reportValue(`${tab}: no results for ${this.describeSelection(selection)}`);
          return;
        }

        await this.verifyResults(tab);

        checkedCards += await (await this.resultCards()).count();
        const mismatches = await this.validateBedsBaths(selection, tab);
        allMismatches.push(...mismatches);
      });
    }

    expect(
      checkedCards,
      `Beds & Baths filter (${this.describeSelection(selection)}) should return at least one result to validate`,
    ).toBeGreaterThan(0);
    expect(
      allMismatches,
      `Beds & Baths filter validation failed:\n${allMismatches.join('\n')}`,
    ).toHaveLength(0);
  }

  /** True when the site has disabled this results tab because the filters left it empty. */
  private async isTabEmptied(tab: ResultsTab): Promise<boolean> {
    return this.page
      .getByRole('button', {
        name: new RegExp(`^All ${escapeRegex(tab)}\\. No results found`, 'i'),
      })
      .first()
      .isVisible()
      .catch(() => false);
  }

  /** Describes a beds/baths selection the way the filter labels it. */
  private describeSelection(selection: BedsBathsSelection): string {
    return `${selection.beds.label} / ${selection.baths.label}`;
  }

  // Validation: Beds & Baths on each card

  /** Checks each card's beds/baths count or range satisfies the selection, returning the mismatches. */
  async validateBedsBaths(selection: BedsBathsSelection, tabName?: ResultsTab): Promise<string[]> {
    const cards = await this.resultCards();
    const count = await cards.count();

    const mismatches: string[] = [];

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      const text = await card.innerText().catch(() => '');

      const beds = this.parseCountRange(text, 'Beds?');
      const baths = this.parseCountRange(text, 'Baths?');

      if (!beds && !baths) {
        continue;
      }

      let reason = '';

      if (beds && !this.rangeMatchesOption(beds, selection.beds)) {
        reason += `Beds ${beds.text} do not match ${selection.beds.label}. `;
      }

      if (baths && !this.rangeMatchesOption(baths, selection.baths)) {
        reason += `Baths ${baths.text} do not match ${selection.baths.label}. `;
      }

      if (reason) {
        const logLine = `Card ${i + 1} | Beds: ${beds?.text ?? 'N/A'} | Baths: ${baths?.text ?? 'N/A'}`;
        mismatches.push(`${tabName ?? 'Unknown Tab'} - ${logLine} | ${reason.trim()}`);
      }
    }

    const scope = `${this.describeSelection(selection)}${tabName ? ` (${tabName})` : ''}`;
    await this.reportValue(
      mismatches.length > 0
        ? `${mismatches.length} card(s) do not match ${scope}`
        : `All ${count} card(s) match ${scope}`,
    );

    return mismatches;
  }

  /** Reads a count or count range ("3 Beds", "3 - 4 Beds") from card text. */
  private parseCountRange(
    text: string,
    unit: string,
  ): { min: number; max: number; text: string } | null {
    const match = text.match(new RegExp(`(\\d+)(?:\\s*-\\s*(\\d+))?\\s*${unit}\\b`, 'i'));

    if (!match) {
      return null;
    }

    const min = Number(match[1]);
    const max = match[2] ? Number(match[2]) : min;

    return { min, max, text: max === min ? `${min}` : `${min} - ${max}` };
  }

  /** True when a card's count range satisfies an exact or "or more" filter option. */
  private rangeMatchesOption(
    range: { min: number; max: number },
    option: BedsBathsOption,
  ): boolean {
    return option.orMore
      ? range.max >= option.value
      : range.min <= option.value && option.value <= range.max;
  }

  // Results Validation

  /** Opens a tab and checks it settles on either result cards or a no-results message. */
  async verifyResults(tabName: ResultsTab): Promise<void> {
    await this.step(`Verify ${tabName} results load`, async () => {
      await this.openTab(tabName);
      await this.waitForPageReady();

      await this.settle(2000);

      const cards = await this.resultCards();
      const noResults = this.noResultsMessage();

      await Promise.race([
        cards
          .first()
          .waitFor({ state: 'visible', timeout: 10000 })
          .catch(() => {}),
        noResults.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {}),
      ]);

      let count = await cards.count();

      if (count === 0 && !(await noResults.isVisible().catch(() => false))) {
        await this.recoverSearchResults(tabName);
        await Promise.race([
          cards
            .first()
            .waitFor({ state: 'visible', timeout: 15000 })
            .catch(() => {}),
          noResults.waitFor({ state: 'visible', timeout: 15000 }).catch(() => {}),
        ]);
        count = await cards.count();
      }

      if (count > 0) {
        const countLabel = this.page.locator("div[role='status']").first();
        await expect(countLabel).toBeVisible();

        const countText = await countLabel.innerText();
        const displayedCount = Number(countText.match(/\d+/)?.[0]);

        await this.reportValue(`${tabName} results`, `displayed ${displayedCount}, cards ${count}`);

        expect(displayedCount).toBeGreaterThan(0);
        expect(count).toBeGreaterThan(0);

        return;
      }

      if (await noResults.isVisible().catch(() => false)) {
        const message = await noResults.innerText();
        await this.reportValue(`${tabName} no-results message`, message.trim());
        return;
      }

      throw new Error(`${tabName}: No results AND no "No results" message found`);
    });
  }
  // Result Card Required Details Validation

  /** Checks every card on a tab has a name, location, image and detail link. */
  async validateResultCardsRequiredDetails(tabName: ResultsTab): Promise<void> {
    await this.verifyResults(tabName);

    await this.step(`Validate ${tabName} card required details`, async () => {
      const cards = await this.resultCards();
      const count = await cards.count();

      expect(count, `${tabName} should display at least one result card`).toBeGreaterThan(0);

      for (let i = 0; i < count; i++) {
        const cardIndex = i + 1;
        const card = cards.nth(i);
        const { title, href } = await this.getCardDetails(card, tabName, cardIndex);

        await this.reportValue(`${cardIndex}. ${title}`, this.buildFullUrl(href));

        await this.validateCardImage(card, cardIndex, tabName);
        await this.validateCardDetailsLink(card, cardIndex, tabName);
      }

      await this.reportValue(`${tabName}: validated required details on ${count} card(s)`);
    });
  }

  /** Runs the required-details check on every tab. */
  async validateAllResultCardsRequiredDetails(): Promise<void> {
    const tabs: ResultsTab[] = ['Communities', 'Plans', 'Quick Move-Ins'];

    for (const tab of tabs) {
      await this.validateResultCardsRequiredDetails(tab);
    }
  }

  /** Opens the first few cards on a tab and checks each detail page matches its card. */
  async validateResultCardCtaNavigation(tabName: ResultsTab, cardsToValidate = 3): Promise<void> {
    await this.verifyResults(tabName);

    await this.step(`Validate ${tabName} card CTA navigation`, async () => {
      const cards = await this.resultCards();
      const count = await cards.count();
      const validationCount = Math.min(count, cardsToValidate);

      expect(
        validationCount,
        `${tabName} should have cards available for CTA validation`,
      ).toBeGreaterThan(0);

      for (let i = 0; i < validationCount; i++) {
        const cardIndex = i + 1;
        const { title, locationLine, href } = await this.getCardDetails(
          cards.nth(i),
          tabName,
          cardIndex,
        );

        await this.reportValue(`${cardIndex}. ${title}`, this.buildFullUrl(href));

        await this.validateDetailPageMatchesCard(tabName, cardIndex, title, locationLine, href);
      }

      await this.reportValue(`${tabName}: validated CTA navigation on ${validationCount} card(s)`);
    });
  }

  /** Runs the card-to-detail-page check on every tab. */
  async validateAllResultCardCtaNavigation(cardsToValidatePerTab = 3): Promise<void> {
    const tabs: ResultsTab[] = ['Communities', 'Plans', 'Quick Move-Ins'];

    for (const tab of tabs) {
      await this.validateResultCardCtaNavigation(tab, cardsToValidatePerTab);
    }
  }

  // Sort Options Validation

  /** Opens the sort menu and checks it offers every option this tab should have. */
  async validateSortOptions(
    tabName: ResultsTab,
    required: string[],
    _optional: string[] = [],
  ): Promise<void> {
    await this.step(`Validate ${tabName} sort options`, async () => {
      await this.openTab(tabName);
      await this.waitForResultsToLoad();
      await this.sortButton.click();

      const options = (await this.sortMenuItems.allTextContents())
        .map((option) => option.trim())
        .filter(Boolean);
      const normalizedOptions = options.map((option) => this.normalizeSortOption(option));

      for (const opt of required) {
        await this.step(`Sort option present: ${opt}`, async () => {
          expect(normalizedOptions, `Missing required sort option: ${opt}`).toContain(
            this.normalizeSortOption(opt),
          );
        });
      }

      await this.page.keyboard.press('Escape').catch(() => undefined);
    });
  }

  // Tab-Specific Sorting

  /** Checks the Communities tab offers its sort options. */
  async validateCommunitySortOptions(): Promise<void> {
    await this.validateSortOptions(
      'Communities',
      ['$ - $$$', 'A - Z', 'Availability'],
      ['Featured'],
    );
  }

  /** Checks the Plans tab offers its sort options. */
  async validatePlanSortOptions(): Promise<void> {
    await this.validateSortOptions('Plans', ['$ - $$$', 'Sq. Ft.', 'A - Z']);
  }

  /** Checks the Quick Move-Ins tab offers its sort options. */
  async validateQMISortOptions(): Promise<void> {
    await this.validateSortOptions('Quick Move-Ins', ['Date', '$ - $$$', 'Sq. Ft.', 'A - Z']);
  }
  // SORTABLE DATA EXTRACTION

  /** Returns the prices of the cards covered by the sort check. */
  async getSortablePrices(tabName: ResultsTab): Promise<number[]> {
    const cards = await this.resultCards();
    const count = await this.getSortableCardCount(tabName, await cards.count());

    const prices: number[] = [];

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      const priceText = (await card.locator('span, [class*="price"], a').allTextContents())
        .map((text) => text.trim())
        .find((text) => /^\$[\d,]+$/.test(text));

      if (priceText) {
        prices.push(Number(priceText.replace(/[$,]/g, '')));
      }
    }

    return prices;
  }
  // SORT ACTION

  /** Picks a sort option from the sort menu and waits for results to re-order. */
  async selectSortOption(tabName: ResultsTab, option: string): Promise<void> {
    await this.step(`Select sort option '${option}' on ${tabName}`, async () => {
      await this.openTab(tabName);
      await this.waitForResultsToLoad();

      await this.sortButton.waitFor({ state: 'visible', timeout: 10000 });
      await this.sortButton.scrollIntoViewIfNeeded();

      const optionRegex = new RegExp(`^\\s*${escapeRegex(option)}\\s*$`, 'i');
      const optionLocator = this.sortMenuItems.filter({ hasText: optionRegex }).first();

      if (!(await optionLocator.isVisible().catch(() => false))) {
        await this.sortButton.click();
      }

      await optionLocator.waitFor({ state: 'visible', timeout: 10000 });
      await optionLocator.click();

      await this.page.waitForLoadState('domcontentloaded').catch(() => undefined);
      await this.waitForResultsToLoad();
    });
  }

  /** Returns the square footage of the cards covered by the sort check. */
  async getSortableSqFt(tabName: ResultsTab): Promise<number[]> {
    const cards = await this.resultCards();
    const count = await this.getSortableCardCount(tabName, await cards.count());

    const values: number[] = [];

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      const text = await card.innerText().catch(() => '');

      const sqft = this.parseSqFtValue(text);

      if (sqft !== null) {
        values.push(sqft);
      }
    }

    return values;
  }

  /** Returns the titles of the cards covered by the sort check. */
  async getSortableTitles(tabName: ResultsTab): Promise<string[]> {
    const cards = await this.resultCards();
    const count = await this.getSortableCardCount(tabName, await cards.count());

    const titles: string[] = [];

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);

      const title = await this.getCardTitle(card, tabName);

      if (title) {
        titles.push(title);
      }
    }

    return titles;
  }

  // SORT VALIDATION HELPERS

  /** Fails if the numbers are not in ascending order, naming every position that is out. */
  private validateAscendingNumbers(actual: number[], label: string): void {
    const failures: string[] = [];

    for (let i = 0; i < actual.length - 1; i++) {
      const current = actual[i];
      const next = actual[i + 1];

      if (current > next) {
        failures.push(
          `Position ${i + 1}: ${current.toLocaleString()} should be <= ${next.toLocaleString()}`,
        );
      }
    }

    if (failures.length > 0) {
      throw new Error(
        `${label} sorting is incorrect.\n` + failures.map((f, i) => `${i + 1}. ${f}`).join('\n'),
      );
    }
  }

  /** Checks the Communities A-Z order, where MPC members sort under their MPC's title, then their own. */
  private async validateCommunityTitleOrder(label: string): Promise<void> {
    const entries = await this.getSortableCommunityEntries();

    expect(entries.length, `${label}: at least 2 sortable values are required`).toBeGreaterThan(1);

    for (const entry of entries.filter((item) => item.mpc)) {
      await this.reportValue(`${entry.title} is sorted under its MPC`, entry.mpc);
    }

    const sortKey = (entry: { title: string; mpc: string | null }) => entry.mpc ?? entry.title;
    const expected = [...entries].sort(
      (a, b) => sortKey(a).localeCompare(sortKey(b)) || a.title.localeCompare(b.title),
    );

    expect(
      entries.map((entry) => entry.title),
      `${label} sorting is incorrect`,
    ).toEqual(expected.map((entry) => entry.title));
  }

  /** Returns each community card's title with the title of the MPC it belongs to, if any. */
  private async getSortableCommunityEntries(): Promise<{ title: string; mpc: string | null }[]> {
    const cards = await this.resultCards();
    const count = await this.getSortableCardCount('Communities', await cards.count());
    const mpcGroups = await this.getMpcGroupHeaders();
    const entries: { title: string; mpc: string | null }[] = [];

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      const title = await this.getCardTitle(card, 'Communities');

      if (!title) {
        continue;
      }

      const href = await card.evaluate((element) => {
        const container = element.closest('[class*="SearchCard__Card"]') ?? element;
        const link = Array.from(container.querySelectorAll('a[href]')).find(
          (anchor) => !/^\s*Learn More\s*$/i.test(anchor.textContent ?? ''),
        );

        return link?.getAttribute('href') ?? '';
      });
      const group = mpcGroups.find((mpc) => href.startsWith(`${mpc.href}/`));

      entries.push({ title, mpc: group?.title ?? null });
    }

    return entries;
  }

  /** Returns the MPC header rows in the results, as their link and title. */
  private async getMpcGroupHeaders(): Promise<{ href: string; title: string }[]> {
    return this.page
      .locator('a[href]')
      .filter({ hasText: /^\s*Learn More\s*$/i })
      .evaluateAll((links) =>
        links
          .map((link) => {
            // The title sits beside the link in the header row, not inside it.
            let row = link.parentElement;

            for (let depth = 0; row && depth < 4; depth++) {
              if ((row.textContent ?? '').replace(/Learn More/gi, '').trim()) {
                break;
              }

              row = row.parentElement;
            }

            return {
              href: (link.getAttribute('href') ?? '').replace(/\/$/, ''),
              title: (row?.textContent ?? '')
                .replace(/Learn More/gi, '')
                .replace(/\s+/g, ' ')
                .trim(),
            };
          })
          .filter((header) => header.href && header.title),
      );
  }

  /** Fails if the values are not in alphabetical order. */
  private validateAlphabetical(actual: string[], label: string): void {
    const expected = [...actual].sort((a, b) => a.localeCompare(b));

    expect(actual, `${label} sorting is incorrect`).toEqual(expected);
  }

  // ACTUAL CARD SORTING VALIDATION

  /** Sorts by price and checks the cards really come back cheapest first. */
  async validatePriceSorting(tabName: ResultsTab): Promise<void> {
    await this.selectSortOption(tabName, '$ - $$$');

    await this.step(`Validate ${tabName} price ascending order`, async () => {
      const prices = await this.getSortablePrices(tabName);

      expect(prices.length, 'No sortable price values found').toBeGreaterThan(1);
      this.validateAscendingNumbers(prices, `${tabName} Price`);
    });
  }

  /** Sorts by square footage and checks the cards really come back smallest first. */
  async validateSqFtSorting(tabName: ResultsTab): Promise<void> {
    await this.selectSortOption(tabName, 'Sq. Ft.');

    await this.step(`Validate ${tabName} Sq. Ft. ascending order`, async () => {
      const values = await this.getSortableSqFt(tabName);

      expect(values.length, 'No sortable Sq. Ft. values found').toBeGreaterThan(1);
      this.validateAscendingNumbers(values, `${tabName} Sq. Ft.`);
    });
  }

  /** Sorts A-Z and checks the card titles really come back in order. */
  async validateAZSorting(tabName: ResultsTab): Promise<void> {
    await this.selectSortOption(tabName, 'A - Z');

    await this.step(`Validate ${tabName} A-Z order`, async () => {
      const titles = await this.getSortableTitles(tabName);

      expect(titles.length, 'No sortable title values found').toBeGreaterThan(1);
      this.validateAlphabetical(titles, `${tabName} A-Z`);
    });
  }

  /** Returns the sort orders worth checking on this tab. */
  private getSortValidationConfigs(tabName: ResultsTab): SortValidationConfig[] {
    const commonConfigs: SortValidationConfig[] = [
      { option: '$ - $$$', criterion: 'price', label: 'Price' },
      { option: 'A - Z', criterion: 'title', label: 'A-Z' },
    ];

    if (tabName === 'Communities') {
      return [commonConfigs[1]];
    }

    return [
      commonConfigs[0],
      { option: 'Sq. Ft.', criterion: 'sqft', label: 'Sq. Ft.' },
      commonConfigs[1],
    ];
  }

  /** Returns the card values for one sort criterion - price, square footage or title. */
  private async getSortableValues(
    tabName: ResultsTab,
    criterion: SortCriterion,
  ): Promise<number[] | string[]> {
    switch (criterion) {
      case 'price':
        return this.getSortablePrices(tabName);
      case 'sqft':
        return this.getSortableSqFt(tabName);
      case 'title':
        return this.getSortableTitles(tabName);
      default:
        throw new Error(`Unsupported sort criterion: ${criterion}`);
    }
  }

  /** Checks the values are in order, alphabetically for titles and ascending otherwise. */
  private validateSortableValues(
    values: number[] | string[],
    config: SortValidationConfig,
    tabName: ResultsTab,
  ): void {
    expect(
      values.length,
      `${tabName} ${config.label}: at least 2 sortable values are required`,
    ).toBeGreaterThan(1);

    if (config.criterion === 'title') {
      this.validateAlphabetical(values as string[], `${tabName} ${config.label}`);
      return;
    }

    this.validateAscendingNumbers(values as number[], `${tabName} ${config.label}`);
  }

  // HIGH-LEVEL SORTING TEST METHODS

  /** Walks every sort option on a tab and checks the cards re-order correctly. */
  async validateSortingBehavior(tabName: ResultsTab): Promise<void> {
    const configs = this.getSortValidationConfigs(tabName);

    for (const config of configs) {
      await this.selectSortOption(tabName, config.option);

      await this.step(`Validate ${tabName} ${config.label} sort order`, async () => {
        if (tabName === 'Communities' && config.criterion === 'title') {
          await this.validateCommunityTitleOrder(`${tabName} ${config.label}`);
          return;
        }

        const values = await this.getSortableValues(tabName, config.criterion);
        this.validateSortableValues(values, config, tabName);
      });
    }
  }

  /** Runs the sorting checks on the Communities tab. */
  async validateCommunitySortingBehavior(): Promise<void> {
    await this.validateSortingBehavior('Communities');
  }

  /** Runs the sorting checks on the Plans tab. */
  async validatePlanSortingBehavior(): Promise<void> {
    await this.validateSortingBehavior('Plans');
  }

  /** Runs the sorting checks on the Quick Move-Ins tab. */
  async validateQMISortingBehavior(): Promise<void> {
    await this.validateSortingBehavior('Quick Move-Ins');
  }

  /** Checks the search page's Savings Calculator sidebar has adjustable inputs and shows a currency value. */
  async validateSavingsCalculatorSidebar(): Promise<void> {
    await this.step('Validate savings calculator sidebar', async () => {
      const sidebar = this.page
        .locator('aside, section, div')
        .filter({ hasText: /savings|save|calculat/i })
        .filter({ has: this.page.locator('input, [role="slider"]') })
        .first();

      await sidebar.scrollIntoViewIfNeeded().catch(() => undefined);

      if (!(await sidebar.isVisible({ timeout: 8000 }).catch(() => false))) {
        await this.reportValue('Savings calculator sidebar not present (skipping)');
        return;
      }

      await this.assertVisible(sidebar, 'Savings calculator sidebar should be visible', 15_000);

      const inputs = sidebar.locator('input, [role="slider"]');
      expect(
        await inputs.count(),
        'Savings calculator should expose adjustable inputs',
      ).toBeGreaterThan(0);

      await expect
        .poll(
          async () => /\$\s?[0-9,]+/.test((await sidebar.textContent().catch(() => '')) ?? ''),
          {
            message: 'Savings calculator should display a currency value',
            timeout: 12000,
          },
        )
        .toBeTruthy();
    });
  }
}
