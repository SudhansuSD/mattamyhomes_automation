# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QMIPage.spec.ts >> QMI Detail Page Tests - CAN >> Lead Form >> @smoke @regression @qmi-form-fields | CAN | Validate QMI side modal form fields
- Location: tests/QMIPage.spec.ts:107:9

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('//div[@id=\'detailsBlockBar\']/following-sibling::div[1]').getByRole('heading', { level: 1 })
Expected pattern: /14 Yorkville Drive SW/i
Received string:  "Brinkley II"
Timeout: 15000ms

Call log:
  - Expect "toContainText" with timeout 15000ms
  - waiting for locator('//div[@id=\'detailsBlockBar\']/following-sibling::div[1]').getByRole('heading', { level: 1 })
    - found locator('#iAtlasChat:visible').first(), intercepting action to run the handler
    - locator handler has finished
    - interception handler has finished, continuing
    18 × locator resolved to <h1 class="TitleDetailsBlock__Heading-sc-1rr2dxz-1 cZsLzR flex text-3xl font-bold font-trade-gothic-20 leading-tiny mt-1 text-mattamy-blue ">…</h1>
       - unexpected value "Brinkley II"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic:
    - link "Skip to main content" [ref=e2] [cursor=pointer]
    - link "Skip to footer" [ref=e3] [cursor=pointer]
  - region "national notification" [ref=e7]:
    - generic [ref=e12]:
      - text: Government Tax Rebates Available on New Homes!
      - link "Learn More" [ref=e13]:
        - /url: http://mattamyhomes.com/promos/government-rebates
  - generic [ref=e15]:
    - banner [ref=e17]:
      - generic [ref=e18]:
        - link "Brinkley II Plan Mattamy logo at Yorkville in Calgary Alberta by Mattamy Homes. Go to HomePage" [ref=e19]:
          - /url: /
          - figure [ref=e20]:
            - img "Brinkley II Plan Mattamy logo at Yorkville in Calgary Alberta by Mattamy Homes" [ref=e21]
        - button "Navigation menu." [ref=e22] [cursor=pointer]:
          - img [ref=e23]
    - main [ref=e25]:
      - link "Go to Yorkville" [ref=e31]:
        - /url: /alberta/calgary/calgary/yorkville
        - text: Yorkville
      - 'region "Images and videos of: Brinkley II" [ref=e35]':
        - generic [ref=e38]:
          - img [ref=e43]
          - iframe [ref=e48]:
            - generic [ref=f18e3] [cursor=pointer]:
              - img [ref=f18e4]
              - generic [ref=f18e5]:
                - generic [ref=f18e6]: CLICK TO EXPLORE
                - generic [ref=f18e7]:
                  - img [ref=f18e8]
                  - img [ref=f18e9]
          - img [ref=e53]
          - iframe [ref=e58]
        - radiogroup "Content type" [ref=e59] [cursor=pointer]:
          - radio "Select 360 Tours filter" [ref=e60]:
            - img [ref=e62]
            - generic [ref=e65]: 360 Tours
          - radio "Select Photos filter" [ref=e66]:
            - img [ref=e68]
            - generic [ref=e71]: Photos
        - paragraph [ref=e73]: 1/2
      - generic [ref=e75]:
        - generic [ref=e76]:
          - heading "Brinkley II" [level=1] [ref=e79]:
            - generic [ref=e80]: Brinkley II
          - paragraph [ref=e81]:
            - generic [ref=e82]: 3 Beds|
            - generic [ref=e83]: 2 Baths|
            - generic [ref=e84]: 1 Half Bath
          - paragraph [ref=e85]:
            - generic [ref=e86]: 1,465 Sq. Ft.|
            - generic [ref=e87]: 2 Car Garage
            - generic [ref=e88]: "|"
            - generic [ref=e89]: Urban Townhome
        - generic [ref=e90]:
          - paragraph [ref=e91]: Starting from
          - paragraph [ref=e92]:
            - generic [ref=e93]: $506,990
          - generic [ref=e94]:
            - img "Calculator Icon" [ref=e95]
            - button "Estimated Monthly Mortgage $2,265" [ref=e103] [cursor=pointer]
            - img [ref=e104]
            - button [ref=e106] [cursor=pointer]:
              - img [ref=e107]
      - generic [ref=e111]:
        - heading "Interactive Floorplan" [level=2] [ref=e112]
        - generic [ref=e114]: The floorplan below is keyboard accessible with consideration for colour contrast and button sizes. A text alternative document, complete with full floorplan dimensions, features and details, to be used with a screen reader, is available upon request for any floorplan. Please contact accessibility@mattamycorp.com to request a text alternative document of this floorplan. Please note, this is not a sales email. For information regarding purchasing, please visit our Contact Us Page. Any emails requesting sales information sent to accessibility@mattamycorp.com, will be disregarded.
        - button "View Floorplan" [ref=e116] [cursor=pointer]:
          - generic [ref=e117]: View Floorplan
      - generic [ref=e118]:
        - generic [ref=e119]:
          - heading "Exterior Styles" [level=2] [ref=e120]
          - generic [ref=e121]: Exterior styles to suit your personal taste.
        - figure [ref=e130]:
          - img "Brinkley II Corner townhome model with prairie elevation. 3 large windows sits above porch with a large window to the left side of door." [ref=e132]
          - generic [ref=e133]: prairie
      - generic [ref=e136]:
        - generic [ref=e137]:
          - heading "Home Design Details" [level=2] [ref=e138]
          - button "Collapse Information" [expanded] [ref=e139] [cursor=pointer]
        - generic [ref=e144]:
          - generic [ref=e145]: The Brinkley’s open and spacious living area is thoughtfully designed with mudroom and powder rooms tucked to the side. The unique, U-shaped kitchen includes a breakfast and conversation bar that seats 4. The light-filled great room is ideal for b...
          - button "Show more" [ref=e146] [cursor=pointer]: More+
      - generic [ref=e150]:
        - heading "Home Features" [level=2] [ref=e151]
        - button "Expand for more information" [ref=e152] [cursor=pointer]
      - generic [ref=e158]:
        - paragraph [ref=e160]: Mortgage Calculator
        - button "Get Started Expand calculator" [ref=e163] [cursor=pointer]:
          - generic [ref=e164]: Get Started
      - generic [ref=e168]:
        - generic [ref=e169]:
          - heading "We're with you all the way to the front door" [level=2] [ref=e170]
          - button "Collapse Information" [expanded] [ref=e171] [cursor=pointer]
        - generic [ref=e175]:
          - generic [ref=e176]: Mattamy Homes focuses every part of the homebuying experience around you, and obtaining financing is no exception. Mattamy financing partners work closely with you throughout the process — ensuring coordination, communication and peace of mind.
          - link "Learn More" [ref=e177]:
            - /url: /homebuying/financing
            - button "Learn More" [ref=e178] [cursor=pointer]:
              - generic [ref=e179]: Learn More
      - generic [ref=e180]:
        - generic [ref=e184]:
          - heading "Quick Move-In Homes ready when you are" [level=2] [ref=e185]
          - generic [ref=e186]: If time is of the essence, then our Quick Move-In Homes are for you.
        - generic [ref=e188]:
          - generic [ref=e189]:
            - paragraph [ref=e192]: Ready Now
            - generic [ref=e194]:
              - link "Ripley End townhome model with prairie elevation. 4 large windows sits above porch with 1 large window to the right side of door." [ref=e197]:
                - /url: /alberta/calgary/calgary/yorkville/ripley-end/38-yorkville-drive-sw
                - img "Ripley End townhome model with prairie elevation. 4 large windows sits above porch with 1 large window to the right side of door." [ref=e200]
              - link "38 Yorkville Drive SW Ripley End Floorplan | Attached 1,469 Sq. Ft.3 Beds2 Baths 1 Half Bath2 Car Garage $472,990" [ref=e202]:
                - /url: /alberta/calgary/calgary/yorkville/ripley-end/38-yorkville-drive-sw
                - generic [ref=e203]: 38 Yorkville Drive SW
                - generic [ref=e204]: Ripley End Floorplan | Attached
                - generic [ref=e207]:
                  - paragraph [ref=e209]: 1,469 Sq. Ft.|3 Beds|2 Baths
                  - paragraph [ref=e211]: 1 Half Bath|2 Car Garage
                  - paragraph [ref=e213]: $472,990
              - button "Mark as favorite" [ref=e214] [cursor=pointer]:
                - img "Favorite Icon" [ref=e215]
          - generic [ref=e217]:
            - link "View all" [ref=e218] [cursor=pointer]:
              - /url: /search?productType=qmi&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
              - generic [ref=e219]: View all
            - paragraph [ref=e220]: Showing 1 of 1 quick move-in homes
      - generic [ref=e224]:
        - generic [ref=e226]:
          - generic [ref=e228]:
            - heading "Mattamy Store" [level=3] [ref=e229]
            - generic [ref=e231]:
              - generic [ref=e232]:
                - img [ref=e234]
                - link "Directions to 19515 Sheriff King Street SW Calgary, AB T2X 0T9. Opens in google maps." [ref=e237]:
                  - /url: https://www.google.com/maps/place/Mattamy+Homes+-+Yorkville/@50.8764291,-114.073834,17z/data=!3m1!4b1!4m6!3m5!1s0x537175ed93d2f151:0x403a433574372d94!8m2!3d50.8764257!4d-114.0712591!16s%2Fg%2F11gf31szvt?entry=ttu&g_ep=EgoyMDI1MDIyNC4wIKXMDSoASAFQAw%3D%3D
                  - text: Directions
              - generic [ref=e238]:
                - img [ref=e240]
                - link "Call to 403-471-1538" [ref=e242]:
                  - /url: tel:403-471-1538
                  - text: Call
          - generic [ref=e243]:
            - heading "Hours" [level=3] [ref=e244]
            - generic [ref=e245]:
              - img [ref=e247]
              - generic [ref=e250]:
                - paragraph [ref=e251] [cursor=pointer]: Open Now - Closes at 8:00pm
                - button "Show Schedule" [ref=e252] [cursor=pointer]:
                  - img [ref=e253]
        - generic [ref=e256]:
          - generic [ref=e257]:
            - heading "Sign Up For Community Updates" [level=3] [ref=e258]
            - generic [ref=e260]: Required fields are marked with *
            - separator [ref=e261]
          - group [ref=e262]:
            - generic [ref=e263]:
              - textbox [ref=e264]
              - textbox "company" [ref=e265]:
                - /placeholder: ""
              - generic [ref=e266]:
                - generic [ref=e267]: First name *
                - textbox "First name" [ref=e269]:
                  - /placeholder: ""
              - generic [ref=e270]:
                - generic [ref=e271]: Last name *
                - textbox "Last name" [ref=e273]:
                  - /placeholder: ""
              - generic [ref=e274]:
                - generic [ref=e275]: Email *
                - textbox "Email" [ref=e277]:
                  - /placeholder: ""
              - generic [ref=e278]:
                - generic [ref=e279]: Country of Residence *
                - generic [ref=e280]:
                  - combobox "Country of Residence" [ref=e281] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "Canada"
                    - option "United States"
                    - option "Other"
                  - generic:
                    - img
              - generic [ref=e282]:
                - generic [ref=e283]: Zip/Postal Code *
                - textbox "Zip/Postal Code" [ref=e285]:
                  - /placeholder: ""
              - generic [ref=e286]:
                - generic [ref=e287]: Phone number
                - textbox "Phone number" [ref=e289]:
                  - /placeholder: ""
              - generic [ref=e290]:
                - generic [ref=e291]: When do you want to move into your home?
                - generic [ref=e292]:
                  - combobox "When do you want to move into your home?" [ref=e293] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "0-3 Months"
                    - option "3-6 Months"
                    - option "6-12 Months"
                    - option "12+ Months"
                  - generic:
                    - img
              - generic [ref=e294]:
                - generic [ref=e295]: How many bedrooms do you need?
                - generic [ref=e296]:
                  - combobox "How many bedrooms do you need?" [ref=e297] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "1"
                    - option "2"
                    - option "3"
                    - option "4"
                    - option "5+"
                  - generic:
                    - img
              - generic [ref=e298]:
                - generic [ref=e299]: What is your budget?
                - generic [ref=e300]:
                  - combobox "What is your budget?" [ref=e301] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "$200,000 - $299,000"
                    - option "$300,000 - $399,000"
                    - option "$400,000 - $499,000"
                    - option "$500,000 - $599,000"
                    - option "$600,000 - $699,000"
                    - option "$700,000 - $799,000"
                    - option "$800,000 - $899,000"
                    - option "$900,000 - $999,000"
                    - option "$1M - $1.25M"
                    - option "$1.25M - $1.5M"
                    - option "$1.5M - $2M"
                    - option "$2M+"
                  - generic:
                    - img
              - generic [ref=e303] [cursor=pointer]:
                - checkbox "I am a Real Estate Agent" [ref=e304]
                - generic [ref=e305]: I am a Real Estate Agent
              - generic [ref=e307] [cursor=pointer]:
                - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Policy ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Policy , SMS Privacy Policy , SMS Terms of Service , and/or Contact Us ." [ref=e308]'
                - generic [ref=e309]:
                  - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                  - link "SMS Privacy Policy" [ref=e310]:
                    - /url: /sms-privacy-policy
                  - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                  - link "Privacy Policy" [ref=e311]:
                    - /url: /privacy-policy
                  - text: ","
                  - link "SMS Privacy Policy" [ref=e312]:
                    - /url: /sms-privacy-policy
                  - text: ","
                  - link "SMS Terms of Service" [ref=e313]:
                    - /url: /sms-terms-of-service
                  - text: ", and/or"
                  - link "Contact Us" [ref=e314]:
                    - /url: /contact-us
                  - text: .
              - button "SUBMIT" [ref=e316] [cursor=pointer]
      - generic [ref=e319]:
        - generic [ref=e320] [cursor=pointer]:
          - generic [ref=e321]:
            - generic [ref=e322]: New home rebates available!
            - img "Click Here New home rebates available!" [ref=e324]
          - button "Get Rebate Estimate" [ref=e325]:
            - generic [ref=e326]: Get Rebate Estimate
        - button "x" [ref=e327] [cursor=pointer]
      - generic [ref=e328]:
        - generic [ref=e330]: Brinkley II
        - generic [ref=e331]:
          - link [ref=e332] [cursor=pointer]:
            - generic [ref=e333]: Contact Us
          - link [ref=e334] [cursor=pointer]:
            - generic [ref=e335]: STAY UPDATED
      - button "View promotions" [ref=e337] [cursor=pointer]:
        - generic [ref=e338]: View promotions
        - img [ref=e339]
    - contentinfo "footer" [ref=e341]:
      - generic [ref=e343]:
        - generic [ref=e344]:
          - generic [ref=e345]:
            - heading "Explore" [level=2] [ref=e346]
            - list [ref=e348]:
              - listitem [ref=e349]:
                - link "Mattamy Homes USA" [ref=e350]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e351]:
                - link "Mattamy Homes Canada" [ref=e352]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e353]:
                - link "Design Studio" [ref=e354]:
                  - /url: /design-studio
              - listitem [ref=e355]:
                - link "Customer Care" [ref=e356]:
                  - /url: /customer-care
          - generic [ref=e358]:
            - heading "About Mattamy" [level=2] [ref=e359]
            - list [ref=e361]:
              - listitem [ref=e362]:
                - link "About Us" [ref=e363]:
                  - /url: /about/about-mattamy
              - listitem [ref=e364]:
                - link "Contact Us" [ref=e365]:
                  - /url: /contact
              - listitem [ref=e366]:
                - link "Careers" [ref=e367]:
                  - /url: /about/careers
              - listitem [ref=e368]:
                - link "Media and Investor Relations" [ref=e369]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e371]:
            - heading "Connect With Us" [level=2] [ref=e372]
            - generic [ref=e374]:
              - link "Facebook (opens in a new tab)" [ref=e375]:
                - /url: fb://profile/MattamyHomes
                - img [ref=e376]
              - link "Instagram (opens in a new tab)" [ref=e378]:
                - /url: instagram://user?username=mattamyhomes
                - img [ref=e379]
              - link "Youtube (opens in a new tab)" [ref=e381]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e382]
              - link "Pinterest (opens in a new tab)" [ref=e384]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e385]
              - link "Linkedin (opens in a new tab)" [ref=e387]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e388]
        - generic [ref=e391]:
          - paragraph [ref=e392]:
            - link "Accessibility" [ref=e393]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e394]: "|"
            - button "Cookie Settings" [ref=e395] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e396]: "|"
            - link "Legal Disclaimers" [ref=e397]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e398]: "|"
            - link "Privacy Notice" [ref=e399]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e400]: "|"
            - link "Terms and Conditions" [ref=e401]:
              - /url: /terms-and-conditions
          - paragraph [ref=e402]: ©2026 Mattamy Homes
