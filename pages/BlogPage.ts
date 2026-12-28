import { expect, Locator, Page } from '@playwright/test';
import { getEnvConfig } from '../config/environments/envConfig';
import { escapeRegex, getFooter } from '../utils/web/pageObjectUtils';
import { BasePage } from './BasePage';

/* Blog page object. Nothing here names a category, article or blog path: the blog root comes from
   the footer link, categories from the category nav, and articles from each category's list. */

export type BlogCategory = {
  name: string;
  path: string;
  advertisedCount: number;
};

export type BlogArticleLink = {
  title: string;
  path: string;
};

/** The category an article was listed under, and how many articles that category lists. */
export type BlogArticleCategory = {
  path: string;
  articleCount: number;
};

/** True when the two texts share a word of four or more letters, case and punctuation ignored. */
function sharesSignificantWord(a: string, b: string): boolean {
  const words = (text: string) => text.toLowerCase().match(/[a-z0-9]{4,}/g) ?? [];
  const bWords = new Set(words(b));
  return words(a).some((word) => bWords.has(word));
}

/** Matches the publish date the blog prints on cards and articles, e.g. "October 29, 2026". */
const PUBLISH_DATE_PATTERN =
  /\b(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}/;

/** Strips the origin, the /us or /ca country root and any trailing slash from a URL or href. */
function toSitePath(urlOrHref: string): string {
  const pathname = new URL(urlOrHref, 'http://site.local').pathname;

  return pathname.replace(/^\/(us|ca)(?=\/|$)/i, '').replace(/\/+$/, '') || '/';
}

export class BlogPage extends BasePage {
  readonly main: Locator;
  readonly heading: Locator;
  readonly categoryNav: Locator;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly relatedHeading: Locator;
  readonly relatedSection: Locator;

  private blogRootPath: string | null = null;

  /** Sets up the page object with the locators it needs. */
  constructor(page: Page) {
    super(page);

    this.main = page.locator('main').first();
    this.heading = this.main.getByRole('heading', { level: 1 });
    this.categoryNav = this.main.getByRole('navigation', { name: /Blog categories/i });
    this.searchBox = this.main.getByRole('searchbox', { name: /Search the blog/i });
    this.searchButton = this.main.getByRole('search').getByRole('button', { name: /^Search$/i });
    this.relatedHeading = this.main.getByRole('heading', { name: /^Related$/i });
    // The Related list is not always in an <aside>, so take the nearest container that holds links.
    this.relatedSection = this.relatedHeading.locator('xpath=ancestor::*[.//a[@href]][1]');
  }

  /** The blog root path, as the footer link published it. */
  get rootPath(): string {
    expect(this.blogRootPath, 'Open the blog from the footer before using its root').toBeTruthy();

    return this.blogRootPath!;
  }

  // Navigation

  /** Opens the country home page and follows the footer Blog link; false when the country has no blog. */
  async openFromFooter(): Promise<boolean> {
    return this.step('Open the blog from the footer Blog link', async () => {
      await this.navigate();

      const blogLink = getFooter(this.page).getByRole('link', { name: /^Blog$/i });

      if (
        !(await this.isFeaturePresent(blogLink, 'blog.footerLink', 'Footer Blog link', {
          state: 'attached',
          timeout: 15_000,
        }))
      ) {
        return false;
      }

      await blogLink.scrollIntoViewIfNeeded();
      await this.assertVisible(blogLink, 'Footer should expose a Blog link', 15_000);

      const href = await blogLink.getAttribute('href');

      this.assertTruthy(href, 'Footer Blog link should carry an href');
      this.blogRootPath = toSitePath(href);
      await this.reportValue('Blog root from footer', this.buildFullUrl(href));

      await this.neutralizeChatWidget();
      await blogLink.click({ noWaitAfter: true });
      await this.waitForSitePath(this.blogRootPath);
      await this.settleOnPage();

      return true;
    });
  }

  /** Opens a blog path directly under the current country root. */
  async openPath(sitePath: string): Promise<void> {
    await this.step(`Open blog page ${sitePath}`, async () => {
      const { baseURL } = getEnvConfig();

      await this.gotoAndVerifyResponse(`${baseURL}${this.location.homeURL}${sitePath}`);
      await this.waitForSitePath(sitePath);
      await this.settleOnPage();
    });
  }

