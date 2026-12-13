# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: footerNavigation.spec.ts >> Footer Navigation - ALL >> @smoke @regression | ALL | Footer should be visible with Privacy Policy link
- Location: tests/footerNavigation.spec.ts:38:7

# Error details

```
Error: Privacy Policy footer link should be visible

expect(locator).toBeVisible() failed

Locator: getByRole('link', { name: /Privacy Policy/i })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Privacy Policy footer link should be visible with timeout 10000ms
  - waiting for getByRole('link', { name: /Privacy Policy/i })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic:
    - link "Skip to main content" [ref=e2] [cursor=pointer]
    - link "Skip to footer" [ref=e3] [cursor=pointer]
  - region "national notification" [ref=e6]:
    - paragraph [ref=e11]:
      - link "MOVE Save with a Limited-Time Low Rate + All Closing Costs Covered – Going On Now" [ref=e12] [cursor=pointer]:
        - /url: https://mattamyhomes.com/promos/move?no-disclaimer
        - img "MOVE" [ref=e13]
        - generic [ref=e14]: Save with a Limited-Time Low Rate + All Closing Costs Covered – Going On Now
  - generic [ref=e16]:
    - banner [ref=e17]:
      - generic [ref=e18]:
        - link "Mattamy logo. Go to HomePage" [ref=e19] [cursor=pointer]:
          - /url: /
          - figure [ref=e20]:
            - img "Mattamy logo" [ref=e21]
        - navigation [ref=e22]:
          - generic [ref=e23]:
            - button "Find Your Dream Home" [ref=e25] [cursor=pointer]:
              - paragraph [ref=e26]:
                - text: Find Your Dream Home
                - img [ref=e27]
            - generic:
              - generic:
                - generic:
                  - generic:
                    - button:
                      - generic:
                        - text: Arizona
                        - generic:
                          - img
                  - generic:
                    - button:
                      - menuitem:
                        - text: Phoenix
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Tucson
                        - generic:
                          - img
                - generic:
                  - generic:
                    - button:
                      - generic:
                        - text: Florida
                        - generic:
                          - img
                  - generic:
                    - button:
                      - menuitem:
                        - text: Bradenton
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Fort Lauderdale
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Jacksonville-St. Augustine
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Naples-Fort Myers
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Orlando
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Palm Beach
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Palm City-Stuart
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Port St. Lucie
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Sarasota
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Tampa
                        - generic:
                          - img
                - generic:
                  - generic:
                    - button:
                      - generic:
                        - text: North Carolina
                        - generic:
                          - img
                  - generic:
                    - button:
                      - menuitem:
                        - text: Charlotte
                        - generic:
                          - img
                    - button:
                      - menuitem:
                        - text: Raleigh
                        - generic:
                          - img
                - generic:
                  - generic:
                    - button:
                      - generic:
                        - text: Texas
                        - generic:
                          - img
                  - generic:
                    - button:
                      - menuitem:
                        - text: Dallas-Fort Worth
                        - generic:
                          - img
          - link "Design Studio" [ref=e30] [cursor=pointer]:
            - /url: /design-studio
            - paragraph [ref=e31]: Design Studio
          - button "Homebuying" [ref=e34] [cursor=pointer]:
            - paragraph [ref=e35]:
              - text: Homebuying
              - img [ref=e36]
          - link "Customer Care" [ref=e39] [cursor=pointer]:
            - /url: /customer-care
            - paragraph [ref=e40]: Customer Care
          - button "About" [ref=e43] [cursor=pointer]:
            - paragraph [ref=e44]:
              - text: About
              - img [ref=e45]
          - link "Contact Us" [ref=e48] [cursor=pointer]:
            - /url: /contact
            - paragraph [ref=e49]: Contact Us
        - generic [ref=e50]:
          - button "Go to Favorites Page" [ref=e51] [cursor=pointer]:
            - img "Favorite Icon" [ref=e52]
          - button "Select your country. USA country is selected" [ref=e57] [cursor=pointer]:
            - generic [ref=e59]: USA
            - img [ref=e61]
    - link "Navigate to Top." [ref=e63] [cursor=pointer]:
      - img [ref=e64]
    - main [ref=e66]:
      - generic [ref=e67]:
        - generic:
          - heading "Home. Where life's moments matter most." [level=1]
          - generic: Find your new home and make memories that matter.
          - textbox "Search by City, Community, Plan, or QMI name" [ref=e73]
          - link "Navigate to more information on this page." [ref=e74] [cursor=pointer]:
            - img [ref=e75]
        - button "Pause the video" [ref=e77] [cursor=pointer]
      - generic [ref=e85]:
        - img "Large white kitchen with vertical white cabinets, a large white island and round, grey bar stools." [ref=e90]
        - generic [ref=e93]:
          - heading "Designed with you in mind" [level=2] [ref=e94]
          - generic [ref=e95]: Our committed focus on how people really live informs each step of every home we build. From our modern, timeless and charming architecture to the spacious, bright and inviting floorplans and the communities with green space and wellness opportunities, your satisfaction is our priority. Our dedicated team of professionals is ready to build the new home of your dreams, where you can make lasting memories.
          - link "Get to know us" [ref=e97] [cursor=pointer]:
            - /url: /about/about-mattamy
            - generic [ref=e98]: Get to know us
      - generic [ref=e100]:
        - heading "Explore our locations near you" [level=2] [ref=e101]
        - generic [ref=e102]: We build homes in hundreds of communities across North America. Explore our locations and find the home and area that best fit your lifestyle.
        - generic [ref=e103]:
          - generic [ref=e106]:
            - generic [ref=e112]:
              - generic [ref=e114]:
                - link "Bradenton Florida Experience laid-back Gulf Coast living in Bradenton, with beautiful beaches, waterfront recreation, vibrant culture, and easy access to Sarasota and Tampa. View Bradenton information.":
                  - /url: /florida/bradenton
                  - img "Bradenton, Bridge, Ocean" [ref=e115] [cursor=pointer]
              - generic [ref=e117]:
                - paragraph [ref=e118]: Florida
                - heading "Bradenton" [level=2] [ref=e119]
              - link "Bradenton Florida Experience laid-back Gulf Coast living in Bradenton, with beautiful beaches, waterfront recreation, vibrant culture, and easy access to Sarasota and Tampa. View Bradenton information." [ref=e120] [cursor=pointer]:
                - /url: /florida/bradenton
                - generic [ref=e121]:
                  - paragraph [ref=e122]: Florida
                  - heading "Bradenton" [level=2] [ref=e123]
                  - paragraph [ref=e124]: Experience laid-back Gulf Coast living in Bradenton, with beautiful beaches, waterfront recreation, vibrant culture, and easy access to Sarasota and Tampa.
                - generic [ref=e126]: Find my home
            - generic [ref=e132]:
              - img [ref=e135] [cursor=pointer]
              - generic [ref=e137]:
                - paragraph [ref=e138]: North Carolina
                - heading [level=2] [ref=e139]: Charlotte
              - link [ref=e140] [cursor=pointer]:
                - /url: /north-carolina/charlotte
                - generic [ref=e141]:
                  - paragraph [ref=e142]: North Carolina
                  - heading [level=2] [ref=e143]: Charlotte
                  - paragraph [ref=e144]: Discover Charlotte, one of the Southeast's fastest-growing cities, known for its strong job market, vibrant culture, professional sports, and Southern charm.
                - generic [ref=e146]: Find my home
            - generic [ref=e152]:
              - img [ref=e155] [cursor=pointer]
              - generic [ref=e157]:
                - paragraph [ref=e158]: Texas
                - heading [level=2] [ref=e159]: Dallas-Fort Worth
              - link [ref=e160] [cursor=pointer]:
                - /url: /texas/dallas-fort-worth
                - generic [ref=e161]:
                  - paragraph [ref=e162]: Texas
                  - heading [level=2] [ref=e163]: Dallas-Fort Worth
                  - paragraph [ref=e164]: Experience the Dallas-Fort Worth Metroplex, where thriving business, top entertainment, professional sports, and diverse communities meet.
                - generic [ref=e166]: Find my home
            - generic [ref=e172]:
              - img [ref=e175] [cursor=pointer]
              - generic [ref=e177]:
                - paragraph [ref=e178]: Florida
                - heading [level=2] [ref=e179]: Fort Lauderdale
              - link [ref=e180] [cursor=pointer]:
                - /url: /florida/fort-lauderdale
                - generic [ref=e181]:
                  - paragraph [ref=e182]: Florida
                  - heading [level=2] [ref=e183]: Fort Lauderdale
                  - paragraph [ref=e184]: Enjoy Fort Lauderdale's beautiful beaches, boating lifestyle, vibrant dining scene, and year-round sunshine in a top South Florida coastal destination.
                - generic [ref=e186]: Find my home
            - generic [ref=e192]:
              - img [ref=e195] [cursor=pointer]
              - generic [ref=e197]:
                - paragraph [ref=e198]: Florida
                - heading [level=2] [ref=e199]: Jacksonville-St. Augustine
              - link [ref=e200] [cursor=pointer]:
                - /url: /florida/jacksonville-st-augustine
                - generic [ref=e201]:
                  - paragraph [ref=e202]: Florida
                  - heading [level=2] [ref=e203]: Jacksonville-St. Augustine
                  - paragraph [ref=e204]: Discover Florida's First Coast with Jacksonville's vibrant city life, St. Augustine's historic charm, beautiful beaches, and outdoor recreation.
                - generic [ref=e206]: Find my home
            - generic [ref=e212]:
              - img [ref=e215] [cursor=pointer]
              - generic [ref=e217]:
                - paragraph [ref=e218]: Florida
                - heading [level=2] [ref=e219]: Naples-Fort Myers
              - link [ref=e220] [cursor=pointer]:
                - /url: /florida/naples-fort-myers
                - generic [ref=e221]:
                  - paragraph [ref=e222]: Florida
                  - heading [level=2] [ref=e223]: Naples-Fort Myers
                  - paragraph [ref=e224]: Experience Southwest Florida living with pristine Gulf beaches, championship golf, outdoor recreation, and relaxed coastal lifestyles in Naples and Fort Myers.
                - generic [ref=e226]: Find my home
            - generic [ref=e232]:
              - img [ref=e235] [cursor=pointer]
              - generic [ref=e237]:
                - paragraph [ref=e238]: Florida
                - heading [level=2] [ref=e239]: Orlando
              - link [ref=e240] [cursor=pointer]:
                - /url: /florida/orlando
                - generic [ref=e241]:
                  - paragraph [ref=e242]: Florida
                  - heading [level=2] [ref=e243]: Orlando
                  - paragraph [ref=e244]: Live in the heart of Central Florida, where Orlando offers world-famous attractions, a growing economy, diverse communities, and year-round entertainment.
                - generic [ref=e246]: Find my home
            - generic [ref=e252]:
              - img [ref=e255] [cursor=pointer]
              - generic [ref=e257]:
                - paragraph [ref=e258]: Florida
                - heading [level=2] [ref=e259]: Palm Beach
              - link [ref=e260] [cursor=pointer]:
                - /url: /florida/palm-beach
                - generic [ref=e261]:
                  - paragraph [ref=e262]: Florida
                  - heading [level=2] [ref=e263]: Palm Beach
                  - paragraph [ref=e264]: Discover Palm Beach County, known for beautiful beaches, upscale shopping, world-class dining, and a vibrant coastal lifestyle in South Florida.
                - generic [ref=e266]: Find my home
            - generic [ref=e272]:
              - img [ref=e275] [cursor=pointer]
              - generic [ref=e277]:
                - paragraph [ref=e278]: Florida
                - heading [level=2] [ref=e279]: Palm City-Stuart
              - link [ref=e280] [cursor=pointer]:
                - /url: /florida/palm-city-stuart
                - generic [ref=e281]:
                  - paragraph [ref=e282]: Florida
                  - heading [level=2] [ref=e283]: Palm City-Stuart
                  - paragraph [ref=e284]: Enjoy the natural beauty of Florida's Treasure Coast with waterfront living, boating, fishing, and the small-town charm of Palm City and Stuart.
                - generic [ref=e286]: Find my home
            - generic [ref=e292]:
              - img [ref=e295] [cursor=pointer]
              - generic [ref=e297]:
                - paragraph [ref=e298]: Arizona
                - heading [level=2] [ref=e299]: Phoenix
              - link [ref=e300] [cursor=pointer]:
                - /url: /arizona/phoenix
                - generic [ref=e301]:
                  - paragraph [ref=e302]: Arizona
                  - heading [level=2] [ref=e303]: Phoenix
                  - paragraph [ref=e304]: Experience life in Phoenix, where stunning desert landscapes, a thriving economy, championship golf, and year-round recreation embody the Southwest lifestyle.
                - generic [ref=e306]: Find my home
            - generic [ref=e312]:
              - img [ref=e315] [cursor=pointer]
              - generic [ref=e317]:
                - paragraph [ref=e318]: Florida
                - heading [level=2] [ref=e319]: Port St. Lucie
              - link [ref=e320] [cursor=pointer]:
                - /url: /florida/port-st-lucie
                - generic [ref=e321]:
                  - paragraph [ref=e322]: Florida
                  - heading [level=2] [ref=e323]: Port St. Lucie
                  - paragraph [ref=e324]: Discover Port St. Lucie, one of Florida's fastest-growing cities, known for its scenic preserves, waterfront recreation, and a relaxed Treasure Coast lifestyle.
                - generic [ref=e326]: Find my home
            - generic [ref=e332]:
              - img [ref=e335] [cursor=pointer]
              - generic [ref=e337]:
                - paragraph [ref=e338]: North Carolina
                - heading [level=2] [ref=e339]: Raleigh
              - link [ref=e340] [cursor=pointer]:
                - /url: /north-carolina/raleigh
                - generic [ref=e341]:
                  - paragraph [ref=e342]: North Carolina
                  - heading [level=2] [ref=e343]: Raleigh
                  - paragraph [ref=e344]: Enjoy life in Raleigh, a thriving city within North Carolina's Research Triangle known for excellent career opportunities, top universities, and Southern charm.
                - generic [ref=e346]: Find my home
            - generic [ref=e352]:
              - img [ref=e355] [cursor=pointer]
              - generic [ref=e357]:
                - paragraph [ref=e358]: Florida
                - heading [level=2] [ref=e359]: Sarasota
              - link [ref=e360] [cursor=pointer]:
                - /url: /florida/sarasota
                - generic [ref=e361]:
                  - paragraph [ref=e362]: Florida
                  - heading [level=2] [ref=e363]: Sarasota
                  - paragraph [ref=e364]: Experience Sarasota's award-winning beaches, vibrant arts and culture scene, waterfront living, and year-round outdoor recreation on Florida's Gulf Coast.
                - generic [ref=e366]: Find my home
            - generic [ref=e372]:
              - img [ref=e375] [cursor=pointer]
              - generic [ref=e377]:
                - paragraph [ref=e378]: Florida
                - heading [level=2] [ref=e379]: Tampa
              - link [ref=e380] [cursor=pointer]:
                - /url: /florida/tampa
                - generic [ref=e381]:
                  - paragraph [ref=e382]: Florida
                  - heading [level=2] [ref=e383]: Tampa
                  - paragraph [ref=e384]: Discover Tampa's thriving economy, vibrant downtown, waterfront lifestyle, professional sports, endless entertainment, and abundant outdoor adventure.
                - generic [ref=e386]: Find my home
            - generic [ref=e392]:
              - img [ref=e395] [cursor=pointer]
              - generic [ref=e397]:
                - paragraph [ref=e398]: Arizona
                - heading [level=2] [ref=e399]: Tucson
              - link [ref=e400] [cursor=pointer]:
                - /url: /arizona/tucson
                - generic [ref=e401]:
                  - paragraph [ref=e402]: Arizona
                  - heading [level=2] [ref=e403]: Tucson
                  - paragraph [ref=e404]: Experience Tucson's breathtaking desert landscapes, rich Southwestern heritage, renowned outdoor recreation, and year-round sunshine in Southern Arizona.
                - generic [ref=e406]: Find my home
          - button "Previous story panel.":
            - img
          - button "Next story panel." [ref=e407] [cursor=pointer]:
            - img [ref=e408]
    - contentinfo "footer" [ref=e410]:
      - generic [ref=e412]:
        - generic [ref=e413]:
          - generic [ref=e414]:
            - heading "Explore" [level=2] [ref=e415]
            - list [ref=e417]:
              - listitem [ref=e418]:
                - link "Mattamy Homes USA" [ref=e419] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e420]:
                - link "Mattamy Homes Canada" [ref=e421] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e422]:
                - link "Design Studio" [ref=e423] [cursor=pointer]:
                  - /url: /design-studio
              - listitem [ref=e424]:
                - link "Customer Care" [ref=e425] [cursor=pointer]:
                  - /url: /customer-care
              - listitem [ref=e426]:
                - link "Blog" [ref=e427] [cursor=pointer]:
                  - /url: /blog
          - generic [ref=e429]:
            - heading "About Mattamy" [level=2] [ref=e430]
            - list [ref=e432]:
              - listitem [ref=e433]:
                - link "About Us" [ref=e434] [cursor=pointer]:
                  - /url: /about/about-mattamy
              - listitem [ref=e435]:
                - link "Contact Us" [ref=e436] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e437]:
                - link "Careers" [ref=e438] [cursor=pointer]:
                  - /url: /about/careers
              - listitem [ref=e439]:
                - link "Media and Investor Relations" [ref=e440] [cursor=pointer]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e442]:
            - heading "Connect With Us" [level=2] [ref=e443]
            - generic [ref=e445]:
              - link "Facebook (opens in a new tab)" [ref=e446] [cursor=pointer]:
                - /url: https://www.facebook.com/MattamyHomesUSA
                - img [ref=e447]
              - link "Instagram (opens in a new tab)" [ref=e449] [cursor=pointer]:
                - /url: https://www.instagram.com/mattamyhomesusa/
                - img [ref=e450]
              - link "Youtube (opens in a new tab)" [ref=e452] [cursor=pointer]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e453]
              - link "Pinterest (opens in a new tab)" [ref=e455] [cursor=pointer]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e456]
              - link "Linkedin (opens in a new tab)" [ref=e458] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e459]
        - generic [ref=e462]:
          - paragraph [ref=e463]:
            - link "Accessibility" [ref=e464] [cursor=pointer]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e465]: "|"
            - button "Cookie Settings" [ref=e466] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e467]: "|"
            - link "Legal Disclaimers" [ref=e468] [cursor=pointer]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e469]: "|"
            - link "Privacy Notice" [ref=e470] [cursor=pointer]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e471]: "|"
            - link "Terms and Conditions" [ref=e472] [cursor=pointer]:
              - /url: /terms-and-conditions
          - paragraph [ref=e473]:
            - img "copyright disclaimer logo" [ref=e474]
            - text: Copyright © 2026 Mattamy Homes. All rights reserved.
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
      |                                    ^ Error: Privacy Policy footer link should be visible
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