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
    58 × waiting for element to be visible, enabled and stable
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
  - region "national notification" [ref=e7]:
    - generic [ref=e12]:
      - text: Government Tax Rebates Available on New Homes!
      - link "Learn More" [ref=e13] [cursor=pointer]:
        - /url: http://mattamyhomes.com/promos/government-rebates
  - generic [ref=e15]:
    - banner [ref=e16]:
      - generic [ref=e17]:
        - link "Mattamy logo in Bradenton Florida by Mattamy Homes. Go to HomePage" [ref=e18] [cursor=pointer]:
          - /url: /
          - figure [ref=e19]:
            - img "Mattamy logo in Bradenton Florida by Mattamy Homes" [ref=e20]
        - navigation [ref=e21]
        - generic [ref=e22]:
          - button "Go to Favorites Page" [ref=e23] [cursor=pointer]:
            - img "Favorite Icon" [ref=e24]
          - button "Select your country. CANADA country is selected" [ref=e29] [cursor=pointer]:
            - generic [ref=e31]: CANADA
            - img [ref=e33]
    - main [ref=e35]:
      - generic [ref=e38]:
        - heading "Bradenton" [level=1] [ref=e39]
        - generic [ref=e40]: Experience laid-back Gulf Coast living in Bradenton, with beautiful beaches, waterfront recreation, vibrant culture, and easy access to Sarasota and Tampa.
        - link "Navigate to more information on this page." [ref=e41] [cursor=pointer]:
          - img [ref=e42]
      - region "Sales center contact and quick links" [ref=e46]:
        - paragraph [ref=e48]:
          - generic [ref=e49]: "New Homes in Bradenton, Florida:"
          - text: Explore 39 quick move-in homes across 3 communities in
          - link "Palmetto" [ref=e50] [cursor=pointer]:
            - /url: /search?productType=community&metro=Bradenton&country=USA&community=All&hideMap=false&homeType=All&city=Palmetto
          - text: and
          - link "Parrish" [ref=e51] [cursor=pointer]:
            - /url: /search?productType=community&metro=Bradenton&country=USA&community=All&hideMap=false&homeType=All&city=Parrish
          - text: . Single-family homes and townhomes, 2–5 bedrooms, from $267,790
        - generic [ref=e52]:
          - generic [ref=e53]:
            - heading "Discover our homes" [level=2] [ref=e54]
            - paragraph [ref=e55]: Explore floorplans and quick move-in homes ready for you.
          - generic [ref=e56]:
            - link "View 39 Floorplans" [ref=e57] [cursor=pointer]:
              - /url: /search?productType=plan&metro=Bradenton&country=USA&community=Bradenton&hideMap=true
            - link "View 39 Quick Move-Ins" [ref=e58] [cursor=pointer]:
              - /url: /search?productType=qmi&metro=Bradenton&country=USA&community=Bradenton&hideMap=true
      - generic [ref=e62]:
        - paragraph [ref=e63]: Bradenton, Florida is home to some of the Gulf Coast's most rewarding waterfront living — where the Manatee River meets the sea and the laid-back rhythms of Florida life are felt in every neighborhood. The water is always close, whether you're kayaking through mangroves, watching the sunset from a riverfront restaurant, or making your way out to the unspoiled shores of Anna Maria Island.
        - paragraph [ref=e64]: Beyond the water, Bradenton has a character all its own. The Village of the Arts is one of Florida's most distinctive neighborhoods — a walkable community where working artists live and create, and color spills out onto every street. The Riverwalk hums with energy on weekends, hosting farmers markets, live music, and community events along the water's edge. And downtown Bradenton is coming into its own, with a growing restaurant scene, local breweries, and a genuine small-city energy that's hard to manufacture.
        - paragraph [ref=e65]: From the established neighborhoods of west Bradenton to the fast-growing master-planned communities of Parrish and Lakewood Ranch, everyday convenience and natural beauty exist side by side — making it easy to see why so many people are choosing to call this area home.
        - paragraph [ref=e66]: Discover a laid-back lifestyle with endless entertainment, inspiration around every corner, and plenty of sunny Florida days.
      - generic [ref=e69]:
        - heading "Self-guided tours available" [level=2] [ref=e70]
        - link "Self-guided tours available Schedule here. Opens in new tab" [ref=e73] [cursor=pointer]:
          - /url: https://mattamy.utourhomes.com/visitor?division=a876d37a-b48d-4711-a397-de982d913b30&rootUrl=division&lang=en
          - generic [ref=e74]:
            - text: Schedule here
            - img [ref=e75]
      - generic [ref=e80]:
        - article [ref=e81]:
          - heading "World-Class Beaches" [level=3] [ref=e83]
          - paragraph [ref=e84]: Experience miles of white-sand beaches, from Anna Maria Island to Manatee Beach, all nearby.
        - article [ref=e85]:
          - heading "Dining" [level=3] [ref=e87]
          - paragraph [ref=e88]: Savor a vibrant dining scene, featuring waterfront seafood, locally loved restaurants, cafés and breweries.
        - article [ref=e89]:
          - heading "Premier Shopping" [level=3] [ref=e91]
          - paragraph [ref=e92]: Take in local shopping an conveniences, including Ellenton Premium Outlets, University Town Center and more.
        - article [ref=e93]:
          - heading "Parks and Nature" [level=3] [ref=e95]
          - paragraph [ref=e96]: Explore scenic parks, expansive nature preserves like Robinson Preserve, Parrish Community Park and Manatee River.
        - article [ref=e97]:
          - heading "Water Activities" [level=3] [ref=e99]
          - paragraph [ref=e100]: Kayak through mangroves, boat or fish on the Manatee River, and enjoy beach adventures.
        - article [ref=e101]:
          - heading "Outdoor Recreation" [level=3] [ref=e103]
          - paragraph [ref=e104]: Enjoy top golf courses, scenic trails, Bradenton Riverwalk and plenty of ways to stay active outdoors.
        - article [ref=e105]:
          - heading "Culture" [level=3] [ref=e107]
          - paragraph [ref=e108]: Experience the arts in many forms at local museums, theaters and Lakewood Ranch.
        - article [ref=e109]:
          - heading "Employment Opportunities" [level=3] [ref=e111]
          - paragraph [ref=e112]: Connect to a diverse and growing employment hub spanning Bradenton, Lakewood Ranch and Tampa.
      - generic [ref=e117]:
        - generic [ref=e120]:
          - generic [ref=e121]:
            - button "Previous slide on Multiblock" [ref=e123] [cursor=pointer]:
              - img [ref=e124]
            - generic [ref=e127]:
              - img [ref=e131]
              - img "Exterior Others" [ref=e135]
              - img [ref=e139]
              - img [ref=e143]
              - img [ref=e147]
              - img [ref=e151]
            - button "Next slide of Multiblock" [ref=e153] [cursor=pointer]:
              - img [ref=e154]
          - paragraph [ref=e157]: 1/4
        - log [ref=e159]:
          - generic [ref=e160]:
            - heading "Downtown Bradenton" [level=2] [ref=e161]
            - paragraph [ref=e164]: Downtown Bradenton is in the middle of its own exciting chapter. A growing arts scene, waterfront dining, local breweries, and a calendar packed with community events give this riverfront downtown a pulse that's distinctly its own. Catch live music along the Riverwalk, browse the weekly farmers market, or settle in for dinner at one of the neighborhood's standout local restaurants. With First Fridays, art festivals, and a warm community spirit year-round, downtown Bradenton is a place worth getting to know.
      - generic [ref=e165]:
        - generic [ref=e166]:
          - heading "Explore communities in this market area" [level=2] [ref=e167]
          - generic [ref=e168]: People live in houses. And we live together in neighborhoods. The Mattamy way is an approach to home and community design that prioritizes how you really live.
        - generic [ref=e170]:
          - listitem [ref=e171]:
            - link "Now Selling Crosswind Ranch Parrish, Florida Single-family homes and townhomes in a friendly neighborhood near Lakewood Ranch with easy access to Tampa. Starting from $267,790. View Crosswind Ranch information." [ref=e173] [cursor=pointer]:
              - /url: /florida/bradenton/parrish/crosswind-ranch
              - generic [ref=e174]:
                - img "Greatroom with window, door, light wood cabinets, rug, pendant light, refrigerator, painting, cooktop and oven" [ref=e177]
                - generic [ref=e178]:
                  - generic [ref=e179]:
                    - paragraph [ref=e182]: Now Selling
                    - generic [ref=e183]: Crosswind Ranch
                    - generic [ref=e185]:
                      - paragraph [ref=e187]: Parrish, Florida
                      - paragraph [ref=e189]: Single-family homes and townhomes in a friendly neighborhood near Lakewood Ranch with easy access to Tampa.
                  - button "Starting from $267,790" [ref=e190]:
                    - generic [ref=e191]: Starting from $267,790
          - listitem [ref=e192]:
            - link "Now Selling Sanderling Palmetto, Florida New single-family homes just off US-41 near Terra Ceia, Bradenton, Tampa, beaches and recreation. Starting from $315,990. View Sanderling information." [ref=e194] [cursor=pointer]:
              - /url: /florida/bradenton/palmetto/sanderling
              - generic [ref=e195]:
                - img "Greatroom with rug, window, pendant light, door, curtains, white cabinets and wood flooring" [ref=e198]
                - generic [ref=e199]:
                  - generic [ref=e200]:
                    - paragraph [ref=e203]: Now Selling
                    - generic [ref=e204]: Sanderling
                    - generic [ref=e206]:
                      - paragraph [ref=e208]: Palmetto, Florida
                      - paragraph [ref=e210]: New single-family homes just off US-41 near Terra Ceia, Bradenton, Tampa, beaches and recreation.
                  - button "Starting from $315,990" [ref=e211]:
                    - generic [ref=e212]: Starting from $315,990
          - listitem [ref=e213]:
            - link "Now Selling Windwater Parrish, Florida New single-family homes with amenities for all ages in a popular North Manatee location with easy access to Tampa, Bradenton and Sarasota. Starting from $389,720. View Windwater information." [ref=e215] [cursor=pointer]:
              - /url: /florida/bradenton/parrish/windwater
              - generic [ref=e216]:
                - img "image of home at mattamy homes windwater community" [ref=e219]
                - generic [ref=e220]:
                  - generic [ref=e221]:
                    - paragraph [ref=e224]: Now Selling
                    - generic [ref=e225]: Windwater
                    - generic [ref=e227]:
                      - paragraph [ref=e229]: Parrish, Florida
                      - paragraph [ref=e231]: New single-family homes with amenities for all ages in a popular North Manatee location with easy access to Tampa, Bradenton and Sarasota.
                  - button "Starting from $389,720" [ref=e232]:
                    - generic [ref=e233]: Starting from $389,720
      - generic [ref=e238]:
        - img "Couple riding bike in sunny Bradenton" [ref=e243]
        - generic [ref=e246]:
          - heading "Waterfront living, downtown culture, and a laid-back vibe" [level=2] [ref=e247]
          - paragraph [ref=e250]: Bradenton sits at the southern edge of Tampa Bay, where locals enjoy access to stunning Gulf beaches, a water-centric outdoor lifestyle, and a growing scene of restaurants, galleries, and community events. From the lively Riverwalk to the artistic soul of the Village of the Arts, there's always something worth exploring.
      - generic [ref=e253]:
        - heading "Caring about doing good" [level=2] [ref=e254]
        - generic [ref=e255]: Our ongoing dedication to making our communities better places to live and call home is a critical part of what makes Mattamy special. The concept of 'community' isn't just our most important core value, it's in out DNA. As an organization, and as individual employees, we believe that having a positive impact in the community is our responsibility. Through our grass-roots, employee-driven initiatives, corporate MattamyCares program, grand-scale company donations and the generous philanthropy of our Founder's charitable organization, the Peter Gilgan Foundation, we come together like family to actively support local and global charitable organizations to create vibrant, healthy communities.
      - generic [ref=e258]:
        - generic [ref=e260]:
          - heading "Get in touch with our team" [level=2] [ref=e262]
          - generic [ref=e264]: We are ready to help find your dream home and service your needs.
        - generic [ref=e265]:
          - generic [ref=e266]:
            - heading "Register for Updates" [level=3] [ref=e267]
            - generic [ref=e269]: Required fields are marked with *
            - separator [ref=e270]
          - group [ref=e271]:
            - generic [ref=e272]:
              - textbox [ref=e273]
              - textbox "company" [ref=e274]:
                - /placeholder: ""
              - generic [ref=e275]:
                - generic [ref=e276]: Community of Interest *
                - generic [ref=e277]:
                  - combobox "Community of Interest" [ref=e278] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "Crosswind Ranch"
                    - option "Sanderling"
                    - option "Windwater"
                  - generic:
                    - img
              - generic [ref=e279]:
                - generic [ref=e280]: First name *
                - textbox "First name" [ref=e282]:
                  - /placeholder: ""
              - generic [ref=e283]:
                - generic [ref=e284]: Last name *
                - textbox "Last name" [ref=e286]:
                  - /placeholder: ""
              - generic [ref=e287]:
                - generic [ref=e288]: Email *
                - textbox "Email" [ref=e290]:
                  - /placeholder: ""
              - generic [ref=e291]:
                - generic [ref=e292]: Country of Residence *
                - generic [ref=e293]:
                  - combobox "Country of Residence" [ref=e294] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "Canada"
                    - option "United States"
                    - option "Other"
                  - generic:
                    - img
              - generic [ref=e295]:
                - generic [ref=e296]: Zip/Postal Code *
                - textbox "Zip/Postal Code" [ref=e298]:
                  - /placeholder: ""
              - generic [ref=e299]:
                - generic [ref=e300]: Phone number
                - textbox "Phone number" [ref=e302]:
                  - /placeholder: ""
              - generic [ref=e303]:
                - generic [ref=e304]: When do you want to move into your home?
                - generic [ref=e305]:
                  - combobox "When do you want to move into your home?" [ref=e306] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "0-3 Months"
                    - option "3-6 Months"
                    - option "6-12 Months"
                    - option "12+ Months"
                  - generic:
                    - img
              - generic [ref=e307]:
                - generic [ref=e308]: How many bedrooms do you need?
                - generic [ref=e309]:
                  - combobox "How many bedrooms do you need?" [ref=e310] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "1"
                    - option "2"
                    - option "3"
                    - option "4"
                    - option "5+"
                  - generic:
                    - img
              - generic [ref=e311]:
                - generic [ref=e312]: What is your budget?
                - generic [ref=e313]:
                  - combobox "What is your budget?" [ref=e314] [cursor=pointer]:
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
              - generic [ref=e316] [cursor=pointer]:
                - checkbox "I am a Real Estate Agent" [ref=e317]
                - generic [ref=e318]: I am a Real Estate Agent
              - generic [ref=e320] [cursor=pointer]:
                - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Notice ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Notice , SMS Privacy Notice , SMS Terms of Service , and/or Contact Us ." [ref=e321]'
                - generic [ref=e322]:
                  - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                  - link "SMS Privacy Notice" [ref=e323]:
                    - /url: /sms-privacy-policy
                  - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                  - link "Privacy Notice" [ref=e324]:
                    - /url: /privacy-policy
                  - text: ","
                  - link "SMS Privacy Notice" [ref=e325]:
                    - /url: /sms-privacy-policy
                  - text: ","
                  - link "SMS Terms of Service" [ref=e326]:
                    - /url: /sms-terms-of-service
                  - text: ", and/or"
                  - link "Contact Us" [ref=e327]:
                    - /url: /contact-us
                  - text: .
              - button "SUBMIT" [ref=e329] [cursor=pointer]
    - contentinfo "footer" [ref=e330]:
      - generic [ref=e332]:
        - generic [ref=e333]:
          - generic [ref=e334]:
            - heading "Explore" [level=2] [ref=e335]
            - list [ref=e337]:
              - listitem [ref=e338]:
                - link "Mattamy Homes USA" [ref=e339] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e340]:
                - link "Mattamy Homes Canada" [ref=e341] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e342]:
                - link "Design Studio" [ref=e343] [cursor=pointer]:
                  - /url: /design-studio
              - listitem [ref=e344]:
                - link "Customer Care" [ref=e345] [cursor=pointer]:
                  - /url: /customer-care
              - listitem [ref=e346]:
                - link "Blog" [ref=e347] [cursor=pointer]:
                  - /url: /blog
          - generic [ref=e349]:
            - heading "About Mattamy" [level=2] [ref=e350]
            - list [ref=e352]:
              - listitem [ref=e353]:
                - link "About Us" [ref=e354] [cursor=pointer]:
                  - /url: /about/about-mattamy
              - listitem [ref=e355]:
                - link "Contact Us" [ref=e356] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e357]:
                - link "Careers" [ref=e358] [cursor=pointer]:
                  - /url: /about/careers
              - listitem [ref=e359]:
                - link "Media and Investor Relations" [ref=e360] [cursor=pointer]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e362]:
            - heading "Connect With Us" [level=2] [ref=e363]
            - generic [ref=e365]:
              - link "Facebook (opens in a new tab)" [ref=e366] [cursor=pointer]:
                - /url: https://www.facebook.com/MattamyHomesUSA
                - img [ref=e367]
              - link "Instagram (opens in a new tab)" [ref=e369] [cursor=pointer]:
                - /url: https://www.instagram.com/mattamyhomesusa/
                - img [ref=e370]
              - link "Youtube (opens in a new tab)" [ref=e372] [cursor=pointer]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e373]
              - link "Pinterest (opens in a new tab)" [ref=e375] [cursor=pointer]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e376]
              - link "Linkedin (opens in a new tab)" [ref=e378] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e379]
        - generic [ref=e382]:
          - paragraph [ref=e383]:
            - link "Accessibility" [ref=e384] [cursor=pointer]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e385]: "|"
            - button "Cookie Settings" [ref=e386] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e387]: "|"
            - link "Legal Disclaimers" [ref=e388] [cursor=pointer]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e389]: "|"
            - link "Privacy Notice" [ref=e390] [cursor=pointer]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e391]: "|"
            - link "Terms and Conditions" [ref=e392] [cursor=pointer]:
              - /url: /terms-and-conditions
          - paragraph [ref=e393]: Copyright © 2026 Mattamy Homes. All rights reserved.
