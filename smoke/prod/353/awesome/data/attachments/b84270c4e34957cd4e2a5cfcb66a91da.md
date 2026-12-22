# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: marketPage.spec.ts >> Market page tests - CAN >> Basic Market Validation >> @smoke | CAN | Validate one market per region navigation and heading
- Location: tests/marketPage.spec.ts:37:9

# Error details

```
Error: page.goto: net::ERR_CERT_COMMON_NAME_INVALID at https://www.mattamyhomes.com/ontario/gta
Call log:
  - navigating to "https://www.mattamyhomes.com/ontario/gta", waiting until "domcontentloaded"

```

# Test source

```ts
  78  |   /** Builds a heading matcher that accepts any of the market's configured aliases. */
  79  |   private getMarketNamePattern(marketName: string): RegExp {
  80  |     const aliases = marketName
  81  |       .split('||')
  82  |       .map((name) => name.trim())
  83  |       .filter(Boolean);
  84  |     const escapedAliases = aliases.flatMap((name) => {
  85  |       const escapedName = escapeRegex(name);
  86  |       const andVariant = escapedName.replace(/-/g, '\\s+(?:-|and)\\s+');
  87  | 
  88  |       return [escapedName, andVariant];
  89  |     });
  90  | 
  91  |     return new RegExp(`(?:${escapedAliases.join('|')})`, 'i');
  92  |   }
  93  | 
  94  |   /** Builds a URL matcher that also accepts the market's known redirect targets. */
  95  |   private getMarketUrlPattern(market: MarketConfig): RegExp {
  96  |     const paths = [market.url];
  97  | 
  98  |     if (market.url === '/florida/sarasota-bradenton') {
  99  |       paths.push('/florida/sarasota');
  100 |     }
  101 | 
  102 |     return new RegExp(`(?:${paths.map((path) => escapeRegex(path)).join('|')})(?:\\?.*)?$`, 'i');
  103 |   }
  104 | 
  105 |   /** Finds the community cards section, falling back to the Explore Communities heading. */
  106 |   private async getCommunitySection(): Promise<Locator | null> {
  107 |     if (await this.communitySection.count()) {
  108 |       return this.communitySection.first();
  109 |     }
  110 | 
  111 |     const communityHeading = this.page
  112 |       .getByRole('heading', {
  113 |         name: /Explore (our )?communities/i,
  114 |       })
  115 |       .first();
  116 | 
  117 |     await communityHeading.waitFor({ state: 'attached', timeout: 5000 }).catch(() => undefined);
  118 | 
  119 |     if (!(await communityHeading.count())) {
  120 |       return null;
  121 |     }
  122 | 
  123 |     return communityHeading.locator('xpath=ancestor::*[.//li][1]');
  124 |   }
  125 | 
  126 |   /** Returns the Discover Our Homes section, or null when the market has none. */
  127 |   private async getDiscoverOurHomesSection(): Promise<Locator | null> {
  128 |     await this.discoverOurHomesSection
  129 |       .waitFor({ state: 'attached', timeout: 5000 })
  130 |       .catch(() => undefined);
  131 | 
  132 |     if (!(await this.discoverOurHomesSection.count())) {
  133 |       return null;
  134 |     }
  135 | 
  136 |     // The heading has no <section> of its own, so use the nearest ancestor holding its links.
  137 |     return this.discoverOurHomesSection.locator('xpath=ancestor::*[.//a][1]');
  138 |   }
  139 | 
  140 |   /** Returns the community cards section scrolled into view, or null when it is not shown. */
  141 |   private async getVisibleCommunitySection(): Promise<Locator | null> {
  142 |     const communitySection = await this.getCommunitySection();
  143 | 
  144 |     if (!communitySection || !(await this.isSectionVisible(communitySection))) {
  145 |       return null;
  146 |     }
  147 | 
  148 |     await this.prepareSection(communitySection);
  149 | 
  150 |     return communitySection;
  151 |   }
  152 | 
  153 |   /** Scrolls a section into view and waits for the page to settle. */
  154 |   private async prepareSection(section: Locator): Promise<void> {
  155 |     await section.scrollIntoViewIfNeeded();
  156 |     await this.waitForPageReady();
  157 |   }
  158 | 
  159 |   /** The thank-you message shown after the lead form is submitted. */
  160 |   private get formSuccessMessage(): Locator {
  161 |     return this.page.getByText(/Thank you for your interest in Mattamy Homes/i).last();
  162 |   }
  163 | 
  164 |   // NAVIGATION
  165 | 
  166 |   /** Opens a market page straight from its relative URL. */
  167 |   async navigateToMarket(relativeUrl: string): Promise<void> {
  168 |     await this.step(`Navigate to market page: ${relativeUrl}`, async () => {
  169 |       const { baseURL } = getEnvConfig();
  170 |       const targetUrl = `${baseURL}${relativeUrl}`;
  171 | 
  172 |       await this.page
  173 |         .goto(targetUrl, {
  174 |           waitUntil: 'domcontentloaded',
  175 |           timeout: 90_000,
  176 |         })
  177 |         .catch(async () => {
> 178 |           await this.page.goto(targetUrl, {
      |                           ^ Error: page.goto: net::ERR_CERT_COMMON_NAME_INVALID at https://www.mattamyhomes.com/ontario/gta
  179 |             waitUntil: 'domcontentloaded',
  180 |             timeout: 90_000,
  181 |           });
  182 |         });
  183 |       await this.waitForPageReady();
  184 | 
  185 |       // goto() skips the render guard navigate() applies, so run it here.
  186 |       await this.ensurePageRendered();
  187 | 
  188 |       const landedUrl = this.page.url();
  189 | 
  190 |       // Report a failed load as such, rather than letting it fail a later route assertion.
  191 |       if (/^(chrome-error|about:blank)/i.test(landedUrl)) {
  192 |         throw new Error(
  193 |           [
  194 |             `Navigation to ${relativeUrl} failed to load a page.`,
  195 |             `  requested: ${targetUrl}`,
  196 |             `  browser is on: ${landedUrl}`,
  197 |             '',
  198 |             'The browser reported a navigation error rather than serving the page.',
  199 |             'This is a load failure - network, server, or a crashed renderer - not a',
  200 |             'configuration problem. Re-run the single test to see whether it persists.',
  201 |           ].join('\n'),
  202 |         );
  203 |       }
  204 | 
  205 |       await this.ensureConfiguredCountrySelected();
  206 |       await this.waitForPageReady();
  207 |       await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
  208 |     });
  209 |   }
  210 | 
  211 |   // MARKET PAGE VALIDATION
  212 | 
  213 |   /** Checks the URL and heading match the market we asked for. */
  214 |   async verifyMarketPage(market: MarketConfig): Promise<void> {
  215 |     await this.step(`Verify market page: ${market.name}`, async () => {
  216 |       await this.waitForPageReady();
  217 | 
  218 |       await this.assertPageUrl(
  219 |         this.getMarketUrlPattern(market),
  220 |         `${market.name} market page URL should match configured path`,
  221 |       );
  222 |       await this.assertTextContains(
  223 |         this.heading,
  224 |         this.getMarketNamePattern(market.name),
  225 |         `${market.name} market heading should match configured name`,
  226 |         15_000,
  227 |       );
  228 | 
  229 |       await this.reportValue('Market verified', `${market.name} at ${this.page.url()}`);
  230 |     });
  231 |   }
  232 | 
  233 |   /** Checks the hero shows its copy, image and search CTAs. */
  234 |   async validateHeroContent(market: MarketConfig): Promise<void> {
  235 |     await this.step(`Validate market hero content: ${market.name}`, async () => {
  236 |       await this.assertVisible(
  237 |         this.heroSection,
  238 |         `${market.name} market hero section should be visible`,
  239 |         15_000,
  240 |       );
  241 |       await this.assertTextContains(
  242 |         this.heading,
  243 |         this.getMarketNamePattern(market.name),
  244 |         `${market.name} market heading should be visible in hero`,
  245 |       );
  246 | 
  247 |       const heroImage = this.heroSection.locator('img').first();
  248 |       if (await heroImage.count()) {
  249 |         await this.assertVisible(heroImage, `${market.name} market hero image should be visible`);
  250 |       }
  251 | 
  252 |       const heroText = await getNormalizedText(this.heroSection);
  253 |       this.assertTruthy(heroText, 'Hero should include visible market copy');
  254 | 
  255 |       const pageSearchLinkCount = await this.marketSearchLinks.count();
  256 |       this.assertGreaterThan(pageSearchLinkCount, 0, 'Market page should include search CTAs');
  257 |     });
  258 |   }
  259 | 
  260 |   // COMMUNITY CARDS (DETAILED)
  261 | 
  262 |   /** Checks the market lists communities and records their names and URLs. */
  263 |   async validateCommunityCards(): Promise<void> {
  264 |     await this.step('Validate community cards are listed', async () => {
  265 |       const communitySection = await this.requireFeature(
  266 |         await this.getVisibleCommunitySection(),
  267 |         'market.communitySection',
  268 |         'Community Cards section',
  269 |       );
  270 | 
  271 |       if (!communitySection) {
  272 |         return;
  273 |       }
  274 |       const cards = this.getCommunityCards(communitySection);
  275 | 
  276 |       const count = await cards.count();
  277 |       this.assertGreaterThan(count, 0, 'Market page should list community cards');
  278 | 
```