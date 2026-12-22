# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mpc.spec.ts >> MPC page tests - USA >> Form Validation >> Community Update Form Validation >> @smoke @regression | USA | Validate MPC community update form fields
- Location: tests/mpc.spec.ts:134:11

# Error details

```
Error: page.goto: Unacceptable TLS certificate
Call log:
  - navigating to "https://www.mattamyhomes.com/us", waiting until "domcontentloaded"

```

# Test source

```ts
  66  |     this.heroSection = page.locator('main, #root').first();
  67  |     this.summaryTab = page.locator('button[aria-label="Summary"]').first();
  68  |     this.homeDetailsTab = page.locator('button[aria-label="Home Details"]').first();
  69  |     this.contactHoursTab = page.locator('button[aria-label="Contact & Hours"]').first();
  70  |     this.neighborhoodSection = page
  71  |       .locator('section')
  72  |       .filter({
  73  |         has: page.getByRole('heading', {
  74  |           name: /Explore neighborhoods in this community/i,
  75  |         }),
  76  |       })
  77  |       .first();
  78  |     this.communityUpdateHeading = page.getByRole('heading', {
  79  |       name: /Sign Up For Community Updates/i,
  80  |     });
  81  |     this.imageGallerySection = page
  82  |       .locator('[role="region"][aria-label*="Images and videos of"]')
  83  |       .or(page.locator('#gallery'))
  84  |       .filter({ has: page.locator('img, picture, video, iframe') })
  85  |       .or(
  86  |         page
  87  |           .locator('section')
  88  |           .filter({ has: page.locator('img, picture, video, iframe') })
  89  |           .filter({
  90  |             has: page.getByRole('heading', {
  91  |               name: /gallery|photos|images/i,
  92  |             }),
  93  |           }),
  94  |       )
  95  |       .or(
  96  |         page
  97  |           .locator('section')
  98  |           .filter({ has: page.locator('img, picture, video, iframe') })
  99  |           .filter({ hasText: /New Home Gallery|Community Gallery|Photos|Videos/i }),
  100 |       )
  101 |       .first();
  102 |     this.imageGalleryImages = this.imageGallerySection.locator('img');
  103 |     this.imageGalleryMedia = this.imageGallerySection.locator('img, video, iframe, picture');
  104 |     this.successDialogModal = page.locator('.ReactModal__Content');
  105 |   }
  106 | 
  107 |   /** The Get Information CTA that opens the lead form. */
  108 |   private get getInformationCta(): Locator {
  109 |     return this.page
  110 |       .locator('button:visible, a:visible')
  111 |       .filter({
  112 |         hasText: /^\s*Get Information\s*$/i,
  113 |       })
  114 |       .first();
  115 |   }
  116 | 
  117 |   /** The Get Information form, wherever it opens - modal, drawer or sidebar. */
  118 |   private get leadFormDialogOrSidebar(): Locator {
  119 |     return (
  120 |       this.page
  121 |         .locator(
  122 |           [
  123 |             '#ModalForm',
  124 |             '[id*="ModalForm"]',
  125 |             '[role="dialog"]',
  126 |             '.ReactModal__Content',
  127 |             'aside',
  128 |             '[class*="modal" i]',
  129 |             '[class*="drawer" i]',
  130 |             '[class*="sidebar" i]',
  131 |           ].join(', '),
  132 |         )
  133 |         // visible: skips the hidden pre-rendered form shells. and(): excludes the promotion overlay,
  134 |         // whose aria-label is on the element itself (hasNot only checks descendants).
  135 |         .filter({ visible: true })
  136 |         .filter({ has: this.page.getByRole('button', { name: /submit|register|request|send/i }) })
  137 |         .filter({ has: this.page.locator('input, select, textarea') })
  138 |         .and(
  139 |           this.page.locator(
  140 |             ':not([aria-label*="promotion" i]):not([aria-label*="notification" i])',
  141 |           ),
  142 |         )
  143 |     );
  144 |   }
  145 | 
  146 |   /** The thank-you message shown after the form is submitted. */
  147 |   private get formSuccessMessage(): Locator {
  148 |     return this.page.getByText(/Thank you for your interest in Mattamy Homes/i).last();
  149 |   }
  150 | 
  151 |   // Navigation
  152 | 
  153 |   /** Opens an MPC page straight from its relative URL. */
  154 |   async navigateToMPC(relativeUrl: string): Promise<void> {
  155 |     await this.step(`Navigate to MPC page: ${relativeUrl}`, async () => {
  156 |       const { baseURL, envName } = getEnvConfig();
  157 |       const location = this.location;
  158 |       const homeUrl = `${baseURL}${location.homeURL}`;
  159 |       const mpcUrl = `${baseURL}${relativeUrl}`;
  160 | 
  161 |       await this.reportValue(
  162 |         'MPC navigation',
  163 |         `ENV=${envName} | COUNTRY=${location.country} | MPC=${mpcUrl}`,
  164 |       );
  165 | 
> 166 |       await this.page.goto(homeUrl, {
      |                       ^ Error: page.goto: Unacceptable TLS certificate
  167 |         waitUntil: 'domcontentloaded',
  168 |         timeout: 90_000,
  169 |       });
  170 | 
  171 |       await this.acceptCookiesIfPresent();
  172 |       await this.dismissBlockingOverlays();
  173 |       await this.waitForPageReady();
  174 | 
  175 |       await this.page.goto(mpcUrl, {
  176 |         waitUntil: 'domcontentloaded',
  177 |         timeout: 90_000,
  178 |       });
  179 | 
  180 |       await this.acceptCookiesIfPresent();
  181 |       await this.dismissBlockingOverlays();
  182 |       await this.waitForPageReady();
  183 |       await this.ensurePageRendered();
  184 |       await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
  185 |       await this.ensureConfiguredCountrySelected();
  186 |       await this.waitForPageReady();
  187 |       await this.ensurePageRendered();
  188 |       await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
  189 |     });
  190 |   }
  191 | 
  192 |   // Page Load
  193 | 
  194 |   /** Checks the URL, tab title and heading match the MPC we asked for. */
  195 |   async verifyMPCPage(mpc: MPCConfig): Promise<void> {
  196 |     await this.step(`Verify MPC page: ${mpc.name}`, async () => {
  197 |       await this.waitForPageReady();
  198 |       await this.ensurePageRendered();
  199 |       await this.ensurePageInAccessibilityTree();
  200 | 
  201 |       await expect
  202 |         .poll(
  203 |           async () => {
  204 |             await this.ensurePageInAccessibilityTree();
  205 | 
  206 |             if (
  207 |               await this.heading
  208 |                 .first()
  209 |                 .isVisible({ timeout: 1000 })
  210 |                 .catch(() => false)
  211 |             ) {
  212 |               return true;
  213 |             }
  214 | 
  215 |             await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
  216 |             await this.ensurePageInAccessibilityTree();
  217 |             return this.heading
  218 |               .first()
  219 |               .isVisible({ timeout: 1000 })
  220 |               .catch(() => false);
  221 |           },
  222 |           {
  223 |             message:
  224 |               'MPC heading should become accessible after promotional overlays are dismissed',
  225 |             timeout: 30_000,
  226 |           },
  227 |         )
  228 |         .toBeTruthy();
  229 | 
  230 |       await this.assertPageUrlContains(
  231 |         mpc.url,
  232 |         `MPC page URL should contain configured path: ${mpc.url}`,
  233 |       );
  234 |       await this.assertPageTitle(/Mattamy Homes/i, 'MPC page title should include Mattamy Homes');
  235 |       await this.assertTextContains(
  236 |         this.heading,
  237 |         new RegExp(mpc.name, 'i'),
  238 |         `MPC page heading should contain configured name: ${mpc.name}`,
  239 |         20_000,
  240 |       );
  241 |     });
  242 |   }
  243 | 
  244 |   /** Checks the hero names this MPC and shows real content. */
  245 |   async validateHeroContent(mpcName: string): Promise<void> {
  246 |     await this.step(`Validate MPC hero content: ${mpcName}`, async () => {
  247 |       await this.assertTextContains(
  248 |         this.heading,
  249 |         new RegExp(mpcName, 'i'),
  250 |         `MPC hero heading should contain ${mpcName}`,
  251 |       );
  252 |       await this.assertVisible(this.heroSection, 'MPC hero section should be visible', 15_000);
  253 | 
  254 |       const heroText = await this.heroSection.innerText();
  255 |       this.assertGreaterThan(
  256 |         heroText.trim().length,
  257 |         mpcName.length,
  258 |         'MPC hero should include descriptive content',
  259 |       );
  260 | 
  261 |       const favoriteButton = this.page.getByRole('button', {
  262 |         name: /Mark as favorite/i,
  263 |       });
  264 | 
  265 |       if (await favoriteButton.count()) {
  266 |         await this.assertVisible(
```