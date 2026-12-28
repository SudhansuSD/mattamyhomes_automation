import { expect, Locator, Page } from '@playwright/test';

/** What a page object passes in so MediaGallery can report and wait while it works. */
export type MediaGalleryDeps = {
  report: (message: string, value?: unknown) => Promise<void>;
  waitForPageReady: () => Promise<void>;
};

/** The media each content type must put on its active slide. */
const CONTENT_TYPE_MEDIA: ReadonlyArray<{ type: RegExp; selector: string; label: string }> = [
  { type: /Videos/i, selector: 'iframe, video', label: 'a video player' },
  { type: /360 Tours/i, selector: 'iframe', label: 'a 360 tour frame' },
  { type: /Photos/i, selector: 'img', label: 'a photo' },
];

/** Upper bound on gallery tabs exercised per page, so a long plan list cannot stretch the test. */
const MAX_GALLERY_TABS = 6;

/**
 * The tabbed media carousels on community and QMI pages: the Videos / 360 Tours / Photos
 * selector, and the Community Gallery / per-plan selector. Both are ARIA radio groups over a
 * slick carousel, whose visible slide is the one marked aria-hidden="false".
 */
export class MediaGallery {
  private readonly page: Page;
  private readonly deps: MediaGalleryDeps;

  /** Sets up the gallery helper for one page. */
  constructor(page: Page, deps: MediaGalleryDeps) {
    this.page = page;
    this.deps = deps;
  }

  /** The Videos / 360 Tours / Photos selectors; QMI pages label them "Select <type> filter". */
  get contentTypeTabs(): Locator {
    return this.page.getByRole('radio', {
      name: /^(?:Select\s+)?(?:Videos|360 Tours|Photos)(?:\s+filter)?$/i,
    });
  }

  /** The Community Gallery / per-plan selectors above the community photo carousel. */
  get galleryTabs(): Locator {
    return this.page.getByRole('radiogroup', { name: 'Gallery', exact: true }).getByRole('radio');
  }

  /** Selects each media type in turn and checks the carousel then shows that kind of media. */
  async verifyContentTypeTabs(): Promise<void> {
    const tabs = this.contentTypeTabs;
    const count = await tabs.count();

    for (let index = 0; index < count; index++) {
      const tab = tabs.nth(index);
      const name = (await tab.getAttribute('aria-label')) || (await tab.innerText());
      const expected = CONTENT_TYPE_MEDIA.find((entry) => entry.type.test(name));

      expect(expected, `Media tab "${name}" should be a known content type`).toBeTruthy();

      await this.selectTab(tab, name);

      const media = this.activeSlide(tab).locator(expected!.selector).first();

      // Attached rather than visible: video and tour frames can sit behind a poster image.
      await expect(media, `"${name}" should show ${expected!.label} on its slide`).toBeAttached({
        timeout: 15_000,
      });
      await expect(media, `"${name}" media should load from a real URL`).toHaveAttribute(
        'src',
        /^https?:\/\//i,
      );

      await this.deps.report(`Media tab "${name}" shows`, await media.getAttribute('src'));
    }
  }

  /** Selects each gallery tab, checks it shows a photo, and steps the carousel forward. */
  async verifyGalleryTabs(): Promise<void> {
    const tabs = this.galleryTabs;
    const count = Math.min(await tabs.count(), MAX_GALLERY_TABS);

    for (let index = 0; index < count; index++) {
      const tab = tabs.nth(index);
      const name = (await tab.innerText()).trim();

      await this.selectTab(tab, name);
      await expect(
        this.activeSlide(tab).locator('img').first(),
        `Gallery tab "${name}" should show a photo`,
      ).toBeVisible({ timeout: 15_000 });
    }

    await this.verifyNextSlide(tabs.first());
    await this.deps.report(`Gallery tabs validated`, count);
  }

  /** Clicks a radio tab and waits for it to report itself selected. */
  private async selectTab(tab: Locator, name: string): Promise<void> {
    await tab.scrollIntoViewIfNeeded();
    await tab.click();
    await expect(tab, `"${name}" should become the selected tab`).toHaveAttribute(
      'aria-checked',
      'true',
      { timeout: 10_000 },
    );
    await this.deps.waitForPageReady();
  }

  /** The visible slide of the carousel this tab controls. */
  private activeSlide(tab: Locator): Locator {
    // The nearest ancestor holding slides is the carousel the tab drives; slick marks the slide on
    // screen aria-hidden="false" and its clones "true", so exactly one slide matches.
    return tab
      .locator('xpath=ancestor::*[.//*[@data-index]][1]')
      .locator('[data-index][aria-hidden="false"]')
      .first();
  }

  /** Clicks the carousel's Next arrow and checks a different slide comes into view. */
  private async verifyNextSlide(tab: Locator): Promise<void> {
    await this.selectTab(tab, (await tab.innerText()).trim());

    const carousel = tab.locator('xpath=ancestor::*[.//*[@data-index]][1]');
    const nextArrow = carousel.getByRole('button', { name: /^Next slide/i });
    const slideIndex = () => this.activeSlide(tab).getAttribute('data-index');
    const before = await slideIndex();

    await expect(nextArrow, 'Gallery should offer a Next slide arrow').toBeVisible();
    await nextArrow.click();

    await expect
      .poll(slideIndex, {
        message: 'Next slide arrow should bring a different slide into view',
        timeout: 10_000,
      })
      .not.toBe(before);
  }
}