  /** Clicks a category in the blog category nav and waits for its page. */
  async openCategoryFromNav(category: BlogCategory): Promise<void> {
    await this.step(`Open blog category from nav: ${category.name}`, async () => {
      const link = this.categoryNav.getByRole('link', {
        name: new RegExp(`^${escapeRegex(category.name)}$`, 'i'),
      });

      await this.assertVisible(link, `Category nav should list ${category.name}`);
      await link.click({ noWaitAfter: true });
      await this.waitForSitePath(category.path);
      await this.settleOnPage();
    });
  }

  // Blog home

  /** Checks the blog home shows its heading, featured article, category nav and search. */
  async validateBlogHome(): Promise<void> {
    await this.step('Validate blog home', async () => {
      await this.assertVisible(this.heading, 'Blog home should show an H1', 20_000);
      await this.reportValue('Blog home heading', (await this.heading.innerText()).trim());

      const featuredReadMore = this.main.getByRole('link', { name: /^Read More/i }).first();

      await this.assertVisible(featuredReadMore, 'Blog home should feature an article to read');
      expect(
        toSitePath((await featuredReadMore.getAttribute('href')) ?? ''),
        'Featured article should link to an article under the blog root',
      ).toMatch(new RegExp(`^${escapeRegex(this.rootPath)}/[^/]+/[^/]+$`, 'i'));

      await this.assertVisible(this.categoryNav, 'Blog home should show the category navigation');
      await this.assertVisible(this.searchBox, 'Blog home should show the blog search box');
      await this.assertVisible(this.searchButton, 'Blog home should show the blog search button');
    });
  }

  /** Reads each category from the nav, with the article count its home section advertises. */
  async getCategories(): Promise<BlogCategory[]> {
    return this.step('Discover blog categories', async () => {
      const navLinks = await this.categoryNav.getByRole('link').evaluateAll((links) =>
        links.map((link) => ({
          name: (link.textContent ?? '').replace(/\s+/g, ' ').trim(),
          href: link.getAttribute('href') ?? '',
        })),
      );

      expect(
        navLinks.length,
        'Blog category nav should list at least one category',
      ).toBeGreaterThan(0);

      const categories: BlogCategory[] = [];

      for (const navLink of navLinks) {
        // "View all 3 Homebuying articles": the count the home page promises for the category.
        const viewAll = this.main.getByRole('link', {
          name: new RegExp(`^View all (\\d+) ${escapeRegex(navLink.name)} articles$`, 'i'),
        });

        await this.assertAttached(
          viewAll,
          `Blog home should have a "View all" link for the ${navLink.name} category`,
        );

        const label = (await viewAll.getAttribute('aria-label')) ?? (await viewAll.innerText());
        const advertisedCount = Number(label.match(/View all\s+(\d+)/i)?.[1] ?? NaN);

        expect(navLink.href, `${navLink.name} nav link should carry an href`).toBeTruthy();
        expect(
          toSitePath((await viewAll.getAttribute('href')) ?? ''),
          `${navLink.name} "View all" link should open the same page as its nav link`,
        ).toBe(toSitePath(navLink.href));

        categories.push({ name: navLink.name, path: toSitePath(navLink.href), advertisedCount });
      }

      await this.reportValue(
        `Blog categories (${categories.length})`,
        categories.map((c) => `${c.name} (${c.advertisedCount}) -> ${c.path}`).join(' | '),
      );

      return categories;
    });
  }

  /** Returns the featured article's title and path from the blog home. */
  async getFeaturedArticle(): Promise<BlogArticleLink> {
    const readMore = this.main.getByRole('link', { name: /^Read More/i }).first();
    const label = (await readMore.getAttribute('aria-label')) ?? '';
    const title = label.replace(/^Read More:?\s*/i, '').trim();

    this.assertTruthy(title, 'Featured "Read More" link should name its article');

    return { title, path: toSitePath((await readMore.getAttribute('href')) ?? '') };
  }

  // Category pages

