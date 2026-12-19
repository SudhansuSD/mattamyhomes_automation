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
    4 × locator resolved to <h1 class="TitleDetailsBlock__Heading-sc-1rr2dxz-1 cZsLzR flex text-3xl font-bold font-trade-gothic-20 leading-tiny mt-1 text-mattamy-blue ">…</h1>
      - unexpected value "Brinkley II"
    - found locator('#iAtlasChat:visible').first(), intercepting action to run the handler
    - locator handler has finished
    - interception handler has finished, continuing
    14 × locator resolved to <h1 class="TitleDetailsBlock__Heading-sc-1rr2dxz-1 cZsLzR flex text-3xl font-bold font-trade-gothic-20 leading-tiny mt-1 text-mattamy-blue ">…</h1>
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
            - generic [ref=f19e3] [cursor=pointer]:
              - img [ref=f19e4]
              - generic [ref=f19e5]:
                - generic [ref=f19e6]: CLICK TO EXPLORE
                - generic [ref=f19e7]:
                  - img [ref=f19e8]
                  - img [ref=f19e9]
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
          - heading "Explore available floorplans" [level=2] [ref=e185]
          - generic [ref=e186]: Take a look at the variety of plans this community offers.
        - generic [ref=e188]:
          - generic [ref=e189]:
            - paragraph [ref=e192]: Staged Home to Tour
            - generic [ref=e194]:
              - link "2 story Craftsman style townhomes with light yellow and light grey exterior, dark roof, many windows, white trim, front porches, blue outline of 3rd home from right" [ref=e197]:
                - /url: /alberta/calgary/calgary/yorkville/brooke
                - img "2 story Craftsman style townhomes with light yellow and light grey exterior, dark roof, many windows, white trim, front porches, blue outline of 3rd home from right" [ref=e200]
              - link "Brooke Attached 1,342 Sq. Ft.3 Beds2 Baths 1 Half Bath2 Car Garage Starting From $469,990" [ref=e202]:
                - /url: /alberta/calgary/calgary/yorkville/brooke
                - generic [ref=e203]: Brooke
                - generic [ref=e204]: Attached
                - generic [ref=e207]:
                  - paragraph [ref=e209]: 1,342 Sq. Ft.|3 Beds|2 Baths
                  - paragraph [ref=e211]: 1 Half Bath|2 Car Garage
                  - paragraph [ref=e213]: Starting From $469,990
              - button "Mark as favorite" [ref=e214] [cursor=pointer]:
                - img "Favorite Icon" [ref=e215]
          - generic [ref=e219]:
            - link "Fisher townhome model with prairie elevation. 1 large windows sits above porch with 4 medium sized window to the left side." [ref=e222]:
              - /url: /alberta/calgary/calgary/yorkville/fisher
              - img "Fisher townhome model with prairie elevation. 1 large windows sits above porch with 4 medium sized window to the left side." [ref=e225]
            - link "Fisher Attached 1,380 Sq. Ft.3 Beds2 Baths 1 Half Bath2 Car Garage Starting From $474,990" [ref=e227]:
              - /url: /alberta/calgary/calgary/yorkville/fisher
              - generic [ref=e228]: Fisher
              - generic [ref=e229]: Attached
              - generic [ref=e232]:
                - paragraph [ref=e234]: 1,380 Sq. Ft.|3 Beds|2 Baths
                - paragraph [ref=e236]: 1 Half Bath|2 Car Garage
                - paragraph [ref=e238]: Starting From $474,990
            - button "Mark as favorite" [ref=e239] [cursor=pointer]:
              - img "Favorite Icon" [ref=e240]
          - generic [ref=e244]:
            - link "Alberta Richmond RLT Render - End Unit" [ref=e247]:
              - /url: /alberta/calgary/calgary/yorkville/richmond
              - img "Alberta Richmond RLT Render - End Unit" [ref=e250]
            - link "Richmond Townhome 1,429 Sq. Ft.4 Beds2 Baths 1 Half Bath2 Car Garage Starting From $498,990" [ref=e252]:
              - /url: /alberta/calgary/calgary/yorkville/richmond
              - generic [ref=e253]: Richmond
              - generic [ref=e254]: Townhome
              - generic [ref=e257]:
                - paragraph [ref=e259]: 1,429 Sq. Ft.|4 Beds|2 Baths
                - paragraph [ref=e261]: 1 Half Bath|2 Car Garage
                - paragraph [ref=e263]: Starting From $498,990
            - button "Mark as favorite" [ref=e264] [cursor=pointer]:
              - img "Favorite Icon" [ref=e265]
          - generic [ref=e269]:
            - link "Hampton End Exterior Render" [ref=e272]:
              - /url: /alberta/calgary/calgary/yorkville/hampton-end
              - img "Hampton End Exterior Render" [ref=e275]
            - link "Hampton End Attached 1,373-1,374 Sq. Ft.3 Beds2 Baths 1 Half Bath2 Car Garage Starting From $499,990" [ref=e277]:
              - /url: /alberta/calgary/calgary/yorkville/hampton-end
              - generic [ref=e278]: Hampton End
              - generic [ref=e279]: Attached
              - generic [ref=e282]:
                - paragraph [ref=e284]: 1,373-1,374 Sq. Ft.|3 Beds|2 Baths
                - paragraph [ref=e286]: 1 Half Bath|2 Car Garage
                - paragraph [ref=e288]: Starting From $499,990
            - button "Mark as favorite" [ref=e289] [cursor=pointer]:
              - img "Favorite Icon" [ref=e290]
          - button "SHOW MORE" [ref=e292] [cursor=pointer]:
            - paragraph [ref=e294]: SHOW MORE
          - generic [ref=e295]:
            - link "View all" [ref=e296] [cursor=pointer]:
              - /url: /search?productType=plan&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
              - generic [ref=e297]: View all
            - paragraph [ref=e298]: Showing 4 of 25 floorplans
      - generic [ref=e302]:
        - generic [ref=e304]:
          - generic [ref=e306]:
            - heading "Mattamy Store" [level=3] [ref=e307]
            - generic [ref=e309]:
              - generic [ref=e310]:
                - img [ref=e312]
                - link "Directions to 19515 Sheriff King Street SW Calgary, AB T2X 0T9. Opens in google maps." [ref=e315]:
                  - /url: https://www.google.com/maps/place/Mattamy+Homes+-+Yorkville/@50.8764291,-114.073834,17z/data=!3m1!4b1!4m6!3m5!1s0x537175ed93d2f151:0x403a433574372d94!8m2!3d50.8764257!4d-114.0712591!16s%2Fg%2F11gf31szvt?entry=ttu&g_ep=EgoyMDI1MDIyNC4wIKXMDSoASAFQAw%3D%3D
                  - text: Directions
              - generic [ref=e316]:
                - img [ref=e318]
                - link "Call to 403-471-1538" [ref=e320]:
                  - /url: tel:403-471-1538
                  - text: Call
          - generic [ref=e321]:
            - heading "Hours" [level=3] [ref=e322]
            - generic [ref=e323]:
              - img [ref=e325]
              - generic [ref=e328]:
                - paragraph [ref=e329] [cursor=pointer]: Closed Now
                - button "Show Schedule" [ref=e330] [cursor=pointer]:
                  - img [ref=e331]
        - generic [ref=e334]:
          - generic [ref=e335]:
            - heading "Sign Up For Community Updates" [level=3] [ref=e336]
            - generic [ref=e338]: Required fields are marked with *
            - separator [ref=e339]
          - group [ref=e340]:
            - generic [ref=e341]:
              - textbox [ref=e342]
              - textbox "company" [ref=e343]:
                - /placeholder: ""
              - generic [ref=e344]:
                - generic [ref=e345]: First name *
                - textbox "First name" [ref=e347]:
                  - /placeholder: ""
              - generic [ref=e348]:
                - generic [ref=e349]: Last name *
                - textbox "Last name" [ref=e351]:
                  - /placeholder: ""
              - generic [ref=e352]:
                - generic [ref=e353]: Email *
                - textbox "Email" [ref=e355]:
                  - /placeholder: ""
              - generic [ref=e356]:
                - generic [ref=e357]: Country of Residence *
                - generic [ref=e358]:
                  - combobox "Country of Residence" [ref=e359] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "Canada"
                    - option "United States"
                    - option "Other"
                  - generic:
                    - img
              - generic [ref=e360]:
                - generic [ref=e361]: Zip/Postal Code *
                - textbox "Zip/Postal Code" [ref=e363]:
                  - /placeholder: ""
              - generic [ref=e364]:
                - generic [ref=e365]: Phone number
                - textbox "Phone number" [ref=e367]:
                  - /placeholder: ""
              - generic [ref=e368]:
                - generic [ref=e369]: When do you want to move into your home?
                - generic [ref=e370]:
                  - combobox "When do you want to move into your home?" [ref=e371] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "0-3 Months"
                    - option "3-6 Months"
                    - option "6-12 Months"
                    - option "12+ Months"
                  - generic:
                    - img
              - generic [ref=e372]:
                - generic [ref=e373]: How many bedrooms do you need?
                - generic [ref=e374]:
                  - combobox "How many bedrooms do you need?" [ref=e375] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "1"
                    - option "2"
                    - option "3"
                    - option "4"
                    - option "5+"
                  - generic:
                    - img
              - generic [ref=e376]:
                - generic [ref=e377]: What is your budget?
                - generic [ref=e378]:
                  - combobox "What is your budget?" [ref=e379] [cursor=pointer]:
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
              - generic [ref=e381] [cursor=pointer]:
                - checkbox "I am a Real Estate Agent" [ref=e382]
                - generic [ref=e383]: I am a Real Estate Agent
              - generic [ref=e385] [cursor=pointer]:
                - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Notice ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Notice , SMS Privacy Notice , SMS Terms of Service , and/or Contact Us ." [ref=e386]'
                - generic [ref=e387]:
                  - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                  - link "SMS Privacy Notice" [ref=e388]:
                    - /url: /sms-privacy-policy
                  - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                  - link "Privacy Notice" [ref=e389]:
                    - /url: /privacy-policy
                  - text: ","
                  - link "SMS Privacy Notice" [ref=e390]:
                    - /url: /sms-privacy-policy
                  - text: ","
                  - link "SMS Terms of Service" [ref=e391]:
                    - /url: /sms-terms-of-service
                  - text: ", and/or"
                  - link "Contact Us" [ref=e392]:
                    - /url: /contact-us
                  - text: .
              - button "SUBMIT" [ref=e394] [cursor=pointer]
      - generic [ref=e397]:
        - generic [ref=e398] [cursor=pointer]:
          - generic [ref=e399]:
            - generic [ref=e400]: New home rebates available!
            - img "Click Here New home rebates available!" [ref=e402]
          - button "Get Rebate Estimate" [ref=e403]:
            - generic [ref=e404]: Get Rebate Estimate
        - button "x" [ref=e405] [cursor=pointer]
      - generic [ref=e406]:
        - generic [ref=e408]: Brinkley II
        - generic [ref=e409]:
          - link [ref=e410] [cursor=pointer]:
            - generic [ref=e411]: Contact Us
          - link [ref=e412] [cursor=pointer]:
            - generic [ref=e413]: STAY UPDATED
      - button "View promotions" [ref=e415] [cursor=pointer]:
        - generic [ref=e416]: View promotions
        - img [ref=e417]
    - contentinfo "footer" [ref=e419]:
      - generic [ref=e421]:
        - generic [ref=e422]:
          - generic [ref=e423]:
            - heading "Explore" [level=2] [ref=e424]
            - list [ref=e426]:
              - listitem [ref=e427]:
                - link "Mattamy Homes USA" [ref=e428]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e429]:
                - link "Mattamy Homes Canada" [ref=e430]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e431]:
                - link "Design Studio" [ref=e432]:
                  - /url: /design-studio
              - listitem [ref=e433]:
                - link "Customer Care" [ref=e434]:
                  - /url: /customer-care
          - generic [ref=e436]:
            - heading "About Mattamy" [level=2] [ref=e437]
            - list [ref=e439]:
              - listitem [ref=e440]:
                - link "About Us" [ref=e441]:
                  - /url: /about/about-mattamy
              - listitem [ref=e442]:
                - link "Contact Us" [ref=e443]:
                  - /url: /contact
              - listitem [ref=e444]:
                - link "Careers" [ref=e445]:
                  - /url: /about/careers
              - listitem [ref=e446]:
                - link "Media and Investor Relations" [ref=e447]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e449]:
            - heading "Connect With Us" [level=2] [ref=e450]
            - generic [ref=e452]:
              - link "Facebook (opens in a new tab)" [ref=e453]:
                - /url: fb://profile/MattamyHomes
                - img [ref=e454]
              - link "Instagram (opens in a new tab)" [ref=e456]:
                - /url: instagram://user?username=mattamyhomes
                - img [ref=e457]
              - link "Youtube (opens in a new tab)" [ref=e459]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e460]
              - link "Pinterest (opens in a new tab)" [ref=e462]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e463]
              - link "Linkedin (opens in a new tab)" [ref=e465]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e466]
        - generic [ref=e469]:
          - paragraph [ref=e470]:
            - link "Accessibility" [ref=e471]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e472]: "|"
            - button "Cookie Settings" [ref=e473] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e474]: "|"
            - link "Legal Disclaimers" [ref=e475]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e476]: "|"
            - link "Privacy Notice" [ref=e477]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e478]: "|"
            - link "Terms and Conditions" [ref=e479]:
              - /url: /terms-and-conditions
          - paragraph [ref=e480]: ©2026 Mattamy Homes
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