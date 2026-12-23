/**
 * ENV=STAGE npx playwright test tests/activeAdultPage.spec.ts --project=Chrome
 * Active Adult 55+ landing page. USA-only, so it always runs against USA data.
 */

import { test } from '@playwright/test';
import {
  getLeadSubmissionSkipReason,
  isLeadSubmissionBlocked,
} from '../config/environments/leadSubmissionPolicy';
import { getLocationConfig } from '../config/locations/locationConfig';
import { ActiveAdultPage } from '../pages/ActiveAdultPage';
import { annotate, Severity } from '../utils/reporting/allureMeta';

const location = getLocationConfig('USA');

test.describe(`Active Adult 55+ - ${location.country}`, () => {
  test.skip(!location.activeAdultURL, `No Active Adult page configured for ${location.country}`);

  let activeAdultPage: ActiveAdultPage;

  test.beforeEach(async ({ page }) => {
    activeAdultPage = new ActiveAdultPage(page);

    await annotate({
      location: location.country,
      feature: 'Active Adult 55+',
      owner: 'QA Automation',
      severity: Severity.NORMAL,
      tags: ['regression'],
    });

    await test.step('Open the Active Adult page', async () => {
      await activeAdultPage.navigateToActiveAdult();
    });
  });

  test.describe('Content', () => {
    test(`@smoke @regression | ${location.country} | Active Adult page should load with its hero and video`, async () => {
      await activeAdultPage.validateHero();
    });

    test(`@regression | ${location.country} | Active Adult communities should link to pages on this site`, async () => {
      await activeAdultPage.validateCommunityLinks();
    });

    test(`@regression | ${location.country} | Active Adult community map should show community markers`, async () => {
      await activeAdultPage.validateCommunityMap();
    });

    test(`@regression | ${location.country} | Active Adult image and video URLs return 200`, async () => {
      await activeAdultPage.validateImageAndVideoUrlsReturn200('Active Adult page');
    });
  });

  test.describe('Lead Form', () => {
    test(`@smoke @regression | ${location.country} | Validate Active Adult lead form fields`, async () => {
      await activeAdultPage.validateLeadFormFields();
    });

    test(`@regression | ${location.country} | Validate Active Adult lead form required field errors`, async () => {
      await activeAdultPage.validateRequiredErrors();
    });

    test(`@regression | ${location.country} | Validate Active Adult lead form invalid email error`, async () => {
      await activeAdultPage.validateInvalidEmail();
    });

    test.describe('Lead form submission', () => {
      test.skip(isLeadSubmissionBlocked(), getLeadSubmissionSkipReason() ?? '');

      test(`@regression @lead-submit @STAGE | ${location.country} | Validate Active Adult lead form successful submission`, async () => {
        await activeAdultPage.submitLeadForm();
      });
    });
  });
});
