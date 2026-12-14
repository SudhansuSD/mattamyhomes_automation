# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: staticLegalPages.spec.ts >> Mattamy Homes - Static Legal and Policy Pages >> @smoke @regression | ALL | Privacy Policies page should load with valid static content
- Location: tests/staticLegalPages.spec.ts:23:9

# Error details

```
Error: Privacy Policies title should match expected value

expect(page).toHaveTitle(expected) failed

Expected pattern: /Privacy Policy \| Mattamy Homes/i
Received string:  "Privacy Notice | Mattamy Homes"
Timeout: 15000ms

Call log:
  - Privacy Policies title should match expected value with timeout 15000ms
    18 × unexpected value "Privacy Notice | Mattamy Homes"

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
          - link "Design Studio" [ref=e20] [cursor=pointer]:
            - /url: /design-studio
            - paragraph [ref=e21]: Design Studio
          - button "Homebuying" [ref=e24] [cursor=pointer]:
            - paragraph [ref=e25]:
              - text: Homebuying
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
          - button "Select your country. USA country is selected" [ref=e47] [cursor=pointer]:
            - generic [ref=e49]: USA
            - img [ref=e51]
    - main [ref=e53]:
      - link "Back" [ref=e56] [cursor=pointer]:
        - /url: /
        - button "Back" [ref=e57]:
          - img [ref=e58]
        - generic [ref=e60]: Find Your Dream Home
      - heading "Mattamy Homes Privacy Notice" [level=1] [ref=e65]
      - generic [ref=e68]:
        - heading "Privacy Notice" [level=2] [ref=e69]
        - link "Privacy Notice Click Here" [ref=e72] [cursor=pointer]:
          - /url: /privacy-policy
          - generic [ref=e73]: Click Here
      - generic [ref=e76]:
        - heading "SMS Privacy Notice" [level=2] [ref=e77]
        - link "SMS Privacy Notice Click Here" [ref=e80] [cursor=pointer]:
          - /url: /sms-privacy-policy
          - generic [ref=e81]: Click Here
      - generic [ref=e84]:
        - heading "SMS Terms of Service" [level=2] [ref=e85]
        - link "SMS Terms of Service Click Here" [ref=e88] [cursor=pointer]:
          - /url: /sms-terms-of-service
          - generic [ref=e89]: Click Here
    - contentinfo "footer" [ref=e90]:
      - generic [ref=e92]:
        - generic [ref=e93]:
          - generic [ref=e94]:
            - heading "Explore" [level=2] [ref=e95]
            - list [ref=e97]:
              - listitem [ref=e98]:
                - link "Mattamy Homes USA" [ref=e99] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e100]:
                - link "Mattamy Homes Canada" [ref=e101] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e102]:
                - link "Design Studio" [ref=e103] [cursor=pointer]:
                  - /url: /design-studio
              - listitem [ref=e104]:
                - link "Customer Care" [ref=e105] [cursor=pointer]:
                  - /url: /customer-care
              - listitem [ref=e106]:
                - link "Blog" [ref=e107] [cursor=pointer]:
                  - /url: /blog
          - generic [ref=e109]:
            - heading "About Mattamy" [level=2] [ref=e110]
            - list [ref=e112]:
              - listitem [ref=e113]:
                - link "About Us" [ref=e114] [cursor=pointer]:
                  - /url: /about/about-mattamy
              - listitem [ref=e115]:
                - link "Contact Us" [ref=e116] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e117]:
                - link "Careers" [ref=e118] [cursor=pointer]:
                  - /url: /about/careers
              - listitem [ref=e119]:
                - link "Media and Investor Relations" [ref=e120] [cursor=pointer]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e122]:
            - heading "Connect With Us" [level=2] [ref=e123]
            - generic [ref=e125]:
              - link "Facebook (opens in a new tab)" [ref=e126] [cursor=pointer]:
                - /url: https://www.facebook.com/MattamyHomesUSA
                - img [ref=e127]
              - link "Instagram (opens in a new tab)" [ref=e129] [cursor=pointer]:
                - /url: https://www.instagram.com/mattamyhomesusa/
                - img [ref=e130]
              - link "Youtube (opens in a new tab)" [ref=e132] [cursor=pointer]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e133]
              - link "Pinterest (opens in a new tab)" [ref=e135] [cursor=pointer]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e136]
              - link "Linkedin (opens in a new tab)" [ref=e138] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e139]
        - generic [ref=e142]:
          - paragraph [ref=e143]:
            - link "Accessibility" [ref=e144] [cursor=pointer]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e145]: "|"
            - button "Cookie Settings" [ref=e146] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e147]: "|"
            - link "Legal Disclaimers" [ref=e148] [cursor=pointer]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e149]: "|"
            - link "Privacy Notice" [ref=e150] [cursor=pointer]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e151]: "|"
            - link "Terms and Conditions" [ref=e152] [cursor=pointer]:
              - /url: /terms-and-conditions
          - paragraph [ref=e153]:
            - img "copyright disclaimer logo" [ref=e154]
            - text: Copyright © 2026 Mattamy Homes. All rights reserved.
```

# Test source

```ts
  438 |     description: string,
  439 |     options: { timeout?: number; state?: 'visible' | 'attached' } = {},
  440 |   ): Promise<boolean> {
  441 |     const { timeout = 5000, state = 'visible' } = options;
  442 | 
  443 |     // waitFor, not isVisible(): isVisible() ignores its timeout, so a slow section would read as absent.
  444 |     const present = await locator
  445 |       .first()
  446 |       .waitFor({ state, timeout })
  447 |       .then(() => true)
  448 |       .catch(() => false);
  449 | 
  450 |     return (await this.requireFeature(present || null, feature, description)) !== null;
  451 |   }
  452 | 
  453 |   /** Like isFeaturePresent for an already-resolved value; returns it, or null when declared optional. */
  454 |   protected async requireFeature<T>(
  455 |     value: T | null | undefined,
  456 |     feature: FeatureKey,
  457 |     description: string,
  458 |   ): Promise<T | null> {
  459 |     const { value: resolved, skipMessage } = resolveFeature(
  460 |       value,
  461 |       feature,
  462 |       description,
  463 |       this.locationKey,
  464 |       this.page.url(),
  465 |     );
  466 | 
  467 |     if (skipMessage) {
  468 |       await this.reportValue(skipMessage);
  469 |     }
  470 | 
  471 |     return resolved;
  472 |   }
  473 | 
  474 |   /** Returns the first usable candidate locator, reporting any fallback as selector drift; else the primary. */
  475 |   protected async healLocator(
  476 |     label: string,
  477 |     candidates: SelfHealingLocatorCandidate[],
  478 |     options: SelfHealingLocatorOptions = {},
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
> 538 |       await expect(this.page, label).toHaveTitle(expectedTitle);
      |                                      ^ Error: Privacy Policies title should match expected value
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
  579 |       await expect(locator, label).toBeVisible({ timeout });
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
```