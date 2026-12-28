import { expect, Locator, Page } from '@playwright/test';

/** What a page object passes in so FaqAccordion can report and wait while it works. */
export type FaqAccordionDeps = {
  report: (message: string, value?: unknown) => Promise<void>;
  waitForPageReady: () => Promise<void>;
};

/** What the FAQ page reached from a landing page must look like. */
export type FaqExpectation = {
  /** Path the View FAQs link should point at, e.g. /design-studio/faqs. */
  path: string;
  /** What the FAQ page's title H1 must say; when omitted the title only has to be non-empty. */
  heading?: RegExp;
};

/**
 * The "View FAQs" link on a landing page and the accordion FAQ page behind it. Each question is
 * an H2 with a toggle button whose label flips between "Expand for more information" and
 * "Collapse Information"; the answer is the block after the question row.
 */
export class FaqAccordion {
  private readonly page: Page;
  private readonly deps: FaqAccordionDeps;

  /** Sets up the FAQ helper for one page. */
  constructor(page: Page, deps: FaqAccordionDeps) {
    this.page = page;
    this.deps = deps;
  }

  /** The landing page's View FAQs link. */
  get viewFaqsLink(): Locator {
    return this.page.getByRole('link', { name: /View FAQs/i });
  }

  /** The question toggles, matched on aria-expanded so the locator survives the label flip. */
  private get questionToggles(): Locator {
    return this.page.locator('main button[aria-expanded][aria-label*="information" i]');
  }

  /** Follows View FAQs, checks the FAQ page heading, and opens and closes the first answer. */
  async verifyFaqPage(expectation: FaqExpectation): Promise<void> {
    const link = this.viewFaqsLink.first();
    const pathPattern = new RegExp(`${expectation.path.replace(/\//g, '\\/')}(?:\\?.*)?$`, 'i');

    await expect(link, 'View FAQs should link to the FAQ page').toHaveAttribute(
      'href',
      pathPattern,
    );
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(this.page, 'View FAQs should open the FAQ page').toHaveURL(pathPattern, {
      timeout: 30_000,
    });
    await this.deps.waitForPageReady();

    // Each FAQ category is also an H1; the page title is the first one in document order.
    const title = this.page.getByRole('heading', { level: 1 }).first();
    await expect(
      title,
      expectation.heading
        ? `FAQ page title should match ${expectation.heading}`
        : 'FAQ page title should not be empty',
    ).toHaveText(expectation.heading ?? /\S/, { timeout: 20_000 });
    await this.deps.report('FAQ page title', (await title.innerText()).trim());

    const count = await this.questionToggles.count();
    expect(count, 'FAQ page should list at least one question').toBeGreaterThan(0);
    await this.deps.report('FAQ questions listed', count);

    await this.verifyToggle(this.questionToggles.first());
  }

  /** Expands a question, checks its answer shows, then collapses it again. */
  private async verifyToggle(toggle: Locator): Promise<void> {
    const question = (await toggle.locator('xpath=preceding-sibling::*[1]').innerText()).trim();
    const answer = toggle.locator('xpath=../following-sibling::*[1]');

    await expect(toggle, `"${question}" should start collapsed`).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    await toggle.scrollIntoViewIfNeeded();
    await toggle.click();
    await expect(toggle, `"${question}" should expand when clicked`).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await expect(answer, `"${question}" should reveal its answer`).toBeVisible();
    await expect(answer, `"${question}" answer should not be empty`).toHaveText(/\S{3,}/);

    await toggle.click();
    await expect(toggle, `"${question}" should collapse when clicked again`).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    await this.deps.report('FAQ expanded and collapsed', question);
  }
}
