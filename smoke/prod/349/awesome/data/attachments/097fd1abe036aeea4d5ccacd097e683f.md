# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: promoPage.spec.ts >> Promo Page Tests - CAN >> Promo Page Validation >> @smoke @regression @promo | CAN | Validate promo page content and form fields
- Location: tests/promoPage.spec.ts:41:9

# Error details

```
Error: Promo form title should be visible

expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /Request more information/i })
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Promo form title should be visible with timeout 30000ms
  - waiting for getByRole('heading', { name: /Request more information/i })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic:
    - link "Skip to main content" [ref=e2] [cursor=pointer]
    - link "Skip to footer" [ref=e3] [cursor=pointer]
  - generic [ref=e5]:
    - banner [ref=e7]:
      - generic [ref=e8]:
        - link "Mattamy logo. Go to HomePage" [ref=e9] [cursor=pointer]:
          - /url: /
          - figure [ref=e10]:
            - img "Mattamy logo" [ref=e11]
        - navigation [ref=e12]:
          - generic [ref=e13]:
            - button "Find Your Dream Home" [ref=e15] [cursor=pointer]:
              - paragraph [ref=e16]:
                - text: Find Your Dream Home
                - img [ref=e17]
            - generic:
              - generic:
                - generic:
                  - generic:
                    - button:
                      - generic:
                        - text: Alberta
                        - generic:
                          - img
                  - generic:
                    - button:
                      - menuitem:
                        - text: Calgary
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Edmonton
                        - generic:
                          - img
                - generic:
                  - generic:
                    - button:
                      - generic:
                        - text: Ontario
                        - generic:
                          - img
                  - generic:
                    - button:
                      - menuitem:
                        - text: Greater Toronto Area
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Kitchener-Waterloo-Guelph
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Ottawa
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Simcoe
                        - generic:
                          - img
          - link "Sustainability" [ref=e20] [cursor=pointer]:
            - /url: /about/sustainability
            - paragraph [ref=e21]: Sustainability
          - button "Resources" [ref=e24] [cursor=pointer]:
            - paragraph [ref=e25]:
              - text: Resources
              - img [ref=e26]
          - link "Customer Care" [ref=e29] [cursor=pointer]:
            - /url: /customer-care
            - paragraph [ref=e30]: Customer Care
          - button "About" [ref=e33] [cursor=pointer]:
            - paragraph [ref=e34]:
              - text: About
              - img [ref=e35]
          - link "Contact Us" [ref=e38] [cursor=pointer]:
            - /url: /contact
            - paragraph [ref=e39]: Contact Us
        - generic [ref=e40]:
          - button "Go to Favorites Page" [ref=e41] [cursor=pointer]:
            - img "Favorite Icon" [ref=e42]
          - button "Select your country. CANADA country is selected" [ref=e47] [cursor=pointer]:
            - generic [ref=e49]: CANADA
            - img [ref=e51]
    - link "Navigate to Top." [ref=e53] [cursor=pointer]:
      - img [ref=e54]
    - main [ref=e56]:
      - generic [ref=e62]:
        - img "Quick move In" [ref=e64]
        - generic [ref=e65]:
          - heading "Design-Curated, Warranty-Covered & Ready Fast" [level=2] [ref=e66]
          - paragraph [ref=e67]: Discover Quick Move-In homes in Calgary with Mattamy, where quick availability meets outstanding quality and stylish, turn-key designs feature popular upgrades. With select options including varying occupancy dates, design-curated or designed by you, you’re sure to find your perfect fit. Enjoy the peace of mind that comes from full warranties, dedicated customer care and competitive mortgage options, making it easier than ever to own your ideal home in a thoughtfully designed community.
      - generic [ref=e70]:
        - heading "Discover Mattamy Calgary" [level=2] [ref=e71]
        - generic [ref=e72]:
          - link "Discover Mattamy Calgary Explore Communities" [ref=e74] [cursor=pointer]:
            - /url: https://mattamyhomes.com/search?community=All&country=CAN&hideMap=false&homeType=All&metro=Calgary&productType=community
            - generic [ref=e75]: Explore Communities
          - link "Discover Mattamy Calgary Explore Quick Move-in Homes" [ref=e76] [cursor=pointer]:
            - /url: https://mattamyhomes.com/search?community=All&country=CAN&hideMap=false&homeType=All&metro=Calgary&productType=qmi
            - generic [ref=e77]: Explore Quick Move-in Homes
      - generic [ref=e82]:
        - img "Dining room with dining table and white chairs, a sliding glass door, white cabintry, light fixture, paitning on wall" [ref=e87]
        - generic [ref=e90]:
          - heading "Rear Lane Townhomes" [level=2] [ref=e91]
          - generic [ref=e92]: Smartly designed and easy-maintenance, Mattamy Townhomes are perfect for modern living. They combine style, function and affordability in a vibrant community setting.
          - link "View QMI Floorplans" [ref=e94] [cursor=pointer]:
            - /url: https://mattamyhomes.com/search?community=All&country=CAN&hideMap=true&homeType=All&metro=Calgary&productType=qmi&productLine=Urban+Townhome
            - generic [ref=e95]: View QMI Floorplans
      - generic [ref=e100]:
        - img "Living roomwith couch and coffee table attached to dining room with table and chairs. Painting on wall, shelves." [ref=e105]
        - generic [ref=e108]:
          - heading "Duplexes" [level=2] [ref=e109]
          - generic [ref=e110]: Enjoy extra space and privacy with a Duplex home, seamlessly blending the comfort of a detached layout with the ease of connected living.
          - link "View QMI Floorplans" [ref=e112] [cursor=pointer]:
            - /url: https://mattamyhomes.com/search?community=All&country=CAN&hideMap=true&homeType=Attached&metro=Calgary&productType=qmi&productLine=Rear+Lane+Duplex
            - generic [ref=e113]: View QMI Floorplans
      - generic [ref=e118]:
        - img "living room with tv, fire place, couch, coffee table, chairs, wall art, house palnt, side tables wit hlamps, large window" [ref=e123]
        - generic [ref=e126]:
          - heading "Single Family Homes" [level=2] [ref=e127]
          - generic [ref=e128]: Spacious, stylish and built for life’s next chapter, Single Family Homes offer room to grow with the quality and design you’ll love coming home to.
          - link "View QMI Floorplans" [ref=e130] [cursor=pointer]:
            - /url: https://mattamyhomes.com/search?community=All&country=CAN&hideMap=true&homeType=Detached&metro=Calgary&productType=qmi
            - generic [ref=e131]: View QMI Floorplans
      - generic [ref=e133]:
        - generic [ref=e136]: We are ready to help find your dream home and service your needs. Fill out the form below and we'll be in touch, or visit us today.
        - generic [ref=e138]: Required fields are marked with *
        - separator [ref=e139]
        - group [ref=e140]:
          - generic [ref=e141]:
            - textbox [ref=e142]
            - textbox "company" [ref=e143]:
              - /placeholder: ""
            - generic [ref=e144]:
              - generic [ref=e145]: Community of Interest *
              - generic [ref=e146]:
                - combobox "Community of Interest" [ref=e147] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Carrington"
                  - option "Cityscape"
                  - option "Southwinds"
                  - option "Yorkville"
                - generic:
                  - img
            - generic [ref=e148]:
              - generic [ref=e149]: First name *
              - textbox "First name" [ref=e151]:
                - /placeholder: ""
            - generic [ref=e152]:
              - generic [ref=e153]: Last name *
              - textbox "Last name" [ref=e155]:
                - /placeholder: ""
            - generic [ref=e156]:
              - generic [ref=e157]: Email *
              - textbox "Email" [ref=e159]:
                - /placeholder: ""
            - generic [ref=e160]:
              - generic [ref=e161]: Country of Residence *
              - generic [ref=e162]:
                - combobox "Country of Residence" [ref=e163] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Canada"
                  - option "United States"
                  - option "Other"
                - generic:
                  - img
            - generic [ref=e164]:
              - generic [ref=e165]: Zip/Postal Code *
              - textbox "Zip/Postal Code" [ref=e167]:
                - /placeholder: ""
            - generic [ref=e168]:
              - generic [ref=e169]: Phone number
              - textbox "Phone number" [ref=e171]:
                - /placeholder: ""
            - generic [ref=e172]:
              - generic [ref=e173]: When do you want to move into your home?
              - generic [ref=e174]:
                - combobox "When do you want to move into your home?" [ref=e175] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "0-3 Months"
                  - option "3-6 Months"
                  - option "6-12 Months"
                  - option "12+ Months"
                - generic:
                  - img
            - generic [ref=e176]:
              - generic [ref=e177]: How many bedrooms do you need?
              - generic [ref=e178]:
                - combobox "How many bedrooms do you need?" [ref=e179] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "1"
                  - option "2"
                  - option "3"
                  - option "4"
                  - option "5+"
                - generic:
                  - img
            - generic [ref=e180]:
              - generic [ref=e181]: What is your budget?
              - generic [ref=e182]:
                - combobox "What is your budget?" [ref=e183] [cursor=pointer]:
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
            - generic [ref=e185] [cursor=pointer]:
              - checkbox "I am a Real Estate Agent" [ref=e186]
              - generic [ref=e187]: I am a Real Estate Agent
            - generic [ref=e189] [cursor=pointer]:
              - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Notice ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Notice , SMS Privacy Notice , SMS Terms of Service , and/or Contact Us ." [ref=e190]'
              - generic [ref=e191]:
                - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                - link "SMS Privacy Notice" [ref=e192]:
                  - /url: /sms-privacy-policy
                - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                - link "Privacy Notice" [ref=e193]:
                  - /url: /privacy-policy
                - text: ","
                - link "SMS Privacy Notice" [ref=e194]:
                  - /url: /sms-privacy-policy
                - text: ","
                - link "SMS Terms of Service" [ref=e195]:
                  - /url: /sms-terms-of-service
                - text: ", and/or"
                - link "Contact Us" [ref=e196]:
                  - /url: /contact-us
                - text: .
            - button "SUBMIT" [ref=e198] [cursor=pointer]
      - generic [ref=e201]:
        - paragraph [ref=e202]: "¹The Mattamy Homes Mortgage Assistance Program (the “Incentive”) is offered to individual purchasers who: (a) sign an Agreement of Purchase and Sale for an available eligible new build Quick Move-In home in participating Mattamy Homes communities between September 20 - November 2, 2025; (b) obtain and provide to Mattamy Homes within 21 days of signing the Agreement of Purchase and Sale a final mortgage approval letter for an Eligible Mortgage (as defined below) issued by RBC® Royal Bank; and (c) close the purchase of their home, including the funding of their Eligible Mortgage, by no later than January 31, 2026 (individual purchasers who complete these terms are called “Qualified Purchasers”). The Incentive is only applicable to an approved RBC® Royal Bank 3-year, fixed-rate, closed mortgage, up to a maximum mortgage amount of $1,200,000 (an “Eligible Mortgage”). Mattamy Homes will fund an interest rate buy-down on an Eligible Mortgage to reduce the interest rate payable by a Qualified Purchaser to 1.99% (2.018% APR) (the “Incentive Rate”). The Annual Percentage Rate (APR) is based on a new $275,000 mortgage for the applicable term and a 25-year amortization assuming a property valuation fee of $300. This Incentive is non-transferable and is not redeemable for cash or purchase credit. No payout or other compensation for any unused portion of the Incentive will be available to a purchaser in any circumstance. The Incentive may be changed or withdrawn at any time without notice by Mattamy Homes. Participating communities are Carrington, Cityscape, Southwinds, Yorkville, Hearthstone and Stillwater. For full terms and conditions of the Incentive, please speak to a Mattamy Sales Consultant. Speak with your RBC® Mortgage Specialist about applicable terms and conditions relative to your mortgage approval. E.&O.E. ®/™ Trademark(s) of Royal Bank of Canada. RBC and Royal Bank are registered trademarks of Royal Bank of Canada. Used under license. Monthly payments are calculated with a 1.99% (2.018% APR) special rate offer, assumes a 20% down payment, 30-year amortization period, and a 3-year fixed rate closed mortgage. Actual payments may very."
        - paragraph [ref=e203]
      - generic [ref=e204]:
        - generic [ref=e205]:
          - heading "Promotions" [level=2] [ref=e206]
          - paragraph [ref=e207]: View promotions
        - generic [ref=e209]:
          - link "View solar-initiative information." [ref=e212] [cursor=pointer]:
            - /url: /alberta/calgary/promos/solar-initiative
            - generic [ref=e215]:
              - img "Better Living headline, hand on a solar panel cell" [ref=e218]
              - button "View Promotion" [ref=e220]
          - link "View government-rebates information." [ref=e223] [cursor=pointer]:
            - /url: /promos/government-rebates
            - generic [ref=e226]:
              - img "Your Home Buyer Advantage is Here text over two people seated at a dining table with a laptop" [ref=e229]
              - button "View Promotion" [ref=e231]
      - generic [ref=e233]:
        - generic [ref=e236]: We are ready to help find your dream home and service your needs. Fill out the form below and we'll be in touch, or visit us today.
        - generic [ref=e238]: Required fields are marked with *
        - separator [ref=e239]
        - group [ref=e240]:
          - generic [ref=e241]:
            - textbox [ref=e242]
            - textbox "company" [ref=e243]:
              - /placeholder: ""
            - generic [ref=e244]:
              - generic [ref=e245]: Community of Interest *
              - generic [ref=e246]:
                - combobox "Community of Interest" [ref=e247] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Carrington"
                  - option "Cityscape"
                  - option "Southwinds"
                  - option "Yorkville"
                - generic:
                  - img
            - generic [ref=e248]:
              - generic [ref=e249]: First name *
              - textbox "First name" [ref=e251]:
                - /placeholder: ""
            - generic [ref=e252]:
              - generic [ref=e253]: Last name *
              - textbox "Last name" [ref=e255]:
                - /placeholder: ""
            - generic [ref=e256]:
              - generic [ref=e257]: Email *
              - textbox "Email" [ref=e259]:
                - /placeholder: ""
            - generic [ref=e260]:
              - generic [ref=e261]: Country of Residence *
              - generic [ref=e262]:
                - combobox "Country of Residence" [ref=e263] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Canada"
                  - option "United States"
                  - option "Other"
                - generic:
                  - img
            - generic [ref=e264]:
              - generic [ref=e265]: Zip/Postal Code *
              - textbox "Zip/Postal Code" [ref=e267]:
                - /placeholder: ""
            - generic [ref=e268]:
              - generic [ref=e269]: Phone number
              - textbox "Phone number" [ref=e271]:
                - /placeholder: ""
            - generic [ref=e272]:
              - generic [ref=e273]: When do you want to move into your home?
              - generic [ref=e274]:
                - combobox "When do you want to move into your home?" [ref=e275] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "0-3 Months"
                  - option "3-6 Months"
                  - option "6-12 Months"
                  - option "12+ Months"
                - generic:
                  - img
            - generic [ref=e276]:
              - generic [ref=e277]: How many bedrooms do you need?
              - generic [ref=e278]:
                - combobox "How many bedrooms do you need?" [ref=e279] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "1"
                  - option "2"
                  - option "3"
                  - option "4"
                  - option "5+"
                - generic:
                  - img
            - generic [ref=e280]:
              - generic [ref=e281]: What is your budget?
              - generic [ref=e282]:
                - combobox "What is your budget?" [ref=e283] [cursor=pointer]:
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
            - generic [ref=e285] [cursor=pointer]:
              - checkbox "I am a Real Estate Agent" [ref=e286]
              - generic [ref=e287]: I am a Real Estate Agent
            - generic [ref=e289] [cursor=pointer]:
              - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Notice ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Notice , SMS Privacy Notice , SMS Terms of Service , and/or Contact Us ." [ref=e290]'
              - generic [ref=e291]:
                - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                - link "SMS Privacy Notice" [ref=e292]:
                  - /url: /sms-privacy-policy
                - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                - link "Privacy Notice" [ref=e293]:
                  - /url: /privacy-policy
                - text: ","
                - link "SMS Privacy Notice" [ref=e294]:
                  - /url: /sms-privacy-policy
                - text: ","
                - link "SMS Terms of Service" [ref=e295]:
                  - /url: /sms-terms-of-service
                - text: ", and/or"
                - link "Contact Us" [ref=e296]:
                  - /url: /contact-us
                - text: .
            - button "SUBMIT" [ref=e298] [cursor=pointer]
      - generic [ref=e301] [cursor=pointer]:
        - button "New home rebates available!" [ref=e302]:
          - generic [ref=e304]:
            - img "Click Here New home rebates available!" [ref=e307]
            - generic [ref=e310]: click here
        - generic [ref=e311]: "1"
        - img [ref=e313]
      - button "View promotions" [ref=e316] [cursor=pointer]:
        - generic [ref=e317]: View promotions
        - img [ref=e318]
    - contentinfo "footer" [ref=e320]:
      - generic [ref=e322]:
        - generic [ref=e323]:
          - generic [ref=e324]:
            - heading "Explore" [level=2] [ref=e325]
            - list [ref=e327]:
              - listitem [ref=e328]:
                - link "Mattamy Homes USA" [ref=e329] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e330]:
                - link "Mattamy Homes Canada" [ref=e331] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e332]:
                - link "Design Studio" [ref=e333] [cursor=pointer]:
                  - /url: /design-studio
              - listitem [ref=e334]:
                - link "Customer Care" [ref=e335] [cursor=pointer]:
                  - /url: /customer-care
          - generic [ref=e337]:
            - heading "About Mattamy" [level=2] [ref=e338]
            - list [ref=e340]:
              - listitem [ref=e341]:
                - link "About Us" [ref=e342] [cursor=pointer]:
                  - /url: /about/about-mattamy
              - listitem [ref=e343]:
                - link "Contact Us" [ref=e344] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e345]:
                - link "Careers" [ref=e346] [cursor=pointer]:
                  - /url: /about/careers
              - listitem [ref=e347]:
                - link "Media and Investor Relations" [ref=e348] [cursor=pointer]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e350]:
            - heading "Connect With Us" [level=2] [ref=e351]
            - generic [ref=e353]:
              - link "Facebook (opens in a new tab)" [ref=e354] [cursor=pointer]:
                - /url: https://www.facebook.com/MattamyHomes
                - img [ref=e355]
              - link "Instagram (opens in a new tab)" [ref=e357] [cursor=pointer]:
                - /url: https://www.instagram.com/mattamyhomes/
                - img [ref=e358]
              - link "Youtube (opens in a new tab)" [ref=e360] [cursor=pointer]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e361]
              - link "Pinterest (opens in a new tab)" [ref=e363] [cursor=pointer]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e364]
              - link "Linkedin (opens in a new tab)" [ref=e366] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e367]
        - generic [ref=e370]:
          - paragraph [ref=e371]:
            - link "Accessibility" [ref=e372] [cursor=pointer]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e373]: "|"
            - button "Cookie Settings" [ref=e374] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e375]: "|"
            - link "Legal Disclaimers" [ref=e376] [cursor=pointer]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e377]: "|"
            - link "Privacy Notice" [ref=e378] [cursor=pointer]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e379]: "|"
            - link "Terms and Conditions" [ref=e380] [cursor=pointer]:
              - /url: /terms-and-conditions
          - paragraph [ref=e381]: ©2026 Mattamy Homes
```

