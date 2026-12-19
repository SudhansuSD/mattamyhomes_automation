# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: marketPage.spec.ts >> Market page tests - USA >> Basic Market Validation >> @smoke | USA | Validate one market per region navigation and heading
- Location: tests/marketPage.spec.ts:37:9

# Error details

```
TimeoutError: locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('button[aria-label^="Select your country."]').first()
    - locator resolved to <button aria-expanded="false" aria-label="Select your country. CANADA country is selected" class=" h-full w-full flex justify-between cursor-pointer text-left rounded-lg transition transition-all duration-300 px-4  bg-white text-mattamy-blue">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <body class="" data-aos-delay="0" data-aos-easing="ease" data-aos-duration="800">…</body> intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <body class="" data-aos-delay="0" data-aos-easing="ease" data-aos-duration="800">…</body> intercepts pointer events
    - retrying click action
      - waiting 100ms
    57 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <body class="" data-aos-delay="0" data-aos-easing="ease" data-aos-duration="800">…</body> intercepts pointer events
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic:
    - link "Skip to main content" [ref=e2] [cursor=pointer]
    - link "Skip to footer" [ref=e3] [cursor=pointer]
  - generic [ref=e5]:
    - banner [ref=e6]:
      - generic [ref=e7]:
        - link "Mattamy logo in Bradenton Florida by Mattamy Homes. Go to HomePage" [ref=e8] [cursor=pointer]:
          - /url: /
          - figure [ref=e9]:
            - img "Mattamy logo in Bradenton Florida by Mattamy Homes" [ref=e10]
        - navigation [ref=e11]
        - generic [ref=e12]:
          - button "Go to Favorites Page" [ref=e13] [cursor=pointer]:
            - img "Favorite Icon" [ref=e14]
          - button "Select your country. CANADA country is selected" [ref=e19] [cursor=pointer]:
            - generic [ref=e21]: CANADA
            - img [ref=e23]
    - main [ref=e25]:
      - generic [ref=e28]:
        - heading "Bradenton" [level=1] [ref=e29]
        - generic [ref=e30]: Experience laid-back Gulf Coast living in Bradenton, with beautiful beaches, waterfront recreation, vibrant culture, and easy access to Sarasota and Tampa.
        - link "Navigate to more information on this page." [ref=e31] [cursor=pointer]:
          - img [ref=e32]
      - region "Sales center contact and quick links" [ref=e36]:
        - paragraph [ref=e38]:
          - generic [ref=e39]: "New Homes in Bradenton, Florida:"
          - text: Explore 41 quick move-in homes across 3 communities in
          - link "Palmetto" [ref=e40] [cursor=pointer]:
            - /url: /search?productType=community&metro=Bradenton&country=USA&community=All&hideMap=false&homeType=All&city=Palmetto
          - text: and
          - link "Parrish" [ref=e41] [cursor=pointer]:
            - /url: /search?productType=community&metro=Bradenton&country=USA&community=All&hideMap=false&homeType=All&city=Parrish
          - text: . Single-family homes and townhomes, 2–5 bedrooms, from $267,790
        - generic [ref=e42]:
          - generic [ref=e43]:
            - heading "Discover our homes" [level=2] [ref=e44]
            - paragraph [ref=e45]: Explore floorplans and quick move-in homes ready for you.
          - generic [ref=e46]:
            - link "View 39 Floorplans" [ref=e47] [cursor=pointer]:
              - /url: /search?productType=plan&metro=Bradenton&country=USA&community=Bradenton&hideMap=true
            - link "View 41 Quick Move-Ins" [ref=e48] [cursor=pointer]:
              - /url: /search?productType=qmi&metro=Bradenton&country=USA&community=Bradenton&hideMap=true
      - generic [ref=e52]:
        - paragraph [ref=e53]: Bradenton, Florida is home to some of the Gulf Coast's most rewarding waterfront living — where the Manatee River meets the sea and the laid-back rhythms of Florida life are felt in every neighborhood. The water is always close, whether you're kayaking through mangroves, watching the sunset from a riverfront restaurant, or making your way out to the unspoiled shores of Anna Maria Island.
        - paragraph [ref=e54]: Beyond the water, Bradenton has a character all its own. The Village of the Arts is one of Florida's most distinctive neighborhoods — a walkable community where working artists live and create, and color spills out onto every street. The Riverwalk hums with energy on weekends, hosting farmers markets, live music, and community events along the water's edge. And downtown Bradenton is coming into its own, with a growing restaurant scene, local breweries, and a genuine small-city energy that's hard to manufacture.
        - paragraph [ref=e55]: From the established neighborhoods of west Bradenton to the fast-growing master-planned communities of Parrish and Lakewood Ranch, everyday convenience and natural beauty exist side by side — making it easy to see why so many people are choosing to call this area home.
        - paragraph [ref=e56]: Discover a laid-back lifestyle with endless entertainment, inspiration around every corner, and plenty of sunny Florida days.
      - generic [ref=e59]:
        - heading "Self-guided tours available" [level=2] [ref=e60]
        - link "Self-guided tours available Schedule here. Opens in new tab" [ref=e63] [cursor=pointer]:
          - /url: https://mattamy.utourhomes.com/visitor?division=a876d37a-b48d-4711-a397-de982d913b30&rootUrl=division&lang=en
          - generic [ref=e64]:
            - text: Schedule here
            - img [ref=e65]
      - generic [ref=e70]:
        - article [ref=e71]:
          - heading "World-Class Beaches" [level=3] [ref=e73]
          - paragraph [ref=e74]: Experience miles of white-sand beaches, from Anna Maria Island to Manatee Beach, all nearby.
        - article [ref=e75]:
          - heading "Dining" [level=3] [ref=e77]
          - paragraph [ref=e78]: Savor a vibrant dining scene, featuring waterfront seafood, locally loved restaurants, cafés and breweries.
        - article [ref=e79]:
          - heading "Premier Shopping" [level=3] [ref=e81]
          - paragraph [ref=e82]: Take in local shopping an conveniences, including Ellenton Premium Outlets, University Town Center and more.
        - article [ref=e83]:
          - heading "Parks and Nature" [level=3] [ref=e85]
          - paragraph [ref=e86]: Explore scenic parks, expansive nature preserves like Robinson Preserve, Parrish Community Park and Manatee River.
        - article [ref=e87]:
          - heading "Water Activities" [level=3] [ref=e89]
          - paragraph [ref=e90]: Kayak through mangroves, boat or fish on the Manatee River, and enjoy beach adventures.
        - article [ref=e91]:
          - heading "Outdoor Recreation" [level=3] [ref=e93]
          - paragraph [ref=e94]: Enjoy top golf courses, scenic trails, Bradenton Riverwalk and plenty of ways to stay active outdoors.
        - article [ref=e95]:
          - heading "Culture" [level=3] [ref=e97]
          - paragraph [ref=e98]: Experience the arts in many forms at local museums, theaters and Lakewood Ranch.
        - article [ref=e99]:
          - heading "Employment Opportunities" [level=3] [ref=e101]
          - paragraph [ref=e102]: Connect to a diverse and growing employment hub spanning Bradenton, Lakewood Ranch and Tampa.
      - generic [ref=e107]:
        - generic [ref=e110]:
          - generic [ref=e111]:
            - button "Previous slide on Multiblock" [ref=e113] [cursor=pointer]:
              - img [ref=e114]
            - generic [ref=e117]:
              - img [ref=e121]
              - img "Exterior Others" [ref=e125]
              - img [ref=e129]
              - img [ref=e133]
              - img [ref=e137]
              - img [ref=e141]
            - button "Next slide of Multiblock" [ref=e143] [cursor=pointer]:
              - img [ref=e144]
          - paragraph [ref=e147]: 1/4
        - log [ref=e149]:
          - generic [ref=e150]:
            - heading "Downtown Bradenton" [level=2] [ref=e151]
            - paragraph [ref=e154]: Downtown Bradenton is in the middle of its own exciting chapter. A growing arts scene, waterfront dining, local breweries, and a calendar packed with community events give this riverfront downtown a pulse that's distinctly its own. Catch live music along the Riverwalk, browse the weekly farmers market, or settle in for dinner at one of the neighborhood's standout local restaurants. With First Fridays, art festivals, and a warm community spirit year-round, downtown Bradenton is a place worth getting to know.
      - generic [ref=e155]:
        - generic [ref=e156]:
          - heading "Explore communities in this market area" [level=2] [ref=e157]
          - generic [ref=e158]: People live in houses. And we live together in neighborhoods. The Mattamy way is an approach to home and community design that prioritizes how you really live.
        - generic [ref=e160]:
          - listitem [ref=e161]:
            - link "Now Selling Crosswind Ranch Parrish, Florida Single-family homes and townhomes in a friendly neighborhood near Lakewood Ranch with easy access to Tampa. Starting from $267,790. View Crosswind Ranch information." [ref=e163] [cursor=pointer]:
              - /url: /florida/bradenton/parrish/crosswind-ranch
              - generic [ref=e164]:
                - img "Greatroom with window, door, light wood cabinets, rug, pendant light, refrigerator, painting, cooktop and oven" [ref=e167]
                - generic [ref=e168]:
                  - generic [ref=e169]:
                    - paragraph [ref=e172]: Now Selling
                    - generic [ref=e173]: Crosswind Ranch
                    - generic [ref=e175]:
                      - paragraph [ref=e177]: Parrish, Florida
                      - paragraph [ref=e179]: Single-family homes and townhomes in a friendly neighborhood near Lakewood Ranch with easy access to Tampa.
                  - button "Starting from $267,790" [ref=e180]:
                    - generic [ref=e181]: Starting from $267,790
          - listitem [ref=e182]:
            - link "Now Selling Sanderling Palmetto, Florida New single-family homes just off US-41 near Terra Ceia, Bradenton, Tampa, beaches and recreation. Starting from $315,990. View Sanderling information." [ref=e184] [cursor=pointer]:
              - /url: /florida/bradenton/palmetto/sanderling
              - generic [ref=e185]:
                - img "Greatroom with rug, window, pendant light, door, curtains, white cabinets and wood flooring" [ref=e188]
                - generic [ref=e189]:
                  - generic [ref=e190]:
                    - paragraph [ref=e193]: Now Selling
                    - generic [ref=e194]: Sanderling
                    - generic [ref=e196]:
                      - paragraph [ref=e198]: Palmetto, Florida
                      - paragraph [ref=e200]: New single-family homes just off US-41 near Terra Ceia, Bradenton, Tampa, beaches and recreation.
                  - button "Starting from $315,990" [ref=e201]:
                    - generic [ref=e202]: Starting from $315,990
          - listitem [ref=e203]:
            - link "Now Selling Windwater Parrish, Florida New single-family homes with amenities for all ages in a popular North Manatee location with easy access to Tampa, Bradenton and Sarasota. Starting from $389,720. View Windwater information." [ref=e205] [cursor=pointer]:
              - /url: /florida/bradenton/parrish/windwater
              - generic [ref=e206]:
                - img "image of home at mattamy homes windwater community" [ref=e209]
                - generic [ref=e210]:
                  - generic [ref=e211]:
                    - paragraph [ref=e214]: Now Selling
                    - generic [ref=e215]: Windwater
                    - generic [ref=e217]:
                      - paragraph [ref=e219]: Parrish, Florida
                      - paragraph [ref=e221]: New single-family homes with amenities for all ages in a popular North Manatee location with easy access to Tampa, Bradenton and Sarasota.
                  - button "Starting from $389,720" [ref=e222]:
                    - generic [ref=e223]: Starting from $389,720
      - generic [ref=e228]:
        - img "Couple riding bike in sunny Bradenton" [ref=e233]
        - generic [ref=e236]:
          - heading "Waterfront living, downtown culture, and a laid-back vibe" [level=2] [ref=e237]
          - paragraph [ref=e240]: Bradenton sits at the southern edge of Tampa Bay, where locals enjoy access to stunning Gulf beaches, a water-centric outdoor lifestyle, and a growing scene of restaurants, galleries, and community events. From the lively Riverwalk to the artistic soul of the Village of the Arts, there's always something worth exploring.
      - generic [ref=e243]:
        - heading "Caring about doing good" [level=2] [ref=e244]
        - generic [ref=e245]: Our ongoing dedication to making our communities better places to live and call home is a critical part of what makes Mattamy special. The concept of 'community' isn't just our most important core value, it's in out DNA. As an organization, and as individual employees, we believe that having a positive impact in the community is our responsibility. Through our grass-roots, employee-driven initiatives, corporate MattamyCares program, grand-scale company donations and the generous philanthropy of our Founder's charitable organization, the Peter Gilgan Foundation, we come together like family to actively support local and global charitable organizations to create vibrant, healthy communities.
      - generic [ref=e248]:
        - generic [ref=e250]:
          - heading "Get in touch with our team" [level=2] [ref=e252]
          - generic [ref=e254]: We are ready to help find your dream home and service your needs.
        - generic [ref=e255]:
          - generic [ref=e256]:
            - heading "Register for Updates" [level=3] [ref=e257]
            - generic [ref=e259]: Required fields are marked with *
            - separator [ref=e260]
          - group [ref=e261]:
            - generic [ref=e262]:
              - textbox [ref=e263]
              - textbox "company" [ref=e264]:
                - /placeholder: ""
              - generic [ref=e265]:
                - generic [ref=e266]: Community of Interest *
                - generic [ref=e267]:
                  - combobox "Community of Interest" [ref=e268] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "Crosswind Ranch"
                    - option "Sanderling"
                    - option "Windwater"
                  - generic:
                    - img
              - generic [ref=e269]:
                - generic [ref=e270]: First name *
                - textbox "First name" [ref=e272]:
                  - /placeholder: ""
              - generic [ref=e273]:
                - generic [ref=e274]: Last name *
                - textbox "Last name" [ref=e276]:
                  - /placeholder: ""
              - generic [ref=e277]:
                - generic [ref=e278]: Email *
                - textbox "Email" [ref=e280]:
                  - /placeholder: ""
              - generic [ref=e281]:
                - generic [ref=e282]: Country of Residence *
                - generic [ref=e283]:
                  - combobox "Country of Residence" [ref=e284] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "Canada"
                    - option "United States"
                    - option "Other"
                  - generic:
                    - img
              - generic [ref=e285]:
                - generic [ref=e286]: Zip/Postal Code *
                - textbox "Zip/Postal Code" [ref=e288]:
                  - /placeholder: ""
              - generic [ref=e289]:
                - generic [ref=e290]: Phone number
                - textbox "Phone number" [ref=e292]:
                  - /placeholder: ""
              - generic [ref=e293]:
                - generic [ref=e294]: When do you want to move into your home?
                - generic [ref=e295]:
                  - combobox "When do you want to move into your home?" [ref=e296] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "0-3 Months"
                    - option "3-6 Months"
                    - option "6-12 Months"
                    - option "12+ Months"
                  - generic:
                    - img
              - generic [ref=e297]:
                - generic [ref=e298]: How many bedrooms do you need?
                - generic [ref=e299]:
                  - combobox "How many bedrooms do you need?" [ref=e300] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "1"
                    - option "2"
                    - option "3"
                    - option "4"
                    - option "5+"
                  - generic:
                    - img
              - generic [ref=e301]:
                - generic [ref=e302]: What is your budget?
                - generic [ref=e303]:
                  - combobox "What is your budget?" [ref=e304] [cursor=pointer]:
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
              - generic [ref=e306] [cursor=pointer]:
                - checkbox "I am a Real Estate Agent" [ref=e307]
                - generic [ref=e308]: I am a Real Estate Agent
              - generic [ref=e310] [cursor=pointer]:
                - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Notice ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Notice , SMS Privacy Notice , SMS Terms of Service , and/or Contact Us ." [ref=e311]'
                - generic [ref=e312]:
                  - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                  - link "SMS Privacy Notice" [ref=e313]:
                    - /url: /sms-privacy-policy
                  - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                  - link "Privacy Notice" [ref=e314]:
                    - /url: /privacy-policy
                  - text: ","
                  - link "SMS Privacy Notice" [ref=e315]:
                    - /url: /sms-privacy-policy
                  - text: ","
                  - link "SMS Terms of Service" [ref=e316]:
                    - /url: /sms-terms-of-service
                  - text: ", and/or"
                  - link "Contact Us" [ref=e317]:
                    - /url: /contact-us
                  - text: .
              - button "SUBMIT" [ref=e319] [cursor=pointer]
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
              - listitem [ref=e336]:
                - link "Blog" [ref=e337] [cursor=pointer]:
                  - /url: /blog
          - generic [ref=e339]:
            - heading "About Mattamy" [level=2] [ref=e340]
            - list [ref=e342]:
              - listitem [ref=e343]:
                - link "About Us" [ref=e344] [cursor=pointer]:
                  - /url: /about/about-mattamy
              - listitem [ref=e345]:
                - link "Contact Us" [ref=e346] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e347]:
                - link "Careers" [ref=e348] [cursor=pointer]:
                  - /url: /about/careers
              - listitem [ref=e349]:
                - link "Media and Investor Relations" [ref=e350] [cursor=pointer]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e352]:
            - heading "Connect With Us" [level=2] [ref=e353]
            - generic [ref=e355]:
              - link "Facebook (opens in a new tab)" [ref=e356] [cursor=pointer]:
                - /url: https://www.facebook.com/MattamyHomesUSA
                - img [ref=e357]
              - link "Instagram (opens in a new tab)" [ref=e359] [cursor=pointer]:
                - /url: https://www.instagram.com/mattamyhomesusa/
                - img [ref=e360]
              - link "Youtube (opens in a new tab)" [ref=e362] [cursor=pointer]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e363]
              - link "Pinterest (opens in a new tab)" [ref=e365] [cursor=pointer]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e366]
              - link "Linkedin (opens in a new tab)" [ref=e368] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e369]
        - generic [ref=e372]:
          - paragraph [ref=e373]:
            - link "Accessibility" [ref=e374] [cursor=pointer]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e375]: "|"
            - button "Cookie Settings" [ref=e376] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e377]: "|"
            - link "Legal Disclaimers" [ref=e378] [cursor=pointer]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e379]: "|"
            - link "Privacy Notice" [ref=e380] [cursor=pointer]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e381]: "|"
            - link "Terms and Conditions" [ref=e382] [cursor=pointer]:
              - /url: /terms-and-conditions
          - paragraph [ref=e383]: Copyright © 2026 Mattamy Homes. All rights reserved.
  - generic:
    - region "Cookie banner"
```

