/**
 * npx playwright test tests/sitemapCountryPrefix.spec.ts
 * Checks the country URL format of every row in the HTML sitemap view (?view=html):
 *  - a row's US link must open under /us/ and its CA link under /ca/, and each must return
 *    HTTP 200 (opened in the browser, each as a first-time visitor);
 *  - a row with neither a US nor a CA version must not contain /us/ or /ca/, both as listed and
 *    after its server redirects (followed over HTTP, which keeps 2,700 pages to minutes).
 * The Default version of a multi-country row carries no country rule and is not checked.
 */

import {
  APIRequestContext,
  Browser,
  expect,
  request as playwrightRequest,
  test,
} from '@playwright/test';
import { isMobileBrowserProject } from '../config/browserSelection';
import { getEnvConfig } from '../config/environments/envConfig';
import { SitemapPage } from '../pages/SitemapPage';
import { annotate, Severity } from '../utils/reporting/allureMeta';
import { reportValue, step } from '../utils/reporting/allureReporter';
import {
  fetchHtmlSitemapRows,
  getCountryRoot,
  getSitemapUrl,
  resolveUrlOverHttp,
  type LandedUrl,
  type SitemapCountry,
} from '../utils/web/sitemap';

const HTTP_CONCURRENCY = 16;
const BROWSER_SESSIONS = 3;
const OPEN_ATTEMPTS = 2;

type CountryVersion = { country: SitemapCountry; url: string };
type CountryResult = LandedUrl & { country: SitemapCountry };

