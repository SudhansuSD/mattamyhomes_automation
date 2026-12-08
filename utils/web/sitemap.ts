import { APIRequestContext, expect } from '@playwright/test';
import { getEnvConfig } from '../../config/environments/envConfig';

// STAGE serves a human-readable HTML view of the sitemap; PROD ignores ?view=html and returns XML.
const SITEMAP_URLS = {
  STAGE: 'https://stagemh-sc.exsquared.com/sitemap.xml?view=html',
  PROD: 'https://mattamyhomes.com/sitemap.xml',
} as const;

/** Matches a path under a country root (/us, /us/..., /ca, /ca/...) and captures the country. */
const COUNTRY_ROOT_PATTERN = /^\/(us|ca)(\/|$)/;

const RESOLVE_ATTEMPTS = 2;

export type SitemapCountry = 'us' | 'ca';

/** One row of the HTML sitemap: a page and the country versions it links to. */
export type SitemapRow = {
  pageUrl: string;
  defaultUrl?: string;
  usUrl?: string;
  caUrl?: string;
};

/** Where a sitemap URL ended up once opened, or why it could not be opened. */
export type LandedUrl = {
  sitemapUrl: string;
  finalUrl: string;
  status: number;
  error?: string;
};

/** Sitemap URL for the active environment. */
export function getSitemapUrl(): string {
  return getEnvConfig().envName === 'PROD' ? SITEMAP_URLS.PROD : SITEMAP_URLS.STAGE;
}

/** Trims whitespace and trailing slashes from a URL. */
export function normalizeUrl(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

/** Strips trailing slashes from a path, keeping the root as "/". */
export function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

/** Returns the trimmed text of every <loc> entry in a sitemap document. */
function extractLocValues(xml: string): string[] {
  return Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/gis))
    .map((match) => match[1]?.trim())
    .filter((value): value is string => Boolean(value));
}

/** Removes duplicate URLs after normalising them. */
function dedupeUrls(urls: string[]): string[] {
  return Array.from(new Set(urls.map(normalizeUrl)));
}

/** True when a content-type header names an XML payload. */
function isXmlResponse(contentType: string | null): boolean {
  return contentType?.toLowerCase().includes('xml') ?? false;
}

/** True when a content-type header names an HTML payload. */
function isHtmlResponse(contentType: string | null): boolean {
  return contentType?.toLowerCase().includes('text/html') ?? false;
}

/** Returns every link in the HTML sitemap table: each page and its Default/US/CA versions. */
function extractHtmlSitemapLinks(html: string, sitemapUrl: string): string[] {
  const tableBody = html.match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] ?? '';

  return Array.from(tableBody.matchAll(/href="([^"]+)"/gi)).map(
    (match) => new URL(match[1].replace(/&amp;/g, '&'), sitemapUrl).href,
  );
}

/** Reads the "URLs in sitemap.xml" total from the HTML sitemap header, when shown. */
function readHtmlSitemapUrlTotal(html: string): number | undefined {
  const total = html.match(/<b>([\d,]+)<\/b>\s*<span>URLs in sitemap\.xml/i)?.[1];
  return total ? Number(total.replace(/,/g, '')) : undefined;
}

/** Collects every page URL from an HTML sitemap and checks it against the page's own total. */
function collectHtmlSitemapUrls(html: string, sitemapUrl: string): string[] {
  const urls = dedupeUrls(extractHtmlSitemapLinks(html, sitemapUrl));
  const expectedTotal = readHtmlSitemapUrlTotal(html);

  expect(
    expectedTotal,
    `HTML sitemap ${sitemapUrl} should show its "URLs in sitemap.xml" total`,
  ).toBeDefined();
  expect(
    urls.length,
    `HTML sitemap ${sitemapUrl} should link as many unique URLs as its header total`,
  ).toBe(expectedTotal);

  return urls;
}

