/**
 * ENV=STAGE LOCATION=USA npx playwright test tests/blogPages.spec.ts --project=Chrome
 * Blog validation. Nothing is hardcoded: the blog root comes from the footer Blog link, then
 * categories, counts and articles are discovered from the pages themselves.
 */

import { expect, test } from '@playwright/test';
import { getLocationConfig } from '../config/locations/locationConfig';
import { BlogArticleCategory, BlogPage } from '../pages/BlogPage';
import { annotate, Severity } from '../utils/reporting/allureMeta';

const location = getLocationConfig();

/** Picks the most distinctive word of a title to search for: its longest alphabetic word. */
function pickSearchTerm(title: string): string {
  return (title.match(/[A-Za-z]{4,}/g) ?? []).sort((a, b) => b.length - a.length)[0] ?? title;
}

test.describe(`Blog - ${location.country}`, () => {
  let blogPage: BlogPage;

  test.beforeEach(async ({ page }) => {
    blogPage = new BlogPage(page);

    await annotate({
      location: location.country,
      feature: 'Blog',
      owner: 'QA Automation',
      severity: Severity.NORMAL,
      tags: ['regression'],
    });

    const hasBlog = await test.step('Open the blog from the footer', async () =>
      blogPage.openFromFooter());

    test.skip(!hasBlog, `No blog for ${location.country} (declared in featureExpectations.ts)`);
  });

  test.describe('Blog Home', () => {
    test(`@smoke @regression | ${location.country} | Blog home should load with featured article, categories and search`, async () => {
      await test.step('Validate blog home', async () => {
        await blogPage.validateBlogHome();
      });
      await test.step('Validate every category has a "View all" section', async () => {
        await blogPage.getCategories();
      });
    });

    test(`@regression | ${location.country} | Blog home image and video URLs return 200`, async () => {
      await test.step('Validate media URLs return 200', async () => {
        await blogPage.validateImageAndVideoUrlsReturn200(`Blog home (${location.country})`);
      });
    });
  });

  test.describe('Categories', () => {
    test(`@regression | ${location.country} | Every blog category should list the articles its home section advertises`, async () => {
      const categories = await blogPage.getCategories();

      for (const category of categories) {
        await test.step(`Category: ${category.name}`, async () => {
          await blogPage.openCategoryFromNav(category);
          await blogPage.validateCategoryPage(category);
        });
      }
    });

    test(`@regression | ${location.country} | Every blog category page should carry a descriptive title`, async () => {
      const categories = await blogPage.getCategories();

      for (const category of categories) {
        await test.step(`Category title: ${category.name}`, async () => {
          await blogPage.openCategoryFromNav(category);
          await blogPage.validateCategoryTitle(category);
        });
      }
    });
  });

  test.describe('Articles', () => {
    test(`@regression | ${location.country} | Every blog article should render its heading, date, images and related links`, async () => {
      test.setTimeout(10 * 60 * 1000);

      const categories = await blogPage.getCategories();
      const articlesByCategory: Array<{
        category: BlogArticleCategory;
        title: string;
        path: string;
      }> = [];

      await test.step('Discover articles from every category page', async () => {
        for (const category of categories) {
          await blogPage.openCategoryFromNav(category);

          const articles = await blogPage.listArticles();
          const advertised = Number.isNaN(category.advertisedCount) ? 0 : category.advertisedCount;
          const articleCategory = {
            path: category.path,
            articleCount: Math.max(articles.length, advertised),
          };
          for (const article of articles) {
            articlesByCategory.push({ category: articleCategory, ...article });
          }
        }
      });

      expect(
        articlesByCategory.length,
        'The blog should publish at least one article',
      ).toBeGreaterThan(0);

      for (const article of articlesByCategory) {
        await test.step(`Article: ${article.title}`, async () => {
          await blogPage.openPath(article.path);
          await blogPage.validateArticle(article, article.category);
        });
      }
    });
  });

  test.describe('Search', () => {
    test(`@regression | ${location.country} | Blog search should find a discovered article`, async () => {
      const featured = await blogPage.getFeaturedArticle();
      const term = pickSearchTerm(featured.title);

      await blogPage.search(term);
      await blogPage.validateSearchResults(term, featured);
    });

    test(`@regression | ${location.country} | Blog search should show a no-results state for an unmatched term`, async () => {
      // Unique per run, so it can never match real content.
      const term = `qanomatch${Date.now()}`;

      await blogPage.search(term);
      await blogPage.validateNoResults(term);
    });
  });
});
