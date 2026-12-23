import { expect, Locator, Page, test } from '@playwright/test';
import { getEnvConfig } from '../config/environments/envConfig';
import {
  clickSubmit,
  expectInvalidEmailErrorInForm,
  expectRequiredErrorsInForm,
  expectSideModalFormFields,
  fillInvalidSideModalForm,
  fillValidSideModalForm,
  getSubmitButton,
} from '../utils/leadform/leadFormHelper';
import { BasePage } from './BasePage';

/* Active Adult 55+ landing page: hero video, community carousels, community map and its own lead
   form. USA-only, so the page object pins itself to USA. */

const FORM_NAME = 'Active Adult page form';

export class ActiveAdultPage extends BasePage {
  readonly main: Locator;
  readonly heading: Locator;
  readonly playVideoButton: Locator;
  readonly communitySlides: Locator;
  readonly mapRegion: Locator;
  readonly mapMarkers: Locator;
  readonly leadForm: Locator;
  readonly successDialogModal: Locator;

  /** Sets up the page object with the locators it needs. */
  constructor(page: Page) {
    super(page, 'USA');

    this.main = page.locator('main').first();
    this.heading = this.main.getByRole('heading', { level: 1 });
    this.playVideoButton = this.main.getByRole('button', { name: /^Play the video$/i });
    // Each carousel slide is a live "log" region holding one community and its Learn More link.
    this.communitySlides = this.main
      .getByRole('log', { includeHidden: true })
      .filter({ has: page.getByRole('link', { name: /^Learn More$/i, includeHidden: true }) });
    this.mapRegion = this.main.getByRole('region', { name: /^Map$/i });
    this.mapMarkers = this.main.getByRole('button', { name: /View details$/i });
    this.leadForm = this.main
      .locator('form')
      .filter({ has: page.getByRole('combobox', { name: /Community of Interest/i }) });
    this.successDialogModal = page.locator('.ReactModal__Content');
  }

  /** The configured Active Adult route for this environment. */
  private get activeAdultPath(): string {
    const { activeAdultURL } = this.location;

    this.assertTruthy(activeAdultURL, `No activeAdultURL configured for ${this.location.country}`);

    return activeAdultURL;
  }

  // Navigation

  /** Opens the country home page, then the Active Adult landing page. */
  async navigateToActiveAdult(): Promise<void> {
    await this.step('Navigate to the Active Adult 55+ page', async () => {
      const { baseURL, envName } = getEnvConfig();
      const targetUrl = `${baseURL}${this.location.homeURL}${this.activeAdultPath}`;

      await this.navigate();
      await this.reportValue('Navigating to Active Adult', `ENV=${envName} | URL=${targetUrl}`);
      await this.gotoAndVerifyResponse(targetUrl);
      await this.waitForPageReady();
      await this.ensurePageRendered();
      await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
    });
  }

  // Content

  /** Checks the hero heading and its video control are shown. */
  async validateHero(): Promise<void> {
    await this.step('Validate Active Adult hero', async () => {
      await this.assertVisible(this.heading, 'Active Adult page should show an H1', 20_000);
      await this.assertVisible(this.playVideoButton, 'Active Adult hero should offer its video');
      await this.reportValue('Active Adult heading', (await this.heading.innerText()).trim());
    });
  }

  /** Checks every community slide names its community and links to it on this site; nothing is clicked. */
  async validateCommunityLinks(): Promise<void> {
    await this.step('Validate Active Adult community links', async () => {
      const initialErrorCount = test.info().errors.length;
      const siteHost = new URL(this.page.url()).host;

      await expect
        .poll(() => this.communitySlides.count(), {
          message: 'Active Adult page should feature at least one community',
          timeout: 15_000,
        })
        .toBeGreaterThan(0);

      const slides = await this.communitySlides.evaluateAll((regions) =>
        regions.map((region) => ({
          name: (region.querySelector('h2, h3')?.textContent ?? '').trim(),
          href: region.querySelector('a[href]')?.getAttribute('href') ?? '',
        })),
      );

      for (const slide of slides) {
        const target = new URL(slide.href, this.page.url());

        await this.reportValue(`Community: ${slide.name || '(unnamed)'}`, target.href);
        expect.soft(slide.name, 'Each featured community should be named').not.toBe('');
        // Linking to another host (e.g. PROD from STAGE) sends the visitor off this environment.
        expect
          .soft(target.host, `"${slide.name}" Learn More should stay on ${siteHost}`)
          .toBe(siteHost);
      }

      expect(
        test.info().errors.slice(initialErrorCount),
        'Active Adult community link audit should have no assertion failures',
      ).toHaveLength(0);
    });
  }

  /** Checks the community map renders with at least one community marker. */
  async validateCommunityMap(): Promise<void> {
    await this.step('Validate Active Adult community map', async () => {
      const mapHeading = this.main.getByRole('heading', { name: /^Find your community$/i });

      await this.scrollTo(mapHeading);
      await this.assertVisible(
        this.mapRegion,
        'Active Adult page should render the community map',
        20_000,
      );
      await expect
        .poll(() => this.mapMarkers.count(), {
          message: 'Community map should place at least one community marker',
          timeout: 20_000,
        })
        .toBeGreaterThan(0);

      const markers = await this.mapMarkers.evaluateAll((buttons) =>
        buttons.map((button) => button.getAttribute('aria-label') ?? button.textContent ?? ''),
      );

      await this.reportValue(`Map markers (${markers.length})`, markers.join(' | '));
    });
  }

  // Lead form

  /** Checks the lead form renders its core and declared fields, then its required errors. */
  async validateLeadFormFields(): Promise<void> {
    await this.step('Validate Active Adult lead form fields', async () => {
      const form = await this.getLeadForm();

      await expectSideModalFormFields(form, {
        formName: FORM_NAME,
        location: this.locationKey,
        expectCommunity: true,
      });
    });
  }

  /** Submits the empty form and checks each required field reports its error. */
  async validateRequiredErrors(): Promise<void> {
    await this.step('Validate Active Adult lead form required errors', async () => {
      const form = await this.getLeadForm();

      await clickSubmit(this.page, form, 10_000, { settle: (ms) => this.settle(ms) });
      await expectRequiredErrorsInForm(form);
    });
  }

  /** Checks the lead form rejects an invalid email address. */
  async validateInvalidEmail(): Promise<void> {
    await this.step('Validate Active Adult lead form invalid email', async () => {
      const form = await this.getLeadForm();

      await fillInvalidSideModalForm(form, 'activeAdult', { selectCommunity: true });
      await clickSubmit(this.page, form, 10_000, { settle: (ms) => this.settle(ms) });
      await expectInvalidEmailErrorInForm(form);
    });
  }

  /** Fills the lead form with valid data and checks it submits. */
  async submitLeadForm(): Promise<void> {
    await this.step('Submit Active Adult lead form', async () => {
      const form = await this.getLeadForm();

      await fillValidSideModalForm(form, 'activeAdult', { selectCommunity: true });
      await this.submitLeadFormAndCaptureApi({
        form,
        formName: FORM_NAME,
        submitButton: getSubmitButton(form),
        successModal: this.successDialogModal,
        successMessage: this.page.getByText(/Thank you for your interest in Mattamy Homes/i).last(),
      });
    });
  }

  /** Scrolls to the lead form and returns it once it is on screen. */
  private async getLeadForm(): Promise<Locator> {
    await this.scrollTo(this.leadForm);
    await this.assertVisible(this.leadForm, 'Active Adult page should show its lead form', 20_000);

    return this.leadForm;
  }
}
