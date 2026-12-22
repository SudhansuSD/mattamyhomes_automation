# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: condoCommunity.spec.ts >> Condo Community Detail - CAN >> Lead Form >> Get Information Form Validation >> @smoke @regression | CAN | Validate Get Information CTA opens condo community sideModalForm
- Location: tests/condoCommunity.spec.ts:99:11

# Error details

```
Error: page.goto: net::ERR_CERT_COMMON_NAME_INVALID at https://www.mattamyhomes.com/ca
Call log:
  - navigating to "https://www.mattamyhomes.com/ca", waiting until "domcontentloaded"

```

# Test source

```ts
  23  |   normalizeComparableText,
  24  | } from '../utils/web/pageObjectUtils';
  25  | 
  26  | type SelfHealingLocatorCandidate = {
  27  |   locator: Locator;
  28  |   selector: string;
  29  | };
  30  | 
  31  | type SelfHealingLocatorOptions = {
  32  |   minimumCount?: number;
  33  |   state?: 'attached' | 'visible';
  34  |   timeout?: number;
  35  | };
  36  | 
  37  | // Base Page – Shared Navigation & Common Utilities
  38  | 
  39  | export class BasePage {
  40  |   /** Time allowed for the app to paint; well above the 10-17s seen on STAGE, since it waits on window.onload. */
  41  |   protected static readonly APP_PAINT_TIMEOUT = 45_000;
  42  | 
  43  |   protected readonly page: Page;
  44  |   private loadStateWaitedForUrl?: string;
  45  |   private readonly overlays: OverlayManager;
  46  |   private readonly media: MediaAuditor;
  47  |   private readonly leadForms: LeadFormFlow;
  48  |   private readonly prodSubmissionGuard: Promise<void>;
  49  |   private readonly trackerBlocking: Promise<void>;
  50  | 
  51  |   /** Country this page object is pinned to (e.g. MPC is USA-only), overriding LOCATION. */
  52  |   protected readonly locationOverride?: LocationKey;
  53  | 
  54  |   /** Sets up the page object with the locators it needs. */
  55  |   constructor(page: Page, locationOverride?: LocationKey) {
  56  |     this.page = page;
  57  |     this.locationOverride = locationOverride;
  58  |     // Started here so they cover every page object; awaited before each navigation.
  59  |     this.prodSubmissionGuard = installProdSubmissionGuard(page);
  60  |     this.trackerBlocking = installTrackerBlocking(page);
  61  |     this.overlays = new OverlayManager(page, {
  62  |       settle: (ms) => this.settle(ms),
  63  |       report: (message, value) => this.reportValue(message, value),
  64  |     });
  65  |     this.leadForms = new LeadFormFlow(page, {
  66  |       neutralizeChatWidget: () => this.overlays.neutralizeChatWidget(),
  67  |       report: (message, value) => this.reportValue(message, value),
  68  |       settle: (ms) => this.settle(ms),
  69  |       waitForPageReady: () => this.waitForPageReady(),
  70  |       dismissPromoPopup: (options) => this.dismissPromoPopupIfPresent(options),
  71  |       ensureInAccessibilityTree: () => this.ensurePageInAccessibilityTree(),
  72  |     });
  73  |     this.media = new MediaAuditor(page, {
  74  |       report: (message, value) => this.reportValue(message, value),
  75  |       waitForPageReady: () => this.waitForPageReady(),
  76  |       dismissPromoPopup: (options) => this.dismissPromoPopupIfPresent(options),
  77  |     });
  78  |   }
  79  | 
  80  |   /** Location data for this page object — its pinned country, else LOCATION. */
  81  |   protected get location() {
  82  |     return getLocationConfig(this.locationOverride);
  83  |   }
  84  | 
  85  |   /** Country key this page object should use for country-specific expectations. */
  86  |   protected get locationKey(): LocationKey {
  87  |     return this.locationOverride ?? (this.location.country as LocationKey);
  88  |   }
  89  | 
  90  |   // Navigation
  91  | 
  92  |   /** Opens this page object's URL and clears the usual overlays on arrival. */
  93  |   async navigate(overrideLocation?: LocationKey): Promise<void> {
  94  |     const { baseURL, envName } = getEnvConfig();
  95  |     const location = getLocationConfig(overrideLocation ?? this.locationOverride);
  96  | 
  97  |     const targetUrl = `${baseURL}${location.homeURL}`;
  98  | 
  99  |     await test.step(`Open Mattamy Homes home page for ${location.country} in ${envName}`, async () => {
  100 |       await this.prodSubmissionGuard;
  101 |       await this.trackerBlocking;
  102 |       await this.registerConsentDialogHandlers();
  103 |       let response: PlaywrightResponse | null = null;
  104 |       try {
  105 |         response = await this.page.goto(targetUrl, {
  106 |           waitUntil: 'domcontentloaded',
  107 |           timeout: 90_000,
  108 |         });
  109 |       } catch (_error) {
  110 |         const currentUrl = this.page.url();
  111 |         const current = new URL(currentUrl);
  112 |         const target = new URL(targetUrl);
  113 |         const sameHost =
  114 |           current.hostname.replace(/^www\./i, '') === target.hostname.replace(/^www\./i, '');
  115 |         const reachedTarget =
  116 |           sameHost && current.pathname.replace(/\/$/, '') === target.pathname.replace(/\/$/, '');
  117 |         const domIsUsable = await this.page
  118 |           .evaluate(() => document.readyState !== 'loading')
  119 |           .catch(() => false);
  120 | 
  121 |         if (!reachedTarget || !domIsUsable) {
  122 |           await this.reportValue('Page not usable after navigation; retrying', targetUrl);
> 123 |           response = await this.page.goto(targetUrl, {
      |                                      ^ Error: page.goto: net::ERR_CERT_COMMON_NAME_INVALID at https://www.mattamyhomes.com/ca
  124 |             waitUntil: 'domcontentloaded',
  125 |             timeout: 90_000,
  126 |           });
  127 |         } else {
  128 |           await this.reportValue('Navigation timed out after render; continuing from', currentUrl);
  129 |         }
  130 |       }
  131 | 
  132 |       // Checked outside the try so a 4xx/5xx fails here, not as a misleading locator error later.
  133 |       this.expectNavigationServed(response, targetUrl);
  134 | 
  135 |       await this.acceptCookiesIfPresent();
  136 | 
  137 |       await this.waitForPageReady();
  138 | 
  139 |       await this.ensurePageRendered();
  140 | 
  141 |       // The promo overlay appears a moment after load and swallows clicks, so give it time to show.
  142 |       await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
  143 |     });
  144 |   }
  145 | 
  146 |   /** Fails the test when the server answered with a 4xx/5xx status. */
  147 |   protected expectNavigationServed(response: PlaywrightResponse | null, url: string): void {
  148 |     // A null response is a same-document navigation, so there is nothing to check.
  149 |     if (!response) {
  150 |       return;
  151 |     }
  152 | 
  153 |     expect(
  154 |       response.status(),
  155 |       `${url} should be served without a client/server error before its content is validated`,
  156 |     ).toBeLessThan(400);
  157 |   }
  158 | 
  159 |   /** Opens a URL directly (without {@link navigate}) and checks the server served it. */
  160 |   protected async gotoAndVerifyResponse(
  161 |     url: string,
  162 |     options: { waitUntil?: 'domcontentloaded' | 'load' | 'commit'; timeout?: number } = {},
  163 |   ): Promise<PlaywrightResponse | null> {
  164 |     const response = await this.gotoGuarded(url, options);
  165 | 
  166 |     this.expectNavigationServed(response, url);
  167 | 
  168 |     return response;
  169 |   }
  170 | 
  171 |   /** Opens a URL behind the PROD submission guard and tracker blocking, leaving the status to the caller. */
  172 |   protected async gotoGuarded(
  173 |     url: string,
  174 |     options: { waitUntil?: 'domcontentloaded' | 'load' | 'commit'; timeout?: number } = {},
  175 |   ): Promise<PlaywrightResponse | null> {
  176 |     await this.prodSubmissionGuard;
  177 |     await this.trackerBlocking;
  178 | 
  179 |     return this.page.goto(url, {
  180 |       waitUntil: options.waitUntil ?? 'domcontentloaded',
  181 |       timeout: options.timeout ?? 90_000,
  182 |     });
  183 |   }
  184 | 
  185 |   /** Waits for the site to unhide <body> (it stays hidden until window.onload); returns whether it did. */
  186 |   protected async waitForAppPainted(timeout = BasePage.APP_PAINT_TIMEOUT): Promise<boolean> {
  187 |     if (await this.pollBodyVisible(timeout)) {
  188 |       return true;
  189 |     }
  190 | 
  191 |     // Still hidden after the full wait: clear the site's inline style and check once more.
  192 |     if (!(await this.clearAppPaintGuardIfStuck())) {
  193 |       return false;
  194 |     }
  195 | 
  196 |     return this.pollBodyVisible(5_000);
  197 |   }
  198 | 
  199 |   /** Waits for the site to stop rendering <body> with visibility:hidden. */
  200 |   private async pollBodyVisible(timeout: number): Promise<boolean> {
  201 |     return this.page
  202 |       .waitForFunction(
  203 |         () => !!document.body && getComputedStyle(document.body).visibility !== 'hidden',
  204 |         null,
  205 |         {
  206 |           timeout,
  207 |           polling: 250,
  208 |         },
  209 |       )
  210 |       .then(() => true)
  211 |       .catch(() => false);
  212 |   }
  213 | 
  214 |   /** Removes the inline visibility:hidden on <body> when WebKit never fires window.onload; returns whether it cleared. */
  215 |   protected async clearAppPaintGuardIfStuck(): Promise<boolean> {
  216 |     const cleared = await this.page
  217 |       .evaluate(() => {
  218 |         const body = document.body;
  219 | 
  220 |         // Only the inline style on a non-empty body, so a genuinely blank page still fails.
  221 |         if (!body || body.style.visibility !== 'hidden' || body.childElementCount === 0) {
  222 |           return false;
  223 |         }
```