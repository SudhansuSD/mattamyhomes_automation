import { expect, Locator, Page } from '@playwright/test';

/** What a page object passes in so CommunityEmbeds can report what it checked. */
export type CommunityEmbedsDeps = {
  report: (message: string, value?: unknown) => Promise<void>;
};

/**
 * The third-party frames community and QMI pages embed: the interactive community site map
 * ("Explore the community") and the energy-efficiency explorer ("Building Better").
 */
export class CommunityEmbeds {
  private readonly page: Page;
  private readonly deps: CommunityEmbedsDeps;

  /** Sets up the embed helper for one page. */
  constructor(page: Page, deps: CommunityEmbedsDeps) {
    this.page = page;
    this.deps = deps;
  }

  /** The interactive community site map frame. */
  get sitemapFrame(): Locator {
    return this.page.locator('iframe[title="Explore the community" i]');
  }

  /** The energy-efficiency explorer frame. */
  get energyFrame(): Locator {
    return this.page.locator('iframe[src*="energy-efficiency" i]');
  }

  /** Checks the site map frame is on screen and its viewer rendered. */
  async verifySitemap(): Promise<void> {
    await this.verifyFrame(this.sitemapFrame, 'Interactive community site map');
  }

  /** Checks the energy-efficiency frame is on screen and its viewer rendered. */
  async verifyEnergyExplorer(): Promise<void> {
    await this.verifyFrame(this.energyFrame, 'Energy-efficiency explorer');
  }

  /** Checks a frame is visible, loads over HTTPS, and its document rendered content. */
  private async verifyFrame(frame: Locator, label: string): Promise<void> {
    await frame.scrollIntoViewIfNeeded();
    await expect(frame, `${label} should be visible`).toBeVisible({ timeout: 15_000 });
    await expect(frame, `${label} should load over HTTPS`).toHaveAttribute('src', /^https:\/\//i);

    // A frame can be on screen with a blank document when the embed fails, so check inside it.
    await expect(
      frame.contentFrame().locator('body'),
      `${label} should render content inside its frame`,
    ).not.toBeEmpty({ timeout: 30_000 });

    await this.deps.report(`${label} source`, await frame.getAttribute('src'));
  }
}