```

# Test source

```ts
  97  |       .first();
  98  |     this.closeModalBtn = page
  99  |       .locator('.ReactModal__Content, [role="dialog"]')
  100 |       .locator('button[aria-label="Close"], button:has-text("Close"), button:has-text("CLOSE")')
  101 |       .first();
  102 |     this.uTourTitle = page.getByRole('heading', { name: /Self-guided tours available/i });
  103 |     this.uTourSection = page
  104 |       .locator('section')
  105 |       .filter({
  106 |         has: this.uTourTitle,
  107 |       })
  108 |       .first();
  109 |     this.uTourCta = this.uTourSection
  110 |       .locator('a[href*="utourhomes.com/visitor"]')
  111 |       .filter({ hasText: /Schedule a Self-Guided Tour/i })
  112 |       .first();
  113 |     this.interactiveFloorPlanSection = this.getSectionByHeading(
  114 |       /Interactive Floorplan|Floor Plan/i,
  115 |     );
  116 |     this.communitySitemapSection = this.getSectionByHeading(/Explore the community/i);
  117 |     this.homeDesignDetailsSection = this.getSectionByHeading(/Home Design Details/i);
  118 |     this.homeFeaturesSection = this.getSectionByHeading(/Home Features/i);
  119 |     // The heading varies by page (e.g. USA uses "New Home Gallery", Calgary "Mattamy Store"), so match every variant.
  120 |     this.salesOfficeSection = page
  121 |       .locator('section')
  122 |       .filter({
  123 |         has: page.getByRole('heading', {
  124 |           name: SALES_OFFICE_HEADING,
  125 |         }),
  126 |       })
  127 |       .first();
  128 |     this.relatedQmiSection = this.getSectionByHeading(/Quick Move-In Homes ready when you are/i);
  129 |     this.relatedQmiCards = this.relatedQmiSection.locator('a[href*="/"][href*="-"]').filter({
  130 |       hasText: /Beds|Baths|Garage|Sq\.?\s*Ft\./i,
  131 |     });
  132 |     this.successDialogModal = page.locator('.ReactModal__Content');
  133 |   }
  134 | 
  135 |   /** The visible quick move-in lead forms that have a submit button. */
  136 |   private get leadFormDialogOrSidebar(): Locator {
  137 |     return (
  138 |       this.page
  139 |         .locator(
  140 |           '#ModalForm:visible, [id*="ModalForm"]:visible, .ReactModal__Content:visible, [role="dialog"]:visible, aside:visible, [class*="drawer" i]:visible, [class*="sidebar" i]:visible',
  141 |         )
  142 |         // A submit button marks a lead form; matched by CSS, not role, since the promotion popup
  143 |         // aria-hides the page. and() excludes that overlay (hasNot only checks descendants).
  144 |         .filter({ has: this.page.locator(SUBMIT_BUTTON_SELECTOR) })
  145 |         .and(
  146 |           this.page.locator(
  147 |             ':not([aria-label*="promotion" i]):not([aria-label*="notification" i])',
  148 |           ),
  149 |         )
  150 |     );
  151 |   }
  152 | 
  153 |   /** The thank-you message shown after the form is submitted. */
  154 |   private get formSuccessMessage(): Locator {
  155 |     return this.page.getByText(/Thank you for your interest in Mattamy Homes/i).last();
  156 |   }
  157 | 
  158 |   // Navigation and Page Load
  159 | 
  160 |   /** Checks the quick move-in page loaded with its heading and breadcrumb. */
  161 |   async verifyPageLoaded(): Promise<void> {
  162 |     await this.step('Verify QMI detail page loaded', async () => {
  163 |       await expect(this.heading).toBeVisible({
  164 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  165 |       });
  166 |       await expect(this.breadcrumb).toBeVisible();
  167 |     });
  168 |   }
  169 | 
  170 |   // Search Result Validation
  171 | 
  172 |   /** Checks a search from the home page lands on the right quick move-in home. */
  173 |   async verifySearchByQMI(expectedAddress: string): Promise<void> {
  174 |     await this.step(`Verify QMI search redirects to '${expectedAddress}'`, async () => {
  175 |       await this.waitForPageReady();
  176 |       await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
  177 |       const reachedQmiUrl = await this.page
  178 |         .waitForURL(QMIPage.QMI_URL_PATTERN, { timeout: 60_000 })
  179 |         .then(() => true)
  180 |         .catch(() => QMIPage.QMI_URL_PATTERN.test(this.page.url()));
  181 | 
  182 |       if (!reachedQmiUrl) {
  183 |         await this.reportValue(
  184 |           'QMI URL did not stabilize after search; navigating directly to configured QMI path',
  185 |         );
  186 |         await this.page.goto(this.buildFullUrl(location.qmiPath), {
  187 |           waitUntil: 'domcontentloaded',
  188 |           timeout: 90_000,
  189 |         });
  190 |         await this.waitForPageReady();
  191 |         await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
  192 |       }
  193 | 
  194 |       await expect(this.heading).toBeVisible({
  195 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  196 |       });
> 197 |       await expect(this.heading).toContainText(new RegExp(escapeRegex(expectedAddress), 'i'));
      |                                  ^ Error: expect(locator).toContainText(expected) failed
  198 |     });
  199 |   }
  200 | 
  201 |   /** Checks the URL path matches the configured quick move-in home exactly. */
  202 |   async verifyExactQmiUrl(): Promise<void> {
  203 |     await this.step('Verify QMI URL path matches configured path', async () => {
  204 |       const currentPath = new URL(this.page.url()).pathname;
  205 |       expect(currentPath).toBe(location.qmiPath);
  206 |     });
  207 |   }
  208 | 
  209 |   // Hero and Summary
  210 | 
  211 |   /** Checks the hero shows the heading, address and summary stats. */
  212 |   async verifyHeroSection(): Promise<void> {
  213 |     await this.step('Verify QMI hero section, heading & stats', async () => {
  214 |       await expect(this.heroSection).toBeVisible({
  215 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  216 |       });
  217 |       await expect(this.heading).toBeVisible({
  218 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  219 |       });
  220 |       await expect(this.heading).toContainText(new RegExp(escapeRegex(location.qmiAddress), 'i'), {
  221 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  222 |       });
  223 |       await expect(this.propertyStats).toBeVisible();
  224 |     });
  225 |   }
  226 | 
  227 |   /** Checks the breadcrumb is visible. */
  228 |   async verifyBreadcrumb(): Promise<void> {
  229 |     await this.step('Verify breadcrumb is visible', async () => {
  230 |       await expect(this.breadcrumb).toBeVisible();
  231 |     });
  232 |   }
  233 | 
  234 |   /** Checks the hero lists beds, baths, garage or half bath, square footage and price. */
  235 |   async verifyHeroHomeFacts(): Promise<void> {
  236 |     await this.step('Verify hero home facts (beds, baths, sq.ft., price)', async () => {
  237 |       await expect(this.heroDetails).toBeVisible({
  238 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  239 |       });
  240 |       await expect(this.heroDetails).toContainText(/\d+\s+Beds?/i);
  241 |       await expect(this.heroDetails).toContainText(/\d+\s+Baths?/i);
  242 |       await expect(this.heroDetails).toContainText(/Half Bath|Garage/i);
  243 |       await expect(this.heroDetails).toContainText(/[\d,]+\s+Sq\.?\s*Ft\.?/i);
  244 |       await expect(this.heroDetails).toContainText(/\$[\d,]+/);
  245 |     });
  246 |   }
  247 | 
  248 |   // Price and CTA
  249 | 
  250 |   /** Checks the price and the Get Information CTA are visible. */
  251 |   async verifyPriceOrCTA(): Promise<void> {
  252 |     await this.step('Verify price section & Get Information CTA', async () => {
  253 |       await expect(this.priceSection.first()).toBeVisible();
  254 |       await expect(this.getInformationCta).toBeVisible();
  255 |     });
  256 |   }
  257 | 
  258 |   /** Checks the Get Information CTA opens the side modal form. */
  259 |   async verifyGetInformationCtaOpensLeadForm(): Promise<void> {
  260 |     await this.step('Verify Get Information CTA opens lead form', async () => {
  261 |       const form = await this.openGetInformationLeadForm('QMI Get Information side modal form');
  262 | 
  263 |       if (!form) {
  264 |         return;
  265 |       }
  266 | 
  267 |       await expect(form, 'QMI Get Information side modal form should be visible').toBeVisible({
  268 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  269 |       });
  270 |     });
  271 |   }
  272 | 
  273 |   // Gallery
  274 | 
  275 |   /** Checks the gallery shows an image and its navigation buttons work. */
  276 |   async verifyGallery(): Promise<void> {
  277 |     await this.step('Verify gallery & navigation buttons', async () => {
  278 |       await expect(this.gallerySection.first()).toBeVisible();
  279 |       await clickIfVisible(this.nextGalleryBtn);
  280 |       await clickIfVisible(this.prevGalleryBtn);
  281 |     });
  282 |   }
  283 | 
  284 |   // Floor Plan and Community Map
  285 | 
  286 |   /** Checks the floor plan section is visible. */
  287 |   async verifyFloorPlan(): Promise<void> {
  288 |     await this.step('Verify floor plan section when available', async () => {
  289 |       const floorPlanSection = (await isLocatorVisible(this.interactiveFloorPlanSection))
  290 |         ? this.interactiveFloorPlanSection
  291 |         : this.floorPlanSection;
  292 | 
  293 |       if (await isLocatorVisible(floorPlanSection)) {
  294 |         await floorPlanSection.scrollIntoViewIfNeeded();
  295 |         await expect(floorPlanSection).toBeVisible();
  296 |       }
  297 |     });
```