  /** Checks a category page's heading, advertised count and article list agree with the blog home. */
  async validateCategoryPage(category: BlogCategory): Promise<BlogArticleLink[]> {
    return this.step(`Validate blog category: ${category.name}`, async () => {
      await this.assertHeadingContains(
        new RegExp(`^\\s*${escapeRegex(category.name)}\\s*$`, 'i'),
        `${category.name} category page H1 should name the category`,
      );

      const resultCount = this.main.getByText(/^\d+ articles?$/i).first();

      await this.assertVisible(
        resultCount,
        `${category.name} should state how many articles it has`,
      );

      const shownCount = Number((await resultCount.innerText()).match(/\d+/)?.[0] ?? NaN);

      expect(
        shownCount,
        `${category.name} page count should match the "View all ${category.advertisedCount}" link on the blog home`,
      ).toBe(category.advertisedCount);

      const pageSize = Number(
        (await this.main
          .getByRole('combobox', { name: /^Show$/i })
          .inputValue()
          .catch(() => '')) || Number.POSITIVE_INFINITY,
      );
      const articles = await this.getArticleLinksOnPage();

      expect(
        articles.length,
        `${category.name} should list ${Math.min(shownCount, pageSize)} article card(s)`,
      ).toBe(Math.min(shownCount, pageSize));

      for (const article of articles) {
        expect(
          article.path.startsWith(`${category.path}/`),
          `Article "${article.title}" listed under ${category.name} should live under ${category.path}`,
        ).toBeTruthy();
      }

      await this.reportValue(
        `${category.name} articles (${articles.length})`,
        articles.map((a) => `${a.title} -> ${a.path}`).join(' | '),
      );

      return articles;
    });
  }

  /** Returns the article cards listed on the current page, without judging them. */
  async listArticles(): Promise<BlogArticleLink[]> {
    const articles = await this.getArticleLinksOnPage();

    await this.reportValue(`Articles listed on ${toSitePath(this.page.url())}`, articles.length);

    return articles;
  }

  /** Checks the browser tab title names the category, not a generic placeholder. */
  async validateCategoryTitle(category: BlogCategory): Promise<void> {
    await this.step(`Validate blog category title: ${category.name}`, async () => {
      const title = await this.page.title();

      await this.reportValue(`${category.name} page title`, title);
      expect
        .soft(title, `${category.name} category page title should name the category`)
        .toMatch(new RegExp(escapeRegex(category.name), 'i'));
    });
  }

  // Article pages

  /** Checks an article's heading, title, date, back link, images and related links; failures are soft so every article is audited. */
  async validateArticle(article: BlogArticleLink, category: BlogArticleCategory): Promise<void> {
    await this.step(`Validate blog article: ${article.title}`, async () => {
      const softExpect = expect.configure({ soft: true });

      await this.assertVisible(this.heading, `${article.title} should show an H1`, 20_000);

      const heading = (await this.heading.innerText()).replace(/\s+/g, ' ').trim();
      const tabTitle = (await this.page.title()).trim();

      softExpect(heading, 'Article H1 should match the card title that linked to it').toBe(
        article.title,
      );
      // The tab title is its own SEO field and may be shorter than the H1, so it is matched on
      // shared words: a CMS item name such as "Blog Article I" shares none with its article.
      await this.reportValue('Article tab title', tabTitle);
      softExpect(tabTitle, 'Article tab title should not be empty').not.toBe('');
      softExpect(
        sharesSignificantWord(tabTitle, heading),
        `Article tab title "${tabTitle}" should describe the article "${heading}"`,
      ).toBe(true);
      softExpect(await this.main.innerText(), 'Article should print its publish date').toMatch(
        PUBLISH_DATE_PATTERN,
      );

      const backLink = this.main.getByRole('link', { name: /go back/i }).first();

      softExpect(
        (await backLink.getAttribute('href').catch(() => null)) ?? '',
        'Article back link should return to its category',
      ).toBe(category.path);

      await this.validateArticleImagesLoad(softExpect);
      await this.validateRelatedArticles(article, category, softExpect);
    });
  }

  // Search

  /** Searches the blog through the search box and waits for the results page. */
  async search(term: string): Promise<void> {
    await this.step(`Search the blog for "${term}"`, async () => {
      await this.searchBox.fill(term);
      await this.searchButton.click({ noWaitAfter: true });
      await this.page.waitForURL(
        (url) =>
          toSitePath(url.href).startsWith(`${this.rootPath}/`) &&
          url.searchParams.get('q') === term,
        { timeout: 30_000 },
      );
      await this.settleOnPage();
    });
  }

  /** Checks the results page names the term and lists the expected article. */
  async validateSearchResults(term: string, expected: BlogArticleLink): Promise<void> {
    await this.step(`Validate blog search results for "${term}"`, async () => {
      await this.assertVisible(
        this.main.getByRole('heading', {
          name: new RegExp(`^Results for\\W+${escapeRegex(term)}\\W*$`, 'i'),
        }),
        `Search results should be headed with the term "${term}"`,
      );

      const results = await this.getArticleLinksOnPage();

      await this.reportValue(
        `Results for "${term}" (${results.length})`,
        results.map((r) => r.path).join(' | '),
      );
      expect(
        results.map((r) => r.path),
        `Searching "${term}" should find the article it was taken from (${expected.path})`,
      ).toContain(expected.path);
    });
  }

