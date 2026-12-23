import { expect, Locator, Page, test } from '@playwright/test';
import type { LocationKey } from '../config/locations/locationConfig';
import { BasePage } from './BasePage';

/* A market's own design studio page, reached from the Design Studio market panel. USA and Canada
   use different templates; these are the sections every market of a country shares. Sections only
   some markets have (FAQs, "How our design process works", the CAN visualizer) are reported, not
   required. */

type DesignStudioTemplate = {
  /** The intro heading that opens the page body. */
  intro: RegExp;
  /** Steps of the design-process carousel; slides after the first are hidden until shown. */
  processSteps: readonly RegExp[];
  /** Heading of the brand-partner list. */
  brands: RegExp;
};

const TEMPLATE_BY_COUNTRY: Record<LocationKey, DesignStudioTemplate> = {
  USA: {
    intro: /^Your design experience starts here$/i,
    processSteps: [
      /^Congratulations!$/i,
      /^Personalize$/i,
      /^Your Design Studio appointment$/i,
      /^Final selections$/i,
      /^Construction begins$/i,
    ],
    brands: /^Brands we partner with$/i,
  },
  CAN: {
    intro: /^Welcome to the .+ Design Studios?$/i,
    processSteps: [
      /^Prepare for your design appointment$/i,
      /^Scheduling your design appointment$/i,
      /confirmation period$/i,
      /^Your payment options$/i,
    ],
    brands: /^Our Top-Quality Brand Options$/i,
  },
};

/** Sections that some markets carry and others do not; reported when present. */
const OPTIONAL_SECTIONS: readonly RegExp[] = [
  /^How our design process works$/i,
  /^Frequently Asked Questions$|^FAQs$/i,
  /^Design Studio options$/i,
  /^Get Inspired$/i,
  /^Start Designing$/i,
];

export class MarketDesignStudioPage extends BasePage {
  readonly main: Locator;
  readonly heading: Locator;

  /** Sets up the page object with the locators it needs. */
  constructor(page: Page) {
    super(page);

    this.main = page.locator('main').first();
    this.heading = this.main.getByRole('heading', { level: 1 });
  }

  /** The template sections expected for this run's country. */
  private get template(): DesignStudioTemplate {
    return TEMPLATE_BY_COUNTRY[this.locationKey];
  }

  /** Checks the tab title and H1 identify a design studio page. */
  async validateLanding(marketLabel: string): Promise<void> {
    await this.step(`Validate ${marketLabel} design studio landing`, async () => {
      await this.assertPageTitle(
        /Design Studio|Personalize Your New Home/i,
        `${marketLabel} design studio should carry a design studio title`,
      );
      await this.assertVisible(
        this.heading,
        `${marketLabel} design studio should show an H1`,
        20_000,
      );
      await expect(this.heading, `${marketLabel} H1 should name the Design Studio`).toContainText(
        /Design Studio/i,
      );
      await this.reportValue('Design studio heading', (await this.heading.innerText()).trim());
    });
  }

  /** Checks the country template's intro, process steps and brand sections are all there. */
  async validateTemplateSections(marketLabel: string): Promise<void> {
    await this.step(`Validate ${marketLabel} design studio sections`, async () => {
      const initialErrorCount = test.info().errors.length;
      const softExpect = expect.configure({ soft: true });

      await softExpect(
        this.main.getByRole('heading', { name: this.template.intro }),
        `${marketLabel} should open with the intro section`,
      ).toBeVisible({ timeout: 15_000 });

      for (const stepHeading of this.template.processSteps) {
        // Carousel slides after the first are hidden, so attached is the right bar.
        await softExpect(
          this.main.getByRole('heading', { name: stepHeading, includeHidden: true }).first(),
          `${marketLabel} design process should include the step ${stepHeading}`,
        ).toBeAttached({ timeout: 10_000 });
      }

      const optionalFound: string[] = [];

      for (const section of OPTIONAL_SECTIONS) {
        if (await this.main.getByRole('heading', { name: section }).count()) {
          optionalFound.push(section.source);
        }
      }

      await this.reportValue('Optional sections present', optionalFound.join(' | ') || '(none)');

      expect(
        test.info().errors.slice(initialErrorCount),
        `${marketLabel} design studio section audit should have no assertion failures`,
      ).toHaveLength(0);
    });
  }

  /** Checks the brand-partner list names at least one brand with a description. */
  async validateBrandPartners(marketLabel: string): Promise<void> {
    await this.step(`Validate ${marketLabel} brand partners`, async () => {
      await this.assertVisible(
        this.main.getByRole('heading', { name: this.template.brands }),
        `${marketLabel} should show its brand partner section`,
        15_000,
      );

      const brands = this.main
        .getByRole('article')
        .filter({ has: this.page.getByRole('heading', { level: 3 }) });

      await expect
        .poll(() => brands.count(), {
          message: `${marketLabel} should list at least one brand partner`,
          timeout: 15_000,
        })
        .toBeGreaterThan(0);

      const names = await brands.getByRole('heading', { level: 3 }).allInnerTexts();

      await this.reportValue(`Brand partners (${names.length})`, names.join(' | '));
    });
  }

  /** Checks the "Get in touch" block offers an email and a phone link for the studio. */
  async validateContactDetails(marketLabel: string): Promise<void> {
    await this.step(`Validate ${marketLabel} design studio contact`, async () => {
      await this.assertVisible(
        this.main.getByRole('heading', { name: /^Get in touch/i }),
        `${marketLabel} should show a "Get in touch" heading`,
        15_000,
      );

      const email = this.main.locator('a[href^="mailto:"]').first();
      const phone = this.main.locator('a[href^="tel:"]').first();

      await this.assertAttribute(
        email,
        'href',
        /^mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}$/i,
        `${marketLabel} should link a studio email address`,
      );
      await this.assertAttribute(
        phone,
        'href',
        /^tel:[\d\s().+-]{7,}$/,
        `${marketLabel} should link a studio phone number`,
      );
      await this.reportValue(
        'Studio contact',
        `${await email.getAttribute('href')} | ${await phone.getAttribute('href')}`,
      );
    });
  }

  /** Checks every embedded tour or visualizer has a secure source; nothing is opened. */
  async validateEmbeds(marketLabel: string): Promise<void> {
    await this.step(`Validate ${marketLabel} embeds`, async () => {
      const sources = await this.main
        .locator('iframe')
        .evaluateAll((frames) => frames.map((frame) => frame.getAttribute('src') ?? ''));

      await this.reportValue(`Embeds (${sources.length})`, sources.join(' | ') || '(none)');

      for (const source of sources) {
        expect(source, `${marketLabel} embed should load over https`).toMatch(/^https:\/\/\S+/i);
      }
    });
  }
}
