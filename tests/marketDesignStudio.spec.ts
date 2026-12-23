/**
 * ENV=STAGE LOCATION=USA npx playwright test tests/marketDesignStudio.spec.ts --project=Chrome
 * Each configured market's design studio page, opened from the Design Studio market panel.
 * The studio URL is never configured: the panel link under the market's path is followed.
 */

import { expect, test } from '@playwright/test';
import { getLocationConfig } from '../config/locations/locationConfig';
import { DesignStudioPage } from '../pages/DesignStudioPage';
import { MarketDesignStudioPage } from '../pages/MarketDesignStudioPage';
import { annotate, Severity } from '../utils/reporting/allureMeta';

const location = getLocationConfig();

test.describe(`Market Design Studio - ${location.country}`, () => {
  test.beforeEach(async () => {
    await annotate({
      location: location.country,
      feature: 'Market Design Studio',
      owner: 'QA Automation',
      severity: Severity.NORMAL,
      tags: ['regression'],
    });
  });

  for (const market of location.markets) {
    // Config names can carry an alias after "||"; the first is the display name.
    const marketLabel = market.name.split('||')[0].trim();

    test(`@regression | ${location.country} | ${marketLabel} design studio page should render its studio sections`, async ({
      page,
    }) => {
      const designStudioPage = new DesignStudioPage(page);
      const marketStudioPage = new MarketDesignStudioPage(page);

      await test.step('Open Design Studio and find the market in its panel', async () => {
        await designStudioPage.openDirect();
      });

      const panelLinks = await designStudioPage.getMarketDesignStudioLinks();
      const marketLink = panelLinks.find((link) => link.href.startsWith(`${market.url}/`));

      expect(
        marketLink,
        `The Design Studio market panel should list a studio under ${market.url} for ${marketLabel} ` +
          `(panel lists: ${panelLinks.map((link) => link.href).join(', ')})`,
      ).toBeDefined();

      await designStudioPage.openMarketDesignStudio(marketLink!);

      await test.step('Validate studio page', async () => {
        await marketStudioPage.validateLanding(marketLabel);
        await marketStudioPage.validateTemplateSections(marketLabel);
        await marketStudioPage.validateBrandPartners(marketLabel);
        await marketStudioPage.validateContactDetails(marketLabel);
        await marketStudioPage.validateEmbeds(marketLabel);
      });

      await test.step('Validate media URLs return 200', async () => {
        await marketStudioPage.validateImageAndVideoUrlsReturn200(`${marketLabel} design studio`);
      });
    });
  }
});