  /** Checks an unmatched search shows the no-results state with articles to browse instead. */
  async validateNoResults(term: string): Promise<void> {
    await this.step(`Validate blog no-results state for "${term}"`, async () => {
      await this.assertVisible(
        this.main.getByRole('heading', {
          name: new RegExp(`^No results for\\W+${escapeRegex(term)}\\W*$`, 'i'),
        }),
        `Searching "${term}" should show the no-results heading`,
      );
      await this.assertVisible(
        this.main.getByRole('heading', { name: /^Latest articles$/i }),
        'No-results page should offer the latest articles',
      );
      expect(
        (await this.getArticleLinksOnPage()).length,
        'No-results page should still list articles to browse',
      ).toBeGreaterThan(0);
    });
  }

  // Helpers

  /** Article cards in main, as title and path: links exactly two levels below the blog root. */
  private async getArticleLinksOnPage(): Promise<BlogArticleLink[]> {
    const links = await this.main.locator('a[href]').evaluateAll((anchors) =>
      anchors.map((anchor) => ({
        href: anchor.getAttribute('href') ?? '',
        title: (anchor.querySelector('h2, h3')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
      })),
    );
    const articlePattern = new RegExp(`^${escapeRegex(this.rootPath)}/[^/]+/[^/]+$`, 'i');
    const byPath = new Map<string, BlogArticleLink>();

    for (const link of links) {
      const path = toSitePath(link.href);

      if (articlePattern.test(path) && link.title && !byPath.has(path)) {
        byPath.set(path, { title: link.title, path });
      }
    }

    return [...byPath.values()];
  }

  /** Scrolls each article image into view and checks it actually loaded. */
  private async validateArticleImagesLoad(softExpect: typeof expect): Promise<void> {
    // Body images sit in <figure>; Related thumbnails are left to the related-link check.
    const articleImages = this.main.locator('figure img');
    const count = await articleImages.count();

    await this.reportValue('Article images', count);

    for (let i = 0; i < count; i++) {
      const image = articleImages.nth(i);

      await image.scrollIntoViewIfNeeded().catch(() => undefined);
      await softExpect
        .poll(() => image.evaluate((img) => (img as HTMLImageElement).naturalWidth), {
          message: `Article image ${i + 1} (${await image.getAttribute('alt')}) should load`,
          timeout: 15_000,
        })
        .toBeGreaterThan(0);
    }
  }

  /** Checks the Related list links to other articles that resolve; required only when the category has other articles to relate. */
  private async validateRelatedArticles(
    article: BlogArticleLink,
    category: BlogArticleCategory,
    softExpect: typeof expect,
  ): Promise<void> {
    if (category.articleCount < 2) {
      await this.reportValue(
        'Related section not required',
        `${article.title} is the only article in ${category.path}`,
      );
      return;
    }

    await this.relatedHeading.scrollIntoViewIfNeeded().catch(() => undefined);
    await softExpect(
      this.relatedHeading,
      `${article.title} should show a Related section (its category has ${category.articleCount} articles)`,
    ).toBeVisible({ timeout: 10_000 });

    const relatedPaths = await this.relatedSection
      .locator('a[href]')
      .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href') ?? ''));

    softExpect(
      relatedPaths.length,
      'Related section should link at least one article',
    ).toBeGreaterThan(0);

    for (const href of relatedPaths) {
      const path = toSitePath(href);

      softExpect(path, 'A related article should not link back to itself').not.toBe(article.path);
      softExpect(
        await this.getStatus(this.buildFullUrl(href)),
        `Related article ${path} should resolve`,
      ).toBe(200);
    }

    await this.reportValue('Related articles', relatedPaths.join(' | '));
  }

  /** Gets the HTTP status for a URL without navigating to it. */
  private async getStatus(url: string): Promise<number | string> {
    const response = await this.page.request
      .get(url, { failOnStatusCode: false, timeout: 30_000 })
      .catch((error: Error) => error.message.slice(0, 60));

    return typeof response === 'string' ? response : response.status();
  }

  /** Waits for the browser to reach a site path, ignoring the country root and query string. */
  private async waitForSitePath(sitePath: string): Promise<void> {
    await this.page.waitForURL((url) => toSitePath(url.href) === sitePath, { timeout: 30_000 });
  }

  /** Lets a client-side route render and clears the usual overlays. */
  private async settleOnPage(): Promise<void> {
    await this.waitForPageReady();
    await this.ensurePageRendered();
    await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
  }
}