/** Runs a task for every item, sharing the items out across the given workers. */
async function runAcrossWorkers<W, T, R>(
  workers: W[],
  items: T[],
  task: (worker: W, item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let next = 0;

  await Promise.all(
    workers.map(async (worker) => {
      while (next < items.length) {
        const index = next++;
        results[index] = await task(worker, items[index]);
      }
    }),
  );

  return results;
}

/** Opens a URL as a first-time visitor, retrying once in a new context if navigation fails. */
async function openAsNewVisitor(browser: Browser, url: string): Promise<LandedUrl> {
  let result: LandedUrl | undefined;

  // Visiting a country page sets a language cookie that redirects later bare URLs to that
  // country, so each URL gets a context of its own and the result does not depend on run order.
  for (let attempt = 1; attempt <= OPEN_ATTEMPTS; attempt++) {
    const context = await browser.newContext();

    try {
      result = await new SitemapPage(await context.newPage()).openSitemapUrl(url);
    } finally {
      await context.close().catch(() => undefined);
    }

    // Renderer crashes and dropped connections are transient; a second failure is reported.
    if (!result.error) {
      return result;
    }
  }

  return result!;
}

/** Follows every URL's server redirects over HTTP. */
async function resolveAllOverHttp(urls: string[]): Promise<LandedUrl[]> {
  // ASP.NET serialises requests that share a session cookie, so each worker gets its own context.
  const contexts: APIRequestContext[] = await Promise.all(
    Array.from({ length: HTTP_CONCURRENCY }, () => playwrightRequest.newContext()),
  );

  try {
    return await runAcrossWorkers(contexts, urls, resolveUrlOverHttp);
  } finally {
    await Promise.all(contexts.map((context) => context.dispose()));
  }
}

/** One line per URL: sitemap URL, landed URL and outcome, with an optional label. */
function formatLandedList(results: Array<LandedUrl & { country?: SitemapCountry }>): string {
  return results
    .map((result) => {
      const label = result.country ? `[${result.country.toUpperCase()}] ` : '';
      const outcome = result.error ?? `HTTP ${result.status}`;
      return `${label}${result.sitemapUrl} -> ${result.finalUrl} | ${outcome}`;
    })
    .join('\n');
}

/** Attaches a list of URLs to the report when it is not empty. */
async function attachList(name: string, body: string): Promise<void> {
  if (body) {
    await test.info().attach(name, { body, contentType: 'text/plain' });
  }
}

// Location-agnostic: one sitemap covers both countries.
test.describe('Mattamy Homes - Sitemap XML', () => {
  test.describe('Country URL format', () => {
    test.beforeEach(async () => {
      test.skip(
        isMobileBrowserProject(),
        'Sitemap URL format does not depend on the viewport; runs on desktop only',
      );
      test.skip(
        getEnvConfig().envName === 'PROD',
        'PROD does not serve the HTML sitemap view (?view=html) that lists US/CA versions per row',
      );

      await annotate({
        location: 'ALL',
        feature: 'Sitemap XML',
        owner: 'QA Automation',
        severity: Severity.NORMAL,
        tags: ['regression'],
      });
    });

    test('@regression | ALL | Sitemap URLs should carry /us/ or /ca/ only where that version exists', async ({
      browser,
      request,
    }) => {
      test.setTimeout(60 * 60 * 1000);

      const sitemapUrl = getSitemapUrl();

      const rows = await step(`Read the HTML sitemap ${sitemapUrl}`, async () => {
        const sitemapRows = await fetchHtmlSitemapRows(request, sitemapUrl);
        await reportValue('Sitemap rows:', sitemapRows.length);
        return sitemapRows;
      });

      const countryVersions: CountryVersion[] = rows.flatMap((row) => [
        ...(row.usUrl ? [{ country: 'us' as const, url: row.usUrl }] : []),
        ...(row.caUrl ? [{ country: 'ca' as const, url: row.caUrl }] : []),
      ]);
      const singleUrls = rows.filter((row) => !row.usUrl && !row.caUrl).map((row) => row.pageUrl);

      await reportValue('US/CA version links (opened in the browser):', countryVersions.length);
      await reportValue('Rows without a US or CA version (followed over HTTP):', singleUrls.length);

      const countryResults: CountryResult[] = await step(
        `Open ${countryVersions.length} US/CA version links in the browser`,
        async () => {
          const sessionSlots = Array.from({ length: BROWSER_SESSIONS }, (_, slot) => slot);
          const landed = await runAcrossWorkers(sessionSlots, countryVersions, (_slot, version) =>
            openAsNewVisitor(browser, version.url),
          );
          return landed.map((result, index) => ({
            ...result,
            country: countryVersions[index].country,
          }));
        },
      );

      const singleResults = await step(
        `Follow ${singleUrls.length} rows without a US or CA version over HTTP`,
        () => resolveAllOverHttp(singleUrls),
      );

      const countryListedWrong = countryVersions.filter(
        (version) => getCountryRoot(version.url) !== version.country,
      );
      const countryLandedWrong = countryResults.filter(
        (result) => !result.error && getCountryRoot(result.finalUrl) !== result.country,
      );
      const countryNotOk = countryResults.filter(
        (result) => !result.error && result.status !== 200,
      );
      const singleListedWithCountry = singleUrls.filter((url) => getCountryRoot(url));
      const singleLandedWithCountry = singleResults.filter(
        (result) => !result.error && getCountryRoot(result.finalUrl),
      );
      const notOpened = [...countryResults, ...singleResults].filter((result) => result.error);

      await step('Summarise results', async () => {
        await reportValue('US/CA links listed without their country:', countryListedWrong.length);
        await reportValue('US/CA links landing outside their country:', countryLandedWrong.length);
        await reportValue('US/CA links not returning HTTP 200:', countryNotOk.length);
        await reportValue(
          'Single-version rows listed with /us/ or /ca/:',
          singleListedWithCountry.length,
        );
        await reportValue(
          'Single-version rows landing under /us/ or /ca/:',
          singleLandedWithCountry.length,
        );
        await reportValue('URLs that could not be opened:', notOpened.length);
      });

      await attachList('sitemap-country-versions-opened.txt', formatLandedList(countryResults));
      await attachList(
        'sitemap-country-versions-failing.txt',
        formatLandedList(countryLandedWrong),
      );
      await attachList('sitemap-country-versions-not-200.txt', formatLandedList(countryNotOk));
      await attachList(
        'sitemap-single-version-failing.txt',
        formatLandedList(singleLandedWithCountry),
      );
      await attachList('sitemap-urls-not-opened.txt', formatLandedList(notOpened));

      expect
        .soft(
          countryListedWrong.map((version) => `[${version.country.toUpperCase()}] ${version.url}`),
          'US links must contain /us/ and CA links /ca/ in the sitemap',
        )
        .toEqual([]);
      expect
        .soft(
          countryLandedWrong.map((result) => result.sitemapUrl),
          `US/CA links must open under their own country (sitemap URL -> landed URL):\n${formatLandedList(countryLandedWrong)}`,
        )
        .toEqual([]);
      expect
        .soft(
          countryNotOk.map((result) => result.sitemapUrl),
          `US/CA links must return HTTP 200 (sitemap URL -> landed URL | status):\n${formatLandedList(countryNotOk)}`,
        )
        .toEqual([]);
      expect
        .soft(
          singleListedWithCountry,
          'Rows without a US or CA version must not contain /us/ or /ca/ in the sitemap',
        )
        .toEqual([]);
      expect
        .soft(
          singleLandedWithCountry.map((result) => result.sitemapUrl),
          `Rows without a US or CA version must not land under /us/ or /ca/ (sitemap URL -> landed URL):\n${formatLandedList(singleLandedWithCountry)}`,
        )
        .toEqual([]);
      expect(
        notOpened.map((result) => result.sitemapUrl),
        `Sitemap URLs that could not be opened:\n${formatLandedList(notOpened)}`,
      ).toEqual([]);
    });
  });
});