# Test source

```ts
  479 |   ): Promise<Locator> {
  480 |     if (candidates.length === 0) {
  481 |       throw new Error(`No self-healing locator candidates provided for ${label}`);
  482 |     }
  483 | 
  484 |     const minimumCount = options.minimumCount ?? 1;
  485 |     const state = options.state ?? 'visible';
  486 |     const timeout = options.timeout ?? 750;
  487 |     const primary = candidates[0];
  488 | 
  489 |     for (const [index, candidate] of candidates.entries()) {
  490 |       const locator = candidate.locator;
  491 |       const count = await locator.count().catch(() => 0);
  492 | 
  493 |       if (count < minimumCount) {
  494 |         continue;
  495 |       }
  496 | 
  497 |       const isUsable = await locator
  498 |         .first()
  499 |         .waitFor({ state, timeout })
  500 |         .then(() => true)
  501 |         .catch(() => false);
  502 | 
  503 |       if (!isUsable) {
  504 |         continue;
  505 |       }
  506 | 
  507 |       if (index > 0) {
  508 |         await reportSelectorDrift(label, primary.selector, candidate.selector);
  509 |       }
  510 | 
  511 |       return locator;
  512 |     }
  513 | 
  514 |     await this.reportValue(
  515 |       `Self-healing fallback not found: ${label}`,
  516 |       `Using primary selector so the test fails normally: ${primary.selector}`,
  517 |     );
  518 | 
  519 |     return primary.locator;
  520 |   }
  521 | 
  522 |   // Shared Assertions
  523 | 
  524 |   /** Checks we actually landed on a page and not about:blank. */
  525 |   protected async assertPageLoaded(label = 'Page should be loaded'): Promise<void> {
  526 |     await test.step(label, async () => {
  527 |       await this.waitForPageReady();
  528 |       await expect(this.page, label).not.toHaveURL(/about:blank/i);
  529 |     });
  530 |   }
  531 | 
  532 |   /** Checks the browser tab title. */
  533 |   protected async assertPageTitle(
  534 |     expectedTitle: string | RegExp,
  535 |     label = 'Page title should match expected value',
  536 |   ): Promise<void> {
  537 |     await test.step(label, async () => {
  538 |       await expect(this.page, label).toHaveTitle(expectedTitle);
  539 |     });
  540 |   }
  541 | 
  542 |   /** Checks the current URL. */
  543 |   protected async assertPageUrl(
  544 |     expectedUrl: string | RegExp,
  545 |     label = 'Page URL should match expected value',
  546 |     timeout = 60_000,
  547 |   ): Promise<void> {
  548 |     await test.step(label, async () => {
  549 |       await expect(this.page, label).toHaveURL(expectedUrl, { timeout });
  550 |     });
  551 |   }
  552 | 
  553 |   /** Checks the current URL contains this fragment. */
  554 |   protected async assertPageUrlContains(
  555 |     expectedUrlPart: string,
  556 |     label = `Page URL should contain: ${expectedUrlPart}`,
  557 |     timeout = 60_000,
  558 |   ): Promise<void> {
  559 |     await this.assertPageUrl(new RegExp(escapeRegex(expectedUrlPart), 'i'), label, timeout);
  560 |   }
  561 | 
  562 |   /** Checks we did not end up on an unexpected URL. */
  563 |   protected async assertPageUrlDoesNotMatch(
  564 |     unexpectedUrl: string | RegExp,
  565 |     label = 'Page URL should not match unexpected value',
  566 |   ): Promise<void> {
  567 |     await test.step(label, async () => {
  568 |       await expect(this.page, label).not.toHaveURL(unexpectedUrl);
  569 |     });
  570 |   }
  571 | 
  572 |   /** Checks an element is visible on screen. */
  573 |   protected async assertVisible(
  574 |     locator: Locator,
  575 |     label = 'Element should be visible',
  576 |     timeout = 10_000,
  577 |   ): Promise<void> {
  578 |     await test.step(label, async () => {
> 579 |       await expect(locator, label).toBeVisible({ timeout });
      |                                    ^ Error: Promo form title should be visible
  580 |     });
  581 |   }
  582 | 
  583 |   /** Checks an element is in the DOM, whether or not it is on screen. */
  584 |   protected async assertAttached(
  585 |     locator: Locator,
  586 |     label = 'Element should be attached',
  587 |     timeout = 10_000,
  588 |   ): Promise<void> {
  589 |     await test.step(label, async () => {
  590 |       await expect(locator, label).toBeAttached({ timeout });
  591 |     });
  592 |   }
  593 | 
  594 |   /** Checks an element's text contains what we expect. */
  595 |   protected async assertTextContains(
  596 |     locator: Locator,
  597 |     expectedText: string | RegExp,
  598 |     label = 'Element should contain expected text',
  599 |     timeout = 10_000,
  600 |   ): Promise<void> {
  601 |     await test.step(label, async () => {
  602 |       await expect(locator, label).toContainText(expectedText, { timeout });
  603 |     });
  604 |   }
  605 | 
  606 |   /** Checks an element's text matches exactly. */
  607 |   protected async assertText(
  608 |     locator: Locator,
  609 |     expectedText: string | RegExp,
  610 |     label = 'Element text should match expected value',
  611 |     timeout = 10_000,
  612 |   ): Promise<void> {
  613 |     await test.step(label, async () => {
  614 |       await expect(locator, label).toHaveText(expectedText, { timeout });
  615 |     });
  616 |   }
  617 | 
  618 |   /** Checks the text appears somewhere on the page. */
  619 |   protected async assertBodyContains(
  620 |     expectedText: string | RegExp,
  621 |     label = 'Page body should contain expected text',
  622 |     timeout = 10_000,
  623 |   ): Promise<void> {
  624 |     await this.assertTextContains(this.page.locator('body'), expectedText, label, timeout);
  625 |   }
  626 | 
  627 |   /** Checks the page shows an H1. */
  628 |   protected async assertHeadingVisible(
  629 |     expectedName?: string | RegExp,
  630 |     label = 'Page heading should be visible',
  631 |     timeout = 20_000,
  632 |   ): Promise<void> {
  633 |     const heading = expectedName
  634 |       ? this.page.getByRole('heading', { level: 1, name: expectedName }).first()
  635 |       : this.page.locator('h1').first();
  636 | 
  637 |     await this.assertVisible(heading, label, timeout);
  638 |   }
  639 | 
  640 |   /** Checks the H1 says what we expect. */
  641 |   protected async assertHeadingContains(
  642 |     expectedText: string | RegExp,
  643 |     label = 'Page heading should contain expected text',
  644 |     timeout = 20_000,
  645 |   ): Promise<void> {
  646 |     await this.assertTextContains(this.page.locator('h1').first(), expectedText, label, timeout);
  647 |   }
  648 | 
  649 |   /** Checks an element's attribute value. */
  650 |   protected async assertAttribute(
  651 |     locator: Locator,
  652 |     attributeName: string,
  653 |     expectedValue: string | RegExp,
  654 |     label = `${attributeName} attribute should match expected value`,
  655 |     timeout = 10_000,
  656 |   ): Promise<void> {
  657 |     await test.step(label, async () => {
  658 |       await expect(locator, label).toHaveAttribute(attributeName, expectedValue, { timeout });
  659 |     });
  660 |   }
  661 | 
  662 |   /** Checks how many elements the locator matches. */
  663 |   protected async assertCount(
  664 |     locator: Locator,
  665 |     expectedCount: number,
  666 |     label = `Element count should be ${expectedCount}`,
  667 |     timeout = 10_000,
  668 |   ): Promise<void> {
  669 |     await test.step(label, async () => {
  670 |       await expect(locator, label).toHaveCount(expectedCount, { timeout });
  671 |     });
  672 |   }
  673 | 
  674 |   /** Checks a value is present (truthy). */
  675 |   protected assertTruthy<T>(
  676 |     value: T,
  677 |     label = 'Expected value should be present',
  678 |   ): asserts value is NonNullable<T> {
  679 |     expect(value, label).toBeTruthy();
```