```

# Test source

```ts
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
  723 |   /** Lets the chat widget stay on screen, for a test that talks to the chatbot itself. */
  724 |   protected async allowChatWidget(): Promise<void> {
  725 |     await this.overlays.allowChatWidget();
  726 |   }
  727 | 
  728 |   /** Ensures the configured header country is selected when the selector is visible. */
  729 |   protected async ensureConfiguredCountrySelected(overrideLocation?: LocationKey): Promise<void> {
  730 |     const location = getLocationConfig(overrideLocation ?? this.locationOverride);
  731 |     const expectedCountry = location.country === 'USA' ? 'USA' : 'CANADA';
  732 |     const countrySelector = this.page.locator('button[aria-label^="Select your country."]').first();
  733 | 
  734 |     if (!(await countrySelector.isVisible({ timeout: 5000 }).catch(() => false))) {
  735 |       return;
  736 |     }
  737 | 
  738 |     // A full-screen modal can cover this control and intercept the click.
  739 |     await this.overlays.dismissBlockingModalIfPresent();
  740 | 
  741 |     const currentLabel = await countrySelector.getAttribute('aria-label').catch(() => '');
  742 |     const currentText = await countrySelector.innerText().catch(() => '');
  743 | 
  744 |     if (
  745 |       new RegExp(`${expectedCountry} country is selected`, 'i').test(currentLabel ?? '') ||
  746 |       new RegExp(`^\\s*${expectedCountry}\\s*$`, 'i').test(currentText)
  747 |     ) {
  748 |       return;
  749 |     }
  750 | 
> 751 |     await countrySelector.click();
      |                           ^ TimeoutError: locator.click: Timeout 30000ms exceeded.
  752 |     await this.settle(500);
  753 | 
  754 |     // Options are named by aria-label ("Country selector. USA"), not their visible text.
  755 |     const expectedCountryButton = this.page
  756 |       .getByRole('button', { name: new RegExp(`^Country selector\\.\\s*${expectedCountry}$`, 'i') })
  757 |       .last();
  758 | 
  759 |     // Fail here if the dropdown never opened, rather than as a confusing poll failure below.
  760 |     await expect(
  761 |       expectedCountryButton,
  762 |       `${expectedCountry} option should appear in the country selector after opening it ` +
  763 |         `(selector currently reads "${currentLabel ?? currentText}")`,
  764 |     ).toBeVisible({ timeout: 5000 });
  765 | 
  766 |     await expectedCountryButton.click();
  767 |     await this.waitForPageReady();
  768 | 
  769 |     await expect
  770 |       .poll(
  771 |         async () => {
  772 |           const label = await countrySelector.getAttribute('aria-label').catch(() => '');
  773 |           const text = await countrySelector.innerText().catch(() => '');
  774 |           return `${label} ${text}`;
  775 |         },
  776 |         {
  777 |           message: `Header country selector should show ${expectedCountry}`,
  778 |           timeout: 10000,
  779 |         },
  780 |       )
  781 |       .toMatch(new RegExp(`${expectedCountry}(?: country is selected)?`, 'i'));
  782 |   }
  783 | 
  784 |   // Scroll Handler
  785 | 
  786 |   /** Scrolls an element to the middle of the screen and lets the page settle. */
  787 |   protected async scrollTo(locator: Locator): Promise<void> {
  788 |     await locator.waitFor({ state: 'attached', timeout: 10000 });
  789 | 
  790 |     // Twice: on phones the notification banner collapses on first scroll, shifting the target under it.
  791 |     for (let pass = 0; pass < 2; pass++) {
  792 |       await locator.evaluate((el) => {
  793 |         el.scrollIntoView({
  794 |           behavior: 'auto',
  795 |           block: 'center',
  796 |           inline: 'nearest',
  797 |         });
  798 |       });
  799 | 
  800 |       await this.settle(pass === 0 ? 400 : 800);
  801 |     }
  802 |   }
  803 |   // Helper
  804 | 
  805 |   /** Turns a relative href into a full URL against the current page. */
  806 |   protected buildFullUrl(relativeUrl: string | null): string {
  807 |     return buildAbsoluteUrl(relativeUrl, this.page.url());
  808 |   }
  809 | 
  810 |   /** Formats a number as a currency price. */
  811 |   protected formatPrice(price: number): string {
  812 |     return formatCurrencyPrice(price);
  813 |   }
  814 | 
  815 |   // Utils
  816 | 
  817 |   /** Scrolls an element into view, clicks it, and waits for the page to settle. */
  818 |   protected async clickElement(locator: Locator): Promise<void> {
  819 |     await locator.scrollIntoViewIfNeeded();
  820 | 
  821 |     await Promise.all([
  822 |       this.waitForPageReady(), // SPA-safe wait
  823 |       locator.click(),
  824 |     ]);
  825 |   }
  826 | 
  827 |   /** Scrolls an element to the viewport centre so sticky bars cannot cover it before a click. */
  828 |   protected async scrollIntoCenter(locator: Locator): Promise<void> {
  829 |     await locator
  830 |       .evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'nearest' }))
  831 |       .catch(() => undefined);
  832 |     await this.settle(300);
  833 |   }
  834 | 
  835 |   /** Returns whether a section is visible, without failing when it is not. */
  836 |   protected async isSectionVisible(locator: Locator, timeout = 7000): Promise<boolean> {
  837 |     try {
  838 |       await expect(locator).toBeVisible({ timeout });
  839 |       return true;
  840 |     } catch {
  841 |       return false;
  842 |     }
  843 |   }
  844 | 
  845 |   /** Normalizes text for reliable comparisons. */
  846 |   protected normalizeText(text: string): string {
  847 |     return normalizeComparableText(text);
  848 |   }
  849 | 
  850 |   /** Formats a price the way the site labels it. */
  851 |   protected formatPriceToUiLabel(price: number): string {
```