# Test source

```ts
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
  680 |   }
  681 | 
  682 |   /** Checks a number is above the minimum we expect. */
  683 |   protected assertGreaterThan(
  684 |     actual: number,
  685 |     minimum: number,
  686 |     label = `Expected value should be greater than ${minimum}`,
  687 |   ): void {
  688 |     expect(actual, label).toBeGreaterThan(minimum);
  689 |   }
  690 | 
  691 |   // Cookie Handling — implemented by support/OverlayManager
  692 | 
  693 |   /** Registers auto-dismiss handlers for late-appearing consent dialogs. */
  694 |   private async registerConsentDialogHandlers(): Promise<void> {
  695 |     await this.overlays.registerHandlers();
  696 |   }
  697 | 
  698 |   /** Accepts the cookie banner when it is visible. */
  699 |   async acceptCookiesIfPresent(): Promise<void> {
  700 |     await this.overlays.acceptCookies();
  701 |   }
  702 | 
  703 |   /** Dismisses the promo popup / National-promotion overlay when present. */
  704 |   async dismissPromoPopupIfPresent(options: { appearTimeout?: number } = {}): Promise<void> {
  705 |     await this.overlays.dismissPromoPopup(options);
  706 |   }
  707 | 
  708 |   /** Clears aria-hidden left behind by a closed modal so the page stays reachable. */
  709 |   protected async clearStaleModalAriaHidden(): Promise<void> {
  710 |     await this.overlays.clearStaleModalAriaHidden();
  711 |   }
  712 | 
  713 |   /** Ensures the page is reachable in the accessibility tree. */
  714 |   protected async ensurePageInAccessibilityTree(): Promise<void> {
  715 |     await this.overlays.ensurePageInAccessibilityTree();
  716 |   }
  717 | 
  718 |   /** Stops the third-party chat widget intercepting clicks. */
  719 |   protected async neutralizeChatWidget(): Promise<void> {
  720 |     await this.overlays.neutralizeChatWidget();
  721 |   }
  722 | 
  723 |   /** Ensures the configured header country is selected when the selector is visible. */
  724 |   protected async ensureConfiguredCountrySelected(overrideLocation?: LocationKey): Promise<void> {
  725 |     const location = getLocationConfig(overrideLocation ?? this.locationOverride);
  726 |     const expectedCountry = location.country === 'USA' ? 'USA' : 'CANADA';
  727 |     const countrySelector = this.page.locator('button[aria-label^="Select your country."]').first();
  728 | 
  729 |     if (!(await countrySelector.isVisible({ timeout: 5000 }).catch(() => false))) {
  730 |       return;
  731 |     }
  732 | 
  733 |     // A full-screen modal can cover this control and intercept the click.
  734 |     await this.overlays.dismissBlockingModalIfPresent();
  735 | 
  736 |     const currentLabel = await countrySelector.getAttribute('aria-label').catch(() => '');
  737 |     const currentText = await countrySelector.innerText().catch(() => '');
  738 | 
  739 |     if (
  740 |       new RegExp(`${expectedCountry} country is selected`, 'i').test(currentLabel ?? '') ||
  741 |       new RegExp(`^\\s*${expectedCountry}\\s*$`, 'i').test(currentText)
  742 |     ) {
  743 |       return;
  744 |     }
  745 | 
> 746 |     await countrySelector.click();
      |                           ^ TimeoutError: locator.click: Timeout 30000ms exceeded.
  747 |     await this.settle(500);
  748 | 
  749 |     // Options are named by aria-label ("Country selector. USA"), not their visible text.
  750 |     const expectedCountryButton = this.page
  751 |       .getByRole('button', { name: new RegExp(`^Country selector\\.\\s*${expectedCountry}$`, 'i') })
  752 |       .last();
  753 | 
  754 |     // Fail here if the dropdown never opened, rather than as a confusing poll failure below.
  755 |     await expect(
  756 |       expectedCountryButton,
  757 |       `${expectedCountry} option should appear in the country selector after opening it ` +
  758 |         `(selector currently reads "${currentLabel ?? currentText}")`,
  759 |     ).toBeVisible({ timeout: 5000 });
  760 | 
  761 |     await expectedCountryButton.click();
  762 |     await this.waitForPageReady();
  763 | 
  764 |     await expect
  765 |       .poll(
  766 |         async () => {
  767 |           const label = await countrySelector.getAttribute('aria-label').catch(() => '');
  768 |           const text = await countrySelector.innerText().catch(() => '');
  769 |           return `${label} ${text}`;
  770 |         },
  771 |         {
  772 |           message: `Header country selector should show ${expectedCountry}`,
  773 |           timeout: 10000,
  774 |         },
  775 |       )
  776 |       .toMatch(new RegExp(`${expectedCountry}(?: country is selected)?`, 'i'));
  777 |   }
  778 | 
  779 |   // Scroll Handler
  780 | 
  781 |   /** Scrolls an element to the middle of the screen and lets the page settle. */
  782 |   protected async scrollTo(locator: Locator): Promise<void> {
  783 |     await locator.waitFor({ state: 'attached', timeout: 10000 });
  784 | 
  785 |     // Twice: on phones the notification banner collapses on first scroll, shifting the target under it.
  786 |     for (let pass = 0; pass < 2; pass++) {
  787 |       await locator.evaluate((el) => {
  788 |         el.scrollIntoView({
  789 |           behavior: 'auto',
  790 |           block: 'center',
  791 |           inline: 'nearest',
  792 |         });
  793 |       });
  794 | 
  795 |       await this.settle(pass === 0 ? 400 : 800);
  796 |     }
  797 |   }
  798 |   // Helper
  799 | 
  800 |   /** Turns a relative href into a full URL against the current page. */
  801 |   protected buildFullUrl(relativeUrl: string | null): string {
  802 |     return buildAbsoluteUrl(relativeUrl, this.page.url());
  803 |   }
  804 | 
  805 |   /** Formats a number as a currency price. */
  806 |   protected formatPrice(price: number): string {
  807 |     return formatCurrencyPrice(price);
  808 |   }
  809 | 
  810 |   // Utils
  811 | 
  812 |   /** Scrolls an element into view, clicks it, and waits for the page to settle. */
  813 |   protected async clickElement(locator: Locator): Promise<void> {
  814 |     await locator.scrollIntoViewIfNeeded();
  815 | 
  816 |     await Promise.all([
  817 |       this.waitForPageReady(), // SPA-safe wait
  818 |       locator.click(),
  819 |     ]);
  820 |   }
  821 | 
  822 |   /** Scrolls an element to the viewport centre so sticky bars cannot cover it before a click. */
  823 |   protected async scrollIntoCenter(locator: Locator): Promise<void> {
  824 |     await locator
  825 |       .evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'nearest' }))
  826 |       .catch(() => undefined);
  827 |     await this.settle(300);
  828 |   }
  829 | 
  830 |   /** Returns whether a section is visible, without failing when it is not. */
  831 |   protected async isSectionVisible(locator: Locator, timeout = 7000): Promise<boolean> {
  832 |     try {
  833 |       await expect(locator).toBeVisible({ timeout });
  834 |       return true;
  835 |     } catch {
  836 |       return false;
  837 |     }
  838 |   }
  839 | 
  840 |   /** Normalizes text for reliable comparisons. */
  841 |   protected normalizeText(text: string): string {
  842 |     return normalizeComparableText(text);
  843 |   }
  844 | 
  845 |   /** Formats a price the way the site labels it. */
  846 |   protected formatPriceToUiLabel(price: number): string {
```