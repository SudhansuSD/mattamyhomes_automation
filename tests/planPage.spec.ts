/**
 * ENV=STAGE LOCATION=USA npx playwright test tests/planPage.spec.ts
 * Plan detail page tests.
 */

import { test } from '@playwright/test';
import {
  getLeadSubmissionSkipReason,
  isLeadSubmissionBlocked,
} from '../config/environments/leadSubmissionPolicy';
import { getLocationConfig } from '../config/locations/locationConfig';
import { PlanDetailPage } from '../pages/PlanDetailPage';
import { annotate, Severity } from '../utils/reporting/allureMeta';

const location = getLocationConfig();

test.describe(`Plan Detail Page Tests - ${location.country}`, () => {
  let planPage: PlanDetailPage;

  // Common Setup

  test.beforeEach(async ({ page }) => {
    planPage = new PlanDetailPage(page);

    await annotate({
      location: location.country,
      feature: 'Plan Detail Page',
      owner: 'QA Automation',
      severity: Severity.CRITICAL,
      tags: ['smoke', 'regression'],
    });

    await test.step('Search and validate Plan', async () => {
      await planPage.searchAndValidateByValue('plan', location.planName);
    });
  });

  // UI & Functional Validation

  test.describe('UI & Functional Validation', () => {
    test(`@smoke @regression | ${location.country} | Validate Plan Detail page core content`, async () => {
      await test.step('Verify plan URL contains configured plan path', async () => {
        await planPage.verifyPlanUrlContains(location.expectedPlanUrlPart);
      });

      await test.step('Verify hero shows configured plan name', async () => {
        await planPage.verifyHeroSummaryForPlan(location.planName);
      });

      await test.step('Verify plan home specs are present', async () => {
        await planPage.verifyHomeSpecsPresent();
      });

      await test.step('Verify breadcrumb includes plan name', async () => {
        await planPage.verifyBreadcrumbContainsPlan(location.planName);
      });

      await test.step('Verify image gallery', async () => {
        await planPage.verifyGallery();
      });
    });

    test(`@regression | ${location.country} | Validate Plan Detail page media and interactive sections`, async () => {
      await test.step('Verify interactive floorplan section when present', async () => {
        await planPage.verifyInteractiveFloorPlanSection();
      });

      await test.step('Verify exterior styles section when present', async () => {
        await planPage.verifyExteriorStylesSection();
      });

      await test.step('Verify mortgage calculator CTA when present', async () => {
        await planPage.verifyMortgageCalculatorCta();
      });
    });

    test(`@regression | ${location.country} | Validate Plan Detail page conversion and contact sections`, async () => {
      await test.step('Verify Quick Move-In Homes section when present', async () => {
        await planPage.verifyQuickMoveInHomesSection();
      });

      await test.step('Verify sales office details when present', async () => {
        await planPage.verifySalesOfficeSection();
      });
    });

    test(`@regression | ${location.country} | Validate plan media gallery renders media`, async () => {
      await test.step('Verify plan media gallery renders media', async () => {
        await planPage.verifyPlanMediaGallery();
      });
    });

    test(`@regression | ${location.country} | Validate plan estimated monthly payment`, async () => {
      await test.step('Validate estimated P&I against the price', async () => {
        await planPage.verifyEstimatedPayment();
      });
    });
  });

  // Form Validation

  test.describe('Form Validation', () => {
    test(`@regression | ${location.country} | Validate Get Information CTA opens plan detail side modal form`, async () => {
      await planPage.verifyGetInformationCtaOpensLeadForm();
    });

    test(`@smoke @regression | ${location.country} | Validate plan detail side modal form fields`, async () => {
      await planPage.verifySideModalFormFields();
    });

    test(`@regression | ${location.country} | Validate plan detail side modal form required field errors`, async () => {
      await planPage.validateSideModalFormRequiredErrors();
    });

    test(`@regression | ${location.country} | Validate plan detail side modal form invalid email format`, async () => {
      await planPage.validateSideModalFormInvalidEmail();
    });

    test.describe('Plan detail form submission', () => {
      test.skip(isLeadSubmissionBlocked(), getLeadSubmissionSkipReason() ?? '');

      test(`@regression @lead-submit @STAGE | ${location.country} | Validate plan detail side modal form successful submission`, async () => {
        await planPage.verifySideModalFormSuccessSubmission();
      });
    });
  });

  // QMI Section Validation

  test.describe('QMI Section Validation', () => {
    test(`@prod @regression | ${location.country} | Verify QMI Section on Plan Detail page`, async () => {
      await test.step('Verify QMI section is displayed and functional', async () => {
        await planPage.verifyQMISection();
      });
    });
  });

  // Media Validation

  test.describe('Media Validation', () => {
    test(`@regression | ${location.country} | Validate plan page image and video URLs return 200`, async () => {
      await planPage.validateImageAndVideoUrlsReturn200('Plan page');
    });
  });
});