/** Collects every page URL from a sitemap (HTML view or XML), following nested sitemap indexes. */
export async function collectPageUrlsFromSitemap(
  request: APIRequestContext,
  sitemapUrl: string,
  visited = new Set<string>(),
): Promise<string[]> {
  const normalizedSitemapUrl = normalizeUrl(sitemapUrl);

  if (visited.has(normalizedSitemapUrl)) {
    return [];
  }

  visited.add(normalizedSitemapUrl);

  const response = await request.get(sitemapUrl);
  expect(response.ok(), `Failed to load sitemap: ${sitemapUrl}`).toBeTruthy();

  const contentType = response.headers()['content-type'] ?? null;
  const body = await response.text();

  if (isHtmlResponse(contentType)) {
    return collectHtmlSitemapUrls(body, sitemapUrl);
  }

  expect(
    isXmlResponse(contentType),
    `Expected an HTML or XML sitemap from ${sitemapUrl}, received: ${contentType ?? 'unknown'}`,
  ).toBeTruthy();

  const locs = extractLocValues(body);
  const childSitemapUrls = locs.filter((url) => url.toLowerCase().endsWith('.xml'));

  if (childSitemapUrls.length === 0) {
    return dedupeUrls(locs);
  }

  const nestedUrls = await Promise.all(
    childSitemapUrls.map((childSitemapUrl) =>
      collectPageUrlsFromSitemap(request, childSitemapUrl, visited),
    ),
  );

  return dedupeUrls(nestedUrls.flat());
}

/** Returns the href of the first link in an HTML fragment whose class list contains the given class. */
function findLinkByClass(rowHtml: string, className: string): string | undefined {
  const pattern = new RegExp(`<a[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*href="([^"]+)"`, 'i');
  return rowHtml.match(pattern)?.[1]?.replace(/&amp;/g, '&');
}

/** Splits the HTML sitemap table into rows of page URL plus Default/US/CA versions. */
function parseHtmlSitemapRows(html: string, sitemapUrl: string): SitemapRow[] {
  const tableBody = html.match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] ?? '';
  const toAbsolute = (href?: string) => (href ? new URL(href, sitemapUrl).href : undefined);

  return Array.from(tableBody.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)).map((match) => {
    const rowHtml = match[1];
    const pageHref = rowHtml.match(/<td class="url">\s*<a[^>]*href="([^"]+)"/i)?.[1];

    return {
      pageUrl: toAbsolute(pageHref?.replace(/&amp;/g, '&')) ?? '',
      defaultUrl: toAbsolute(findLinkByClass(rowHtml, 't-default')),
      usUrl: toAbsolute(findLinkByClass(rowHtml, 't-us')),
      caUrl: toAbsolute(findLinkByClass(rowHtml, 't-ca')),
    };
  });
}

/** Loads the HTML sitemap view and returns its rows, checked against the page's own URL total. */
export async function fetchHtmlSitemapRows(
  request: APIRequestContext,
  sitemapUrl: string,
): Promise<SitemapRow[]> {
  const response = await request.get(sitemapUrl);
  expect(response.ok(), `Failed to load sitemap: ${sitemapUrl}`).toBeTruthy();

  const contentType = response.headers()['content-type'] ?? null;
  expect(
    isHtmlResponse(contentType),
    `Expected the HTML sitemap view from ${sitemapUrl}, received: ${contentType ?? 'unknown'}`,
  ).toBeTruthy();

  const html = await response.text();
  collectHtmlSitemapUrls(html, sitemapUrl);

  const rows = parseHtmlSitemapRows(html, sitemapUrl);
  expect(rows.length, `No rows found in HTML sitemap ${sitemapUrl}`).toBeGreaterThan(0);
  expect(
    rows.filter((row) => !row.pageUrl),
    'Every HTML sitemap row should link its page',
  ).toEqual([]);

  return rows;
}

/** Follows a URL's server redirects over HTTP and returns where it ended up. */
export async function resolveUrlOverHttp(
  request: APIRequestContext,
  sitemapUrl: string,
): Promise<LandedUrl> {
  let lastError = '';

  // A dropped connection is retried once, then the URL is returned with the error.
  for (let attempt = 1; attempt <= RESOLVE_ATTEMPTS; attempt++) {
    try {
      const response = await request.get(sitemapUrl, {
        failOnStatusCode: false,
        maxRedirects: 10,
        timeout: 60_000,
      });

      return { sitemapUrl, finalUrl: response.url(), status: response.status() };
    } catch (error) {
      lastError = error instanceof Error ? error.message.split('\n')[0] : String(error);
    }
  }

  return { sitemapUrl, finalUrl: sitemapUrl, status: 0, error: lastError };
}

/** The country root a URL's path sits under (/us or /ca), or undefined when it has none. */
export function getCountryRoot(url: string): SitemapCountry | undefined {
  const match = normalizePath(new URL(url).pathname).match(COUNTRY_ROOT_PATTERN);
  return match?.[1] as SitemapCountry | undefined;
}
