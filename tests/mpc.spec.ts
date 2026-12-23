import { test } from '@playwright/test';
import {
  getLeadSubmissionSkipReason,
  isLeadSubmissionBlocked,
} from '../config/environments/leadSubmissionPolicy';
import { getLocationConfig } from '../config/locations/locationConfig';
import { MPCConfig, MPCPage } from '../pages/MPCPage';
import { QMIPage } from '../pages/QMIPage';
import { annotate, Severity } from '../utils/reporting/allureMeta';

// MPCs are USA-only, so this suite always uses USA data whatever LOCATION says.
const location = getLocationConfig('USA');
const mpc = ('mpc' in location ? location.mpc?.[0] : undefined) as MPCConfig | undefined;
const galleryMpc = ('galleryMpc' in location ? location.galleryMpc : undefined) as
  MPCConfig | undefined;

test.describe(`MPC page tests - ${location.country}`, () => {
  let mpcPage: MPCPage;

  test.skip(!mpc, 'MPC configuration is not available for this environment');

  test.beforeEach(async ({ page }) => {
    mpcPage = new MPCPage(page);

    await annotate({
      location: location.country,
      feature: 'Master Planned Community Page',
      owner: 'QA Automation',
      severity: Severity.NORMAL,
      tags: ['smoke', 'regression'],
    });

    await test.step('Navigate to MPC page', async () => {
      await mpcPage.navigateToMPC(mpc!.url);
      await mpcPage.verifyMPCPage(mpc!);
    });
  });

  test.describe('Page Load and Hero', () => {
    test(`@smoke @regression | ${location.country} | Validate MPC page loads with hero content`, async () => {
      await test.step('Validate MPC page loads with hero content', async () => {
        await mpcPage.validateHeroContent(mpc!.name);
      });
    });
  });

  test.describe('Tab Validation', () => {
    test(`@regression | ${location.country} | Validate summary tab content`, async () => {
      await test.step('Validate summary tab content', async () => {
        await mpcPage.validateSummaryTab();
      });
    });

    test(`@regression | ${location.country} | Validate home details tab content`, async () => {
      await test.step('Validate home details tab content', async () => {
        await mpcPage.validateHomeDetailsTab();
      });
    });

    test(`@regression | ${location.country} | Validate contact and hours tab content`, async () => {
      await test.step('Validate contact and hours tab content', async () => {
        await mpcPage.validateContactHoursTab();
      });
    });
  });

  test.describe('Content Sections', () => {
    test(`@regression | ${location.country} | Validate amenities and location convenience sections`, async () => {
      await test.step('Validate amenities and location convenience sections', async () => {
        await mpcPage.validateAmenityAndLocationSections();
      });
    });

    test(`@regression | ${location.country} | Validate community promotion CTA`, async () => {
      await test.step('Validate community promotion CTA', async () => {
        await mpcPage.validatePromotionCTA(mpc!.url);
      });
    });
  });

  test.describe('Neighborhood Cards', () => {
    test(`@regression | ${location.country} | Validate neighborhood card details`, async () => {
      await test.step('Validate neighborhood card details', async () => {
        await mpcPage.validateNeighborhoodCards(mpc!.name, mpc!.url);
      });
    });

    test(`@regression | ${location.country} | Validate first neighborhood navigation`, async () => {
      await test.step('Validate first neighborhood navigation', async () => {
        await mpcPage.validateFirstNeighborhoodNavigation(mpc!.url);
      });
    });
  });

  test.describe('Neighborhood Quick Move-In', () => {
    test(`@regression | ${location.country} | Validate MPC neighborhood quick move-in home opens with its details and breadcrumb`, async ({
      page,
    }) => {
      const qmiPage = new QMIPage(page);

      const { quickMoveInPaths } = await mpcPage.openFirstNeighborhoodWithQuickMoveIns();

      await mpcPage.openQuickMoveIn(quickMoveInPaths[0]);

      await test.step('Validate the quick move-in home', async () => {
        await qmiPage.verifyPageLoaded();
        await qmiPage.verifyHeroHomeFacts();
        await qmiPage.verifyPriceOrCTA();
        await qmiPage.verifyBreadcrumbMatchesUrl();
        await qmiPage.verifyHomeDesignDetails();
        await qmiPage.verifyGetInformationCtaOpensLeadForm();
      });
    });
  });

  // FORM VALIDATION

  test.describe('Form Validation', () => {
    test.describe('Get Information Form Validation', () => {
      test(`@regression | ${location.country} | Validate Get Information CTA opens MPC sideModalForm`, async () => {
        await test.step('Validate Get Information CTA opens MPC sideModalForm', async () => {
          await mpcPage.verifyGetInformationCtaOpensLeadForm();
        });
      });

      test(`@smoke @regression | ${location.country} | Validate MPC sideModalForm fields`, async () => {
        await test.step('Validate MPC sideModalForm fields', async () => {
          await mpcPage.verifySideModalFormFields();
        });
      });

      test(`@regression | ${location.country} | Validate MPC sideModalForm required field errors`, async () => {
        await test.step('Validate MPC sideModalForm required field errors', async () => {
          await mpcPage.validateSideModalFormRequiredErrors();
        });
      });

      test(`@regression | ${location.country} | Validate MPC sideModalForm invalid email format`, async () => {
        await test.step('Validate MPC sideModalForm invalid email format', async () => {
          await mpcPage.validateSideModalFormInvalidEmail();
        });
      });

      test.describe('Get Information form submission', () => {
        test.skip(isLeadSubmissionBlocked(), getLeadSubmissionSkipReason() ?? '');

        test(`@regression @lead-submit @STAGE | ${location.country} | Validate MPC sideModalForm successful submission`, async () => {
          await test.step('Validate MPC sideModalForm successful submission', async () => {
            await mpcPage.verifySideModalFormSuccessSubmission();
          });
        });
      });
    });

    test.describe('Community Update Form Validation', () => {
      test(`@smoke @regression | ${location.country} | Validate MPC community update form fields`, async () => {
        await test.step('Validate MPC community update form fields', async () => {
          await mpcPage.validateCommunityUpdateFormFields();
        });
      });

      test(`@regression | ${location.country} | Validate MPC community update form required field errors`, async () => {
        await test.step('Validate MPC community update form required field errors', async () => {
          await mpcPage.validateCommunityUpdateRequiredErrors();
        });
      });

      test(`@regression | ${location.country} | Validate MPC community update form invalid email error`, async () => {
        await test.step('Validate MPC community update form invalid email error', async () => {
          await mpcPage.validateCommunityUpdateInvalidEmail();
        });
      });

      test.describe('Community update form submission', () => {
        test.skip(isLeadSubmissionBlocked(), getLeadSubmissionSkipReason() ?? '');

        test(`@regression @STAGE | ${location.country} | Validate successful community update submission`, async () => {
          await test.step('Validate successful community update submission', async () => {
            await mpcPage.submitCommunityUpdateFormSuccessfully();
          });
        });
      });
    });
  });

  test.describe('Media Validation', () => {
    test(`@regression | ${location.country} | Validate MPC page image and video URLs return 200`, async () => {
      await test.step('Validate MPC page image and video URLs return 200', async () => {
        await mpcPage.validateImageAndVideoUrlsReturn200('MPC page');
      });
    });
  });
});

// Uses a separate MPC because the primary one has no image gallery.
test.describe(`MPC image gallery - ${location.country}`, () => {
  let mpcPage: MPCPage;

  test.skip(!galleryMpc, 'Gallery MPC configuration is not available for this environment');

  test.beforeEach(async ({ page }) => {
    mpcPage = new MPCPage(page);

    await annotate({
      location: location.country,
      feature: 'Master Planned Community Page',
      owner: 'QA Automation',
      severity: Severity.NORMAL,
      tags: ['regression'],
    });

    await test.step('Navigate to gallery MPC page', async () => {
      await mpcPage.navigateToMPC(galleryMpc!.url);
      await mpcPage.verifyMPCPage(galleryMpc!);
    });
  });

  test(`@regression | ${location.country} | Validate MPC image gallery`, async () => {
    await test.step('Validate MPC image gallery', async () => {
      await mpcPage.validateImageGallery();
    });
  });
});
