# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: communityPage.spec.ts >> Community Detail - Yorkville >> Lead Form >> Get Information Form Validation >> @smoke @regression | CAN | Validate community sideModalForm fields
- Location: tests/communityPage.spec.ts:99:11

# Error details

```
Error: Email required-field error should be visible

expect(locator).toBeVisible() failed

Locator: locator('#ModalForm, [id*="ModalForm"], .ReactModal__Content, [role="dialog"], aside, [class*="drawer" i], [class*="sidebar" i]').filter({ visible: true }).filter({ has: locator('button[type="submit"], input[type="submit"], button:has-text("Submit"), [role="button"]:has-text("Submit")') }).and(locator(':not([aria-label*="promotion" i]):not([aria-label*="notification" i])')).first().getByText(/Email\s*(?:is\s*)?Required/i).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Email required-field error should be visible with timeout 10000ms
  - waiting for locator('#ModalForm, [id*="ModalForm"], .ReactModal__Content, [role="dialog"], aside, [class*="drawer" i], [class*="sidebar" i]').filter({ visible: true }).filter({ has: locator('button[type="submit"], input[type="submit"], button:has-text("Submit"), [role="button"]:has-text("Submit")') }).and(locator(':not([aria-label*="promotion" i]):not([aria-label*="notification" i])')).first().getByText(/Email\s*(?:is\s*)?Required/i).first()

```

```
Error: Zip/Postal Code required-field error should be visible

expect(locator).toBeVisible() failed

Locator: locator('#ModalForm, [id*="ModalForm"], .ReactModal__Content, [role="dialog"], aside, [class*="drawer" i], [class*="sidebar" i]').filter({ visible: true }).filter({ has: locator('button[type="submit"], input[type="submit"], button:has-text("Submit"), [role="button"]:has-text("Submit")') }).and(locator(':not([aria-label*="promotion" i]):not([aria-label*="notification" i])')).first().getByText(/Zip\/Postal Code\s*(?:is\s*)?Required/i).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Zip/Postal Code required-field error should be visible with timeout 10000ms
  - waiting for locator('#ModalForm, [id*="ModalForm"], .ReactModal__Content, [role="dialog"], aside, [class*="drawer" i], [class*="sidebar" i]').filter({ visible: true }).filter({ has: locator('button[type="submit"], input[type="submit"], button:has-text("Submit"), [role="button"]:has-text("Submit")') }).and(locator(':not([aria-label*="promotion" i]):not([aria-label*="notification" i])')).first().getByText(/Zip\/Postal Code\s*(?:is\s*)?Required/i).first()

```

```
Error: Required-field error audit should have no assertion failures

expect(received).toHaveLength(expected)

Expected length: 0
Received length: 2
Received array:  [{"cause": undefined, "message": "Error: Email required-field error should be visible·
expect(locator).toBeVisible() failed·
Locator: locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/Email\\s*(?:is\\s*)?Required/i).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found·
Call log:
  - Email required-field error should be visible with timeout 10000ms
  - waiting for locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/Email\\s*(?:is\\s*)?Required/i).first()
", "stack": "Error: Email required-field error should be visible·
expect(locator).toBeVisible() failed·
Locator: locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/Email\\s*(?:is\\s*)?Required/i).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found·
Call log:
  - Email required-field error should be visible with timeout 10000ms
  - waiting for locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/Email\\s*(?:is\\s*)?Required/i).first()·
    at expectRequiredErrorsInForm (/__w/mattamyhomes_automation/mattamyhomes_automation/utils/leadform/leadFormHelper.ts:521:8)
    at expectSideModalFormFields (/__w/mattamyhomes_automation/mattamyhomes_automation/utils/leadform/leadFormHelper.ts:642:3)
    at /__w/mattamyhomes_automation/mattamyhomes_automation/pages/CommunityPage.ts:1184:7
    at CommunityPage.verifySideModalFormFields (/__w/mattamyhomes_automation/mattamyhomes_automation/pages/CommunityPage.ts:1175:5)
    at /__w/mattamyhomes_automation/mattamyhomes_automation/tests/communityPage.spec.ts:101:11
    at /__w/mattamyhomes_automation/mattamyhomes_automation/tests/communityPage.spec.ts:100:9"}, {"cause": undefined, "message": "Error: Zip/Postal Code required-field error should be visible·
expect(locator).toBeVisible() failed·
Locator: locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/Zip\\/Postal Code\\s*(?:is\\s*)?Required/i).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found·
Call log:
  - Zip/Postal Code required-field error should be visible with timeout 10000ms
  - waiting for locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/Zip\\/Postal Code\\s*(?:is\\s*)?Required/i).first()
", "stack": "Error: Zip/Postal Code required-field error should be visible·
expect(locator).toBeVisible() failed·
Locator: locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/Zip\\/Postal Code\\s*(?:is\\s*)?Required/i).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found·
Call log:
  - Zip/Postal Code required-field error should be visible with timeout 10000ms
  - waiting for locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/Zip\\/Postal Code\\s*(?:is\\s*)?Required/i).first()·
    at expectRequiredErrorsInForm (/__w/mattamyhomes_automation/mattamyhomes_automation/utils/leadform/leadFormHelper.ts:521:8)
    at expectSideModalFormFields (/__w/mattamyhomes_automation/mattamyhomes_automation/utils/leadform/leadFormHelper.ts:642:3)
    at /__w/mattamyhomes_automation/mattamyhomes_automation/pages/CommunityPage.ts:1184:7
    at CommunityPage.verifySideModalFormFields (/__w/mattamyhomes_automation/mattamyhomes_automation/pages/CommunityPage.ts:1175:5)
    at /__w/mattamyhomes_automation/mattamyhomes_automation/tests/communityPage.spec.ts:101:11
    at /__w/mattamyhomes_automation/mattamyhomes_automation/tests/communityPage.spec.ts:100:9"}]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic:
    - link "Skip to main content" [ref=e2] [cursor=pointer]
    - link "Skip to footer" [ref=e3] [cursor=pointer]
  - region "national notification" [ref=e6]:
    - generic [ref=e11]:
      - text: Government Tax Rebates Available on New Homes!
      - link "Learn More" [ref=e12]:
        - /url: http://mattamyhomes.com/promos/government-rebates
  - generic [ref=e14]:
    - banner [ref=e15]:
      - generic [ref=e16]:
        - link "Yorkville Mattamy logo in Calgary Alberta by Mattamy Homes. Go to HomePage" [ref=e17]:
          - /url: /
          - figure [ref=e18]:
            - img "Yorkville Mattamy logo in Calgary Alberta by Mattamy Homes" [ref=e19]
        - button "Navigation menu." [ref=e20] [cursor=pointer]:
          - img [ref=e21]
    - main [ref=e23]:
      - generic [ref=e25]:
        - generic [ref=e27]: Yorkville
        - generic [ref=e28]:
          - link [ref=e29] [cursor=pointer]:
            - generic [ref=e30]: Contact Us
          - link [ref=e31] [cursor=pointer]:
            - generic [ref=e32]: STAY UPDATED
      - generic [ref=e35]:
        - paragraph [ref=e36]: Now Selling
        - generic [ref=e37]:
          - heading "Yorkville" [level=1] [ref=e38]
          - button "Add to favorites" [ref=e40] [cursor=pointer]:
            - img [ref=e41]
        - generic [ref=e43]: Discover Yorkville, where timeless architecture, sustainable design, and a vibrant Central Park bring every season to life.
        - button "Stay updated about this community" [ref=e44] [cursor=pointer]:
          - generic [ref=e45]: STAY UPDATED
      - region "Sales center contact and quick links" [ref=e48]:
        - generic [ref=e49]:
          - heading "Mattamy Store" [level=2] [ref=e50]
          - generic [ref=e51]:
            - generic [ref=e52]: 19515 Sheriff King Street SW, Calgary, AB T2X 0T9
            - generic [ref=e53]: 403-471-1538
          - generic [ref=e54]:
            - link "Call 403-471-1538" [ref=e55] [cursor=pointer]:
              - /url: tel:4034711538
              - img "Call Icon" [ref=e56]
            - link "Email sls_yorkville@mattamycorp.com" [ref=e58] [cursor=pointer]:
              - /url: mailto:sls_yorkville@mattamycorp.com
              - img "Mail Icon" [ref=e59]
            - button "Hours" [ref=e62] [cursor=pointer]
            - link "Get directions to sales center, opens in new tab" [ref=e63] [cursor=pointer]:
              - /url: https://www.google.com/maps/place/Mattamy+Homes+-+Yorkville/@50.8764291,-114.073834,17z/data=!3m1!4b1!4m6!3m5!1s0x537175ed93d2f151:0x403a433574372d94!8m2!3d50.8764257!4d-114.0712591!16s%2Fg%2F11gf31szvt?entry=ttu&g_ep=EgoyMDI1MDIyNC4wIKXMDSoASAFQAw%3D%3D
              - img "Map Location Icon" [ref=e64]
              - generic [ref=e66]: Directions
        - generic [ref=e68]:
          - link "View 26 Floorplans" [ref=e69]:
            - /url: /search?productType=plan&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
          - link "View 4 Quick Move-Ins" [ref=e70]:
            - /url: /search?productType=qmi&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
      - generic [ref=e72]:
        - generic [ref=e74]:
          - img "Yorkville logo Circular icon containing a minimalist drawing of mountains and the sun above the text reading \"Yorkville\"" [ref=e76]
          - generic [ref=e77]:
            - heading "Welcome to Yorkville in Calgary." [level=2] [ref=e78]
            - generic [ref=e79]:
              - generic [ref=e80]:
                - paragraph [ref=e82]: Yorkville is a community designed around memorable moments, meaningful connections and year-round enjoyment. At its heart is Calgary's only all-season central park, creating a vibrant backdrop for play, recreation and everyday gathering. Surround...
                - button "Show more" [ref=e83] [cursor=pointer]: More+
              - paragraph
              - paragraph
        - generic [ref=e85]:
          - heading "Home Details" [level=2] [ref=e86]
          - generic [ref=e87]:
            - img [ref=e88]
            - generic [ref=e90]:
              - generic [ref=e91]: Home Types
              - generic [ref=e92]: Attached | Townhome | Detached
          - generic [ref=e93]:
            - generic [ref=e94]:
              - img [ref=e95]
              - generic [ref=e97]:
                - generic [ref=e98]: Bedrooms
                - generic [ref=e99]: 3 - 5
            - generic [ref=e100]:
              - img [ref=e101]
              - generic [ref=e103]:
                - generic [ref=e104]: Full Bathrooms
                - generic [ref=e105]: 2 - 3
            - generic [ref=e106]:
              - img [ref=e107]
              - generic [ref=e120]:
                - generic [ref=e121]: Half Bathrooms
                - generic [ref=e122]: "1"
            - generic [ref=e123]:
              - img [ref=e124]
              - generic [ref=e126]:
                - generic [ref=e127]: Sq. Ft.
                - generic [ref=e128]: 1342 - 2875
            - generic [ref=e129]:
              - img [ref=e130]
              - generic [ref=e140]:
                - generic [ref=e141]: Stories
                - generic [ref=e142]: "2"
            - generic [ref=e143]:
              - img [ref=e144]
              - generic [ref=e151]:
                - generic [ref=e152]: Garages
                - generic [ref=e153]: "2"
      - generic [ref=e159]:
        - generic [ref=e160]:
          - heading "Sign Up For Community Updates" [level=3] [ref=e161]
          - generic [ref=e163]: Required fields are marked with *
          - separator [ref=e164]
        - group [ref=e165]:
          - generic [ref=e166]:
            - textbox [ref=e167]
            - textbox "company" [ref=e168]:
              - /placeholder: ""
            - generic [ref=e169]:
              - generic [ref=e170]: First name *
              - textbox "First name" [ref=e172]:
                - /placeholder: ""
            - generic [ref=e173]:
              - generic [ref=e174]: Last name *
              - textbox "Last name" [ref=e176]:
                - /placeholder: ""
            - generic [ref=e177]:
              - generic [ref=e178]: Email *
              - textbox "Email" [ref=e180]:
                - /placeholder: ""
            - generic [ref=e181]:
              - generic [ref=e182]: Country of Residence *
              - generic [ref=e183]:
                - combobox "Country of Residence" [ref=e184] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Canada"
                  - option "United States"
                  - option "Other"
                - generic:
                  - img
            - generic [ref=e185]:
              - generic [ref=e186]: Zip/Postal Code *
              - textbox "Zip/Postal Code" [ref=e188]:
                - /placeholder: ""
            - generic [ref=e189]:
              - generic [ref=e190]: Phone number
              - textbox "Phone number" [ref=e192]:
                - /placeholder: ""
            - generic [ref=e193]:
              - generic [ref=e194]:
                - text: When do you want to move into your home?
                - generic [ref=e195]: "*"
              - generic [ref=e196]:
                - combobox "When do you want to move into your home?" [ref=e197] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "0-3 Months"
                  - option "3-6 Months"
                  - option "6-12 Months"
                  - option "12+ Months"
                - generic:
                  - img
            - generic [ref=e198]:
              - generic [ref=e199]:
                - text: Are you a first time homebuyer?
                - generic [ref=e200]: "*"
              - generic [ref=e201]:
                - combobox "Are you a first time homebuyer?" [ref=e202] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "No"
                  - option "Yes"
                - generic:
                  - img
            - generic [ref=e203]:
              - generic [ref=e204]:
                - text: How many bedrooms do you need?
                - generic [ref=e205]: "*"
              - generic [ref=e206]:
                - combobox "How many bedrooms do you need?" [ref=e207] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "1"
                  - option "2"
                  - option "3"
                  - option "4"
                  - option "5+"
                - generic:
                  - img
            - generic [ref=e208]:
              - generic [ref=e209]:
                - text: What is your budget?
                - generic [ref=e210]: "*"
              - generic [ref=e211]:
                - combobox "What is your budget?" [ref=e212] [cursor=pointer]:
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
            - generic [ref=e214] [cursor=pointer]:
              - checkbox "I am a Real Estate Agent" [ref=e215]
              - generic [ref=e216]: I am a Real Estate Agent
            - generic [ref=e218] [cursor=pointer]:
              - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Policy ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Policy , SMS Privacy Policy , SMS Terms of Service , and/or Contact Us ." [ref=e219]'
              - generic [ref=e220]:
                - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                - link "SMS Privacy Policy" [ref=e221]:
                  - /url: /sms-privacy-policy
                - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                - link "Privacy Policy" [ref=e222]:
                  - /url: /privacy-policy
                - text: ","
                - link "SMS Privacy Policy" [ref=e223]:
                  - /url: /sms-privacy-policy
                - text: ","
                - link "SMS Terms of Service" [ref=e224]:
                  - /url: /sms-terms-of-service
                - text: ", and/or"
                - link "Contact Us" [ref=e225]:
                  - /url: /contact-us
                - text: .
            - button "SUBMIT" [ref=e227] [cursor=pointer]
      - generic [ref=e228]:
        - generic [ref=e229]:
          - radiogroup "Home type" [ref=e231]:
            - radio "Show Quick Move-In Homes, 4 available" [checked] [ref=e232] [cursor=pointer]:
              - generic:
                - generic: "4"
              - generic: Quick Move-In
            - radio "Show Floorplans, 26 available" [ref=e233] [cursor=pointer]:
              - generic:
                - generic: "26"
              - generic: Floorplans
          - generic [ref=e236]:
            - heading "Quick Move-In Homes ready when you are" [level=2] [ref=e237]
            - generic [ref=e238]: If time is of the essence, then our Quick Move-In Homes are for you.
        - generic [ref=e240]:
          - generic [ref=e241]:
            - paragraph [ref=e244]: Ready Now
            - generic [ref=e246]:
              - link "Ripley End townhome model with prairie elevation. 4 large windows sits above porch with 1 large window to the right side of door." [ref=e249]:
                - /url: /alberta/calgary/calgary/yorkville/ripley-end/38-yorkville-drive-sw
                - img "Ripley End townhome model with prairie elevation. 4 large windows sits above porch with 1 large window to the right side of door." [ref=e252]
              - link "View 38 Yorkville Drive SW information.Ripley End Floorplan | Attached 1,469 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage $472,990" [ref=e254]:
                - /url: /alberta/calgary/calgary/yorkville/ripley-end/38-yorkville-drive-sw
                - generic [ref=e255]: 38 Yorkville Drive SW
                - generic [ref=e256]: Ripley End Floorplan | Attached
                - generic [ref=e259]:
                  - paragraph [ref=e261]: 1,469 Sq. Ft.|3 Beds|2 Baths
                  - paragraph [ref=e263]: 1 Half Bath|2 Car Garage
                  - paragraph [ref=e265]: $472,990
              - button "Mark as favorite" [ref=e266] [cursor=pointer]:
                - img "Favorite Icon" [ref=e267]
          - generic [ref=e269]:
            - paragraph [ref=e272]: Ready Now
            - generic [ref=e274]:
              - link "Rendering of the Prairie elevation for the Finch Model" [ref=e277]:
                - /url: /alberta/calgary/calgary/yorkville/finch/33-yorkstone-gardens-sw
                - img "Rendering of the Prairie elevation for the Finch Model" [ref=e280]
              - link "View 33 Yorkstone Gardens SW information.Finch Floorplan | Attached 1,366 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 0 Car Garage $485,990" [ref=e282]:
                - /url: /alberta/calgary/calgary/yorkville/finch/33-yorkstone-gardens-sw
                - generic [ref=e283]: 33 Yorkstone Gardens SW
                - generic [ref=e284]: Finch Floorplan | Attached
                - generic [ref=e287]:
                  - paragraph [ref=e289]: 1,366 Sq. Ft.|3 Beds|2 Baths
                  - paragraph [ref=e291]: 1 Half Bath|
                  - paragraph [ref=e293]: $485,990
              - button "Mark as favorite" [ref=e294] [cursor=pointer]:
                - img "Favorite Icon" [ref=e295]
          - generic [ref=e297]:
            - paragraph [ref=e300]: Ready Now
            - generic [ref=e302]:
              - link "Craftsman Elevation Rendering of the Brinkley II. Includes 1 medium sized window and 1 large window on the second floor. The pathway to the home leads you from the side walk to the spacious front porch." [ref=e305]:
                - /url: /alberta/calgary/calgary/yorkville/brinkley-ii/14-yorkville-drive-sw
                - img "Craftsman Elevation Rendering of the Brinkley II. Includes 1 medium sized window and 1 large window on the second floor. The pathway to the home leads you from the side walk to the spacious front porch." [ref=e308]
              - link "View 14 Yorkville Drive SW information.Brinkley II Floorplan | Attached 1,459 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage $499,990" [ref=e310]:
                - /url: /alberta/calgary/calgary/yorkville/brinkley-ii/14-yorkville-drive-sw
                - generic [ref=e311]: 14 Yorkville Drive SW
                - generic [ref=e312]: Brinkley II Floorplan | Attached
                - generic [ref=e315]:
                  - paragraph [ref=e317]: 1,459 Sq. Ft.|3 Beds|2 Baths
                  - paragraph [ref=e319]: 1 Half Bath|2 Car Garage
                  - paragraph [ref=e321]: $499,990
              - button "Mark as favorite" [ref=e322] [cursor=pointer]:
                - img "Favorite Icon" [ref=e323]
          - generic [ref=e325]:
            - paragraph [ref=e328]: Ready Now
            - generic [ref=e330]:
              - link "Bishop Craftsman Elevation Rendering" [ref=e333]:
                - /url: /alberta/calgary/calgary/yorkville/bishop/20531-yorklyn-street-sw
                - img "Bishop Craftsman Elevation Rendering" [ref=e336]
              - link "View 20531 Yorklyn Street SW information.Bishop Floorplan | Detached 2,769 Sq. Ft. 5 Beds 3 Baths 1 Half Bath 2 Car Garage $804,990" [ref=e338]:
                - /url: /alberta/calgary/calgary/yorkville/bishop/20531-yorklyn-street-sw
                - generic [ref=e339]: 20531 Yorklyn Street SW
                - generic [ref=e340]: Bishop Floorplan | Detached
                - generic [ref=e343]:
                  - paragraph [ref=e345]: 2,769 Sq. Ft.|5 Beds|3 Baths
                  - paragraph [ref=e347]: 1 Half Bath|2 Car Garage
                  - paragraph [ref=e349]: $804,990
              - button "Mark as favorite" [ref=e350] [cursor=pointer]:
                - img "Favorite Icon" [ref=e351]
          - generic [ref=e353]:
            - link "View all" [ref=e354] [cursor=pointer]:
              - /url: /search?productType=qmi&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
              - generic [ref=e355]: View all
            - paragraph [ref=e356]: Showing 4 of 4 quick move-in homes
      - generic [ref=e359]:
        - article [ref=e360]:
          - heading "Golf" [level=3] [ref=e362]
          - paragraph [ref=e363]: Enjoy weekend downtime at Sirocco Golf Club.
        - article [ref=e364]:
          - heading "Transit" [level=3] [ref=e366]
          - paragraph [ref=e367]: Commutes are a breeze with multiple transit stops just outside the community.
        - article [ref=e368]:
          - heading "Nature" [level=3] [ref=e370]
          - paragraph [ref=e371]: Enjoy the outdoors at Fish Creek Provincial Park or along the Rotary/Mattamy Greenway.
        - article [ref=e372]:
          - heading "Parks" [level=3] [ref=e374]
          - paragraph [ref=e375]: Direct access to Central Park, Calgary’s only all-season, all-abilities park.
        - article [ref=e376]:
          - heading "Shopping" [level=3] [ref=e378]
          - paragraph [ref=e379]: Close to several shopping complexes with groceries and more across the street.
        - article [ref=e380]:
          - heading "Recreation" [level=3] [ref=e382]
          - paragraph [ref=e383]: Find family fun at recreation centres, Granary Road and Spruce Meadows.
      - generic [ref=e384]:
        - generic [ref=e387]:
          - img "Better Living headline, person sitting on chair in living room looking towards window with sunlight coming in" [ref=e393]
          - generic [ref=e397]:
            - heading "Solar Power Made Simple!" [level=2] [ref=e398]
            - paragraph [ref=e401]: Turn sunlight into savings with solar panels, now included on all newly built Calgary homes! Learn more about how generating your own solar power can help lower your energy bills and contribute to a healthier planet.
            - link "LEARN MORE" [ref=e403] [cursor=pointer]:
              - /url: https://mattamyhomes.com/alberta/calgary/promos/solar-initiative
              - generic [ref=e404]: LEARN MORE
        - generic [ref=e407]:
          - img "Aerial view of houses with solar panels on roof, trees in background" [ref=e413]
          - generic [ref=e417]:
            - heading "Where Value Grows" [level=2] [ref=e418]
            - paragraph [ref=e421]:
              - text: Find the home that perfectly suits your life in Yorkville. With the option of Hardie Board exteriors, your home is built to withstand all the elements. For those who need more room to grow, our
              - strong [ref=e422]: WideLot
              - text: ™ options offer larger, brighter rooms, better flow between spaces and inviting front porches to help you connect with neighbours. Plus, as part of our mission to make sustainable living easier and more accessible for all, solar panels are now included on all new homes in Calgary – this is where sunshine creates savings.
        - generic [ref=e425]:
          - img "Aerial image of Central Park with playground, pathways, grass and trees" [ref=e431]
          - generic [ref=e435]:
            - heading "Where Nature Is Nearby" [level=2] [ref=e436]
            - generic [ref=e437]: Nature is just steps away in Yorkville’s Central Park. This 4-acre green space is Calgary’s only all-season, all-abilities park. It offers something for everyone with a skate park, a playground, ping-pong tables, a puddle rink and more. When you want to venture further, Fish Creek Provincial Park is a short drive away and the Rotary/Mattamy Greenway connects you to the city on foot or bike. This is where nature is part of every day.
        - generic [ref=e440]:
          - img "Father and two children at grocery store with shopping cart" [ref=e446]
          - generic [ref=e450]:
            - heading "Where Errands Are Easy" [level=2] [ref=e451]
            - generic [ref=e452]: Just across the street from Yorkville, you’ll find groceries, a pharmacy, restaurants, fitness/yoga centres and local medical clinics. Multiple transit routes are within walking distance and a short drive will lead you to shopping centres, schools, libraries, recreation complexes and more. This is where everything you need is at your fingertips.
      - generic [ref=e454]:
        - heading "Thoughtfully designed with you in mind" [level=2] [ref=e455]
        - generic [ref=e456]: Explore the community or model homes by selecting from the options below.
        - generic [ref=e458]:
          - radiogroup "Content type" [ref=e460]:
            - generic [ref=e461] [cursor=pointer]:
              - text: Community Gallery
              - img [ref=e462]
            - paragraph [ref=e464]: Slide has changed view to 0
          - generic:
            - button "Community Gallery" [ref=e465] [cursor=pointer]
            - button "Fullerton" [ref=e466] [cursor=pointer]
            - button "Monarch" [ref=e467] [cursor=pointer]
            - button "Smythe" [ref=e468] [cursor=pointer]
          - radiogroup "Content type" [ref=e469] [cursor=pointer]:
            - radio "Videos" [ref=e470]:
              - img [ref=e472]
              - generic [ref=e475]: Videos
            - radio "360 Tours" [ref=e476]:
              - img [ref=e478]
              - generic [ref=e481]: 360 Tours
            - radio "Photos" [ref=e482]:
              - img [ref=e484]
              - generic [ref=e487]: Photos
          - generic [ref=e488]:
            - generic [ref=e493]:
              - button [ref=e498] [cursor=pointer]
              - iframe [ref=e503]:
                - generic [ref=f73e1]:
                  - heading "We couldn't verify the security of your connection." [level=1] [ref=f73e2]
                  - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f73e3]
              - iframe [ref=e508]:
                - generic [ref=f74e2]:
                  - generic:
                    - generic:
                      - img
                  - generic:
                    - generic:
                      - generic:
                        - generic:
                          - img
                    - generic:
                      - img
                      - generic: Playing in picture-in-picture
                  - generic:
                    - generic:
                      - generic:
                        - link "Yorkville in Calgary Alberta | Mattamy Homes":
                          - /url: https://vimeo.com/448941031?fl=pl&fe=ti
                        - generic: Yorkville in Calgary Alberta | Mattamy Homes
                      - link "Mattamy Homes":
                        - /url: https://vimeo.com/user30910553?fl=pl&fe=by
                        - generic: Mattamy Homes
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - generic: More options
                          - button "More options" [ref=f74e9] [cursor=pointer]:
                            - img
                    - generic:
                      - button "Play" [ref=f74e11] [cursor=pointer]:
                        - img [ref=f74e12]
                        - generic:
                          - generic: Play
                          - img [ref=f74e15]
                      - generic [ref=f74e21]:
                        - generic [ref=f74e22]:
                          - slider "Progress Bar" [ref=f74e23] [cursor=pointer]
                          - generic:
                            - generic:
                              - generic: 00:00
                          - generic [ref=f74e28]: 01:19
                        - generic [ref=f74e29]:
                          - generic [ref=f74e30]:
                            - generic [ref=f74e31]:
                              - button:
                                - img
                            - slider
                          - generic:
                            - button:
                              - img
                              - generic: CC/subtitles
                          - generic:
                            - button:
                              - img
                              - generic: Settings
                          - generic:
                            - button:
                              - img
                              - generic: Speed
                          - generic:
                            - button:
                              - img
                              - generic: Transcript
                          - generic:
                            - button:
                              - img
                              - generic: Fullscreen
                          - button "Show controls" [ref=f74e33] [cursor=pointer]:
                            - img [ref=f74e34]
                            - generic:
                              - generic: Show controls
                          - link "Watch on Vimeo" [ref=f74e36]:
                            - /url: https://vimeo.com/448941031?fl=pl&fe=vl
                            - img [ref=f74e37]
              - iframe [ref=e513]:
                - generic [ref=f75e1]:
                  - heading "We couldn't verify the security of your connection." [level=1] [ref=f75e2]
                  - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f75e3]
              - button [ref=e518] [cursor=pointer]
              - button [ref=e523] [cursor=pointer]
              - button [ref=e528] [cursor=pointer]
              - button [ref=e533] [cursor=pointer]
              - button [ref=e538] [cursor=pointer]
              - button [ref=e543] [cursor=pointer]
              - button [ref=e548] [cursor=pointer]
              - button [ref=e553] [cursor=pointer]
              - button [ref=e558] [cursor=pointer]
              - button [ref=e563] [cursor=pointer]
              - button [ref=e568] [cursor=pointer]
              - button [ref=e573] [cursor=pointer]
              - button [ref=e578] [cursor=pointer]
              - button [ref=e583] [cursor=pointer]
              - iframe [ref=e588]:
                - main "145 Carrington Circle NW" [ref=f76e3]:
                  - generic "145 Carrington Circle NW" [ref=f76e5]
                  - generic [ref=f76e6] [cursor=pointer]:
                    - heading "145 Carrington Circle NW" [level=1] [ref=f76e9]
                    - generic [ref=f76e11]:
                      - img [ref=f76e12]
                      - button "Play" [ref=f76e15]:
                        - img [ref=f76e16]
                    - generic [ref=f76e18]:
                      - generic [ref=f76e19]: Powered by
                      - img "Matterport logo." [ref=f76e20]
              - iframe [ref=e593]:
                - generic [ref=f77e3] [cursor=pointer]:
                  - img [ref=f77e4]
                  - generic [ref=f77e5]:
                    - generic [ref=f77e6]: CLICK TO EXPLORE
                    - generic [ref=f77e7]:
                      - img [ref=f77e8]
                      - img [ref=f77e9]
              - iframe [ref=e598]:
                - main "Smythe" [ref=f78e3]:
                  - generic "Smythe" [ref=f78e5]
                  - generic [ref=f78e6] [cursor=pointer]:
                    - heading "Smythe" [level=1] [ref=f78e9]
                    - generic [ref=f78e11]:
                      - img [ref=f78e12]
                      - button "Play" [ref=f78e15]:
                        - img [ref=f78e16]
                    - generic [ref=f78e18]:
                      - generic [ref=f78e19]: Powered by
                      - img "Matterport logo." [ref=f78e20]
              - iframe [ref=e603]:
                - main "35 Cityscape Common NE" [ref=f79e3]:
                  - generic "35 Cityscape Common NE" [ref=f79e5]
                  - generic [ref=f79e6] [cursor=pointer]:
                    - heading "35 Cityscape Common NE" [level=1] [ref=f79e9]
                    - generic [ref=f79e11]:
                      - img [ref=f79e12]
                      - button "Play" [ref=f79e15]:
                        - img [ref=f79e16]
                    - generic [ref=f79e18]:
                      - generic [ref=f79e19]: Powered by
                      - img "Matterport logo." [ref=f79e20]
              - iframe [ref=e608]:
                - generic [ref=f80e3] [cursor=pointer]:
                  - img [ref=f80e4]
                  - generic [ref=f80e5]:
                    - generic [ref=f80e6]: CLICK TO EXPLORE
                    - generic [ref=f80e7]:
                      - img [ref=f80e8]
                      - img [ref=f80e9]
              - iframe [ref=e613]:
                - main "127 Carrington Circle NW" [ref=f81e3]:
                  - generic "127 Carrington Circle NW" [ref=f81e5]
                  - generic [ref=f81e6] [cursor=pointer]:
                    - heading "127 Carrington Circle NW" [level=1] [ref=f81e9]
                    - generic [ref=f81e11]:
                      - img [ref=f81e12]
                      - button "Play" [ref=f81e15]:
                        - img [ref=f81e16]
                    - generic [ref=f81e18]:
                      - generic [ref=f81e19]: Powered by
                      - img "Matterport logo." [ref=f81e20]
              - iframe [ref=e618]:
                - main "135 Carrington Circle NW" [ref=f82e3]:
                  - generic "135 Carrington Circle NW" [ref=f82e5]
                  - generic [ref=f82e6] [cursor=pointer]:
                    - heading "135 Carrington Circle NW" [level=1] [ref=f82e9]
                    - generic [ref=f82e11]:
                      - img [ref=f82e12]
                      - button "Play" [ref=f82e15]:
                        - img [ref=f82e16]
                    - generic [ref=f82e18]:
                      - generic [ref=f82e19]: Powered by
                      - img "Matterport logo." [ref=f82e20]
              - iframe [ref=e623]:
                - main "39 Cityscape Common NE" [ref=f83e3]:
                  - generic "39 Cityscape Common NE" [ref=f83e5]
                  - generic [ref=f83e6] [cursor=pointer]:
                    - heading "39 Cityscape Common NE" [level=1] [ref=f83e9]
                    - generic [ref=f83e11]:
                      - img [ref=f83e12]
                      - button "Play" [ref=f83e15]:
                        - img [ref=f83e16]
                    - generic [ref=f83e18]:
                      - generic [ref=f83e19]: Powered by
                      - img "Matterport logo." [ref=f83e20]
              - iframe [ref=e628]:
                - generic [ref=f84e3] [cursor=pointer]:
                  - img [ref=f84e4]
                  - generic [ref=f84e5]:
                    - generic [ref=f84e6]: CLICK TO EXPLORE
                    - generic [ref=f84e7]:
                      - img [ref=f84e8]
                      - img [ref=f84e9]
              - iframe [ref=e633]:
                - generic [active] [ref=f85e1]:
                  - main [ref=f85e2]:
                    - generic [ref=f85e3]:
                      - generic [ref=f85e4]:
                        - img "Icon for my.matterport.com" [ref=f85e5]
                        - heading "my.matterport.com" [level=1] [ref=f85e6]
                      - heading "Performing security verification" [level=2] [ref=f85e7]
                      - paragraph [ref=f85e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                  - contentinfo [ref=f85e13]:
                    - generic [ref=f85e15]:
                      - generic [ref=f85e17]:
                        - text: "Ray ID:"
                        - code [ref=f85e18]: a636051f78f10852
                      - generic [ref=f85e19]:
                        - generic [ref=f85e20]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f85e21] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f85e23] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e638]:
                - generic [ref=f86e3] [cursor=pointer]:
                  - img [ref=f86e4]
                  - generic [ref=f86e5]:
                    - generic [ref=f86e6]: CLICK TO EXPLORE
                    - generic [ref=f86e7]:
                      - img [ref=f86e8]
                      - img [ref=f86e9]
              - iframe [ref=e643]:
                - generic [ref=f87e3] [cursor=pointer]:
                  - img [ref=f87e4]
                  - generic [ref=f87e5]:
                    - generic [ref=f87e6]: CLICK TO EXPLORE
                    - generic [ref=f87e7]:
                      - img [ref=f87e8]
                      - img [ref=f87e9]
              - iframe [ref=e648]:
                - generic [ref=f88e13]:
                  - generic [ref=f88e32]: LIVING ROOM
                  - generic [ref=f88e40]: Finch
                  - generic [ref=f88e45]:
                    - generic [ref=f88e50]:
                      - img
                    - generic [ref=f88e55]:
                      - img
                    - generic [ref=f88e60]:
                      - img
                  - generic [ref=f88e78]:
                    - generic [ref=f88e81]: Disclaimer
                    - paragraph [ref=f88e82]
                    - generic [ref=f88e84]: All illustrations are artist’s concept. Specifications, terms, and conditions are subject to change without notice.
              - iframe [ref=e653]:
                - generic [ref=f89e3] [cursor=pointer]:
                  - img [ref=f89e4]
                  - generic [ref=f89e5]:
                    - generic [ref=f89e6]: CLICK TO EXPLORE
                    - generic [ref=f89e7]:
                      - img [ref=f89e8]
                      - img [ref=f89e9]
              - iframe [ref=e658]:
                - generic [ref=f90e3] [cursor=pointer]:
                  - img [ref=f90e4]
                  - generic [ref=f90e5]:
                    - generic [ref=f90e6]: CLICK TO EXPLORE
                    - generic [ref=f90e7]:
                      - img [ref=f90e8]
                      - img [ref=f90e9]
              - iframe [ref=e663]:
                - generic [ref=f91e3] [cursor=pointer]:
                  - img [ref=f91e4]
                  - generic [ref=f91e5]:
                    - generic [ref=f91e6]: CLICK TO EXPLORE
                    - generic [ref=f91e7]:
                      - img [ref=f91e8]
                      - img [ref=f91e9]
              - iframe [ref=e668]:
                - generic [ref=f92e3] [cursor=pointer]:
                  - img [ref=f92e4]
                  - generic [ref=f92e5]:
                    - generic [ref=f92e6]: CLICK TO EXPLORE
                    - generic [ref=f92e7]:
                      - img [ref=f92e8]
                      - img [ref=f92e9]
              - iframe [ref=e673]:
                - generic [ref=f93e3] [cursor=pointer]:
                  - img [ref=f93e4]
                  - generic [ref=f93e5]:
                    - generic [ref=f93e6]: CLICK TO EXPLORE
                    - generic [ref=f93e7]:
                      - img [ref=f93e8]
                      - img [ref=f93e9]
              - button [ref=e678] [cursor=pointer]
              - button [ref=e683] [cursor=pointer]
              - button [ref=e688] [cursor=pointer]
              - button [ref=e693] [cursor=pointer]
              - button [ref=e698] [cursor=pointer]
              - button [ref=e703] [cursor=pointer]
              - button [ref=e708] [cursor=pointer]
              - button [ref=e713] [cursor=pointer]
              - button [ref=e718] [cursor=pointer]
              - button [ref=e723] [cursor=pointer]
              - button [ref=e728] [cursor=pointer]
              - button [ref=e733] [cursor=pointer]
              - button [ref=e738] [cursor=pointer]
              - iframe [ref=e743]:
                - generic [ref=f94e1]:
                  - heading "We couldn't verify the security of your connection." [level=1] [ref=f94e2]
                  - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f94e3]
            - generic [ref=e745]: Yorkville Central Park Promotion Video
            - paragraph [ref=e747]:
              - generic [ref=e748]: Slide number
              - text: 1/48
        - generic [ref=e749]:
          - generic [ref=e750]:
            - text: "Transcript:"
            - 'link "Download Yorkville Central Park: Grand Opening Event (.txt file) transcript" [ref=e751]':
              - /url: blob:https://mattamyhomes.com/26581f49-87a2-4e8b-b47e-793d87d9ddd6
              - text: "Yorkville Central Park: Grand Opening Event (.txt file)"
          - generic [ref=e752]:
            - text: "Transcript:"
            - link "Download Yorkville in Calgary Alberta (.txt file) transcript" [ref=e753]:
              - /url: blob:https://mattamyhomes.com/228b0949-86fc-4d57-b2b6-e0edf7824eef
              - text: Yorkville in Calgary Alberta (.txt file)
          - generic [ref=e754]:
            - text: "Transcript:"
            - link "Download The Mattamy/Rotary Greenway (.txt file) transcript" [ref=e755]:
              - /url: blob:https://mattamyhomes.com/0d37b38f-ddf3-4107-86f2-c7b777cd530d
              - text: The Mattamy/Rotary Greenway (.txt file)
      - generic [ref=e758]:
        - heading "Conveniently located to fit your needs" [level=2] [ref=e759]
        - button "Nearby Services dropdown list" [ref=e764] [cursor=pointer]:
          - generic [ref=e766]: What's Nearby
          - img [ref=e768]
        - generic [ref=e772]:
          - generic [ref=e778]:
            - button "+" [ref=e779] [cursor=pointer]
            - button "-" [ref=e780] [cursor=pointer]
          - generic [ref=e781]:
            - button "Move map up" [ref=e783] [cursor=pointer]:
              - img [ref=e784]
            - button "Move map left" [ref=e787] [cursor=pointer]:
              - img [ref=e788]
            - button "Reset map" [ref=e790] [cursor=pointer]:
              - img [ref=e791]
            - button "Move map right" [ref=e794] [cursor=pointer]:
              - img [ref=e795]
            - button "Move map down" [ref=e798] [cursor=pointer]:
              - img [ref=e799]
      - generic [ref=e803]:
        - heading "Explore the community" [level=2] [ref=e804]
        - generic [ref=e805]: Take a closer look at the community sitemap and get familiar with our available offerings.
        - button "VIEW SITEMAP" [ref=e806] [cursor=pointer]:
          - generic [ref=e807]: VIEW SITEMAP
      - generic [ref=e811]:
        - img "View of Calgary by the water with high-rise buildings and a bridge" [ref=e817]
        - generic [ref=e822]:
          - heading "Mattamy Homes in Calgary" [level=2] [ref=e823]
          - generic [ref=e824]: Experience vibrancy, rich culture and inspiring landscapes at the foothills of Canada's Rocky Mountains.
          - link "Learn More About Living in Calgary" [ref=e826] [cursor=pointer]:
            - /url: /alberta/calgary
            - generic [ref=e827]: Learn More About Living in Calgary
      - generic [ref=e830]:
        - button [ref=e831] [cursor=pointer]:
          - img [ref=e832]
        - generic [ref=e836]:
          - generic [ref=e837]:
            - heading "Sign Up For Community Updates" [level=3] [ref=e838]
            - generic [ref=e840]: Required fields are marked with *
            - separator [ref=e841]
          - generic [ref=e842]:
            - textbox [ref=e843]
            - textbox "company" [ref=e844]:
              - /placeholder: ""
            - generic [ref=e845]:
              - generic [ref=e846]: First name *
              - textbox "First name" [ref=e848]:
                - /placeholder: ""
              - generic [ref=e849]:
                - img [ref=e850]
                - generic [ref=e852]: "Error: First name is Required"
            - generic [ref=e853]:
              - generic [ref=e854]: Last name *
              - textbox "Last name" [ref=e856]:
                - /placeholder: ""
              - generic [ref=e857]:
                - img [ref=e858]
                - generic [ref=e860]: "Error: Last name is Required"
            - generic [ref=e861]:
              - generic [ref=e862]: Email *
              - textbox "Email" [ref=e864]:
                - /placeholder: ""
            - generic [ref=e865]:
              - generic [ref=e866]: Country of Residence *
              - generic [ref=e867]:
                - combobox "Country of Residence" [ref=e868] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Canada"
                  - option "United States"
                  - option "Other"
                - generic:
                  - img
              - generic [ref=e869]:
                - img [ref=e870]
                - generic [ref=e872]: "Error: Country of Residence is Required"
            - generic [ref=e873]:
              - generic [ref=e874]: Zip/Postal Code *
              - textbox "Zip/Postal Code" [ref=e876]:
                - /placeholder: ""
            - generic [ref=e877]:
              - generic [ref=e878]: Phone number
              - textbox "Phone number" [ref=e880]:
                - /placeholder: ""
            - generic [ref=e881]:
              - generic [ref=e882]:
                - text: When do you want to move into your home?
                - generic [ref=e883]: "*"
              - generic [ref=e884]:
                - combobox "When do you want to move into your home?" [ref=e885] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "0-3 Months"
                  - option "3-6 Months"
                  - option "6-12 Months"
                  - option "12+ Months"
                - generic:
                  - img
              - generic [ref=e886]:
                - img [ref=e887]
                - generic [ref=e889]: "Error: When do you want to move into your home? is Required"
            - generic [ref=e890]:
              - generic [ref=e891]:
                - text: Are you a first time homebuyer?
                - generic [ref=e892]: "*"
              - generic [ref=e893]:
                - combobox "Are you a first time homebuyer?" [ref=e894] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "No"
                  - option "Yes"
                - generic:
                  - img
              - generic [ref=e895]:
                - img [ref=e896]
                - generic [ref=e898]: "Error: Are you a first time homebuyer? is Required"
            - generic [ref=e899]:
              - generic [ref=e900]:
                - text: How many bedrooms do you need?
                - generic [ref=e901]: "*"
              - generic [ref=e902]:
                - combobox "How many bedrooms do you need?" [ref=e903] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "1"
                  - option "2"
                  - option "3"
                  - option "4"
                  - option "5+"
                - generic:
                  - img
              - generic [ref=e904]:
                - img [ref=e905]
                - generic [ref=e907]: "Error: How many bedrooms do you need? is Required"
            - generic [ref=e908]:
              - generic [ref=e909]:
                - text: What is your budget?
                - generic [ref=e910]: "*"
              - generic [ref=e911]:
                - combobox "What is your budget?" [ref=e912] [cursor=pointer]:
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
              - generic [ref=e913]:
                - img [ref=e914]
                - generic [ref=e916]: "Error: What is your budget? is Required"
            - generic [ref=e918] [cursor=pointer]:
              - checkbox "I am a Real Estate Agent" [ref=e919]
              - generic [ref=e920]: I am a Real Estate Agent
            - generic [ref=e922] [cursor=pointer]:
              - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Policy ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Policy , SMS Privacy Policy , SMS Terms of Service , and/or Contact Us ." [ref=e923]'
              - generic [ref=e924]:
                - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                - link "SMS Privacy Policy" [ref=e925]:
                  - /url: /sms-privacy-policy
                - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                - link "Privacy Policy" [ref=e926]:
                  - /url: /privacy-policy
                - text: ","
                - link "SMS Privacy Policy" [ref=e927]:
                  - /url: /sms-privacy-policy
                - text: ","
                - link "SMS Terms of Service" [ref=e928]:
                  - /url: /sms-terms-of-service
                - text: ", and/or"
                - link "Contact Us" [ref=e929]:
                  - /url: /contact-us
                - text: .
            - button "SUBMIT" [ref=e931] [cursor=pointer]
      - button "View promotions" [ref=e933] [cursor=pointer]:
        - generic [ref=e934]: View promotions
        - img [ref=e935]
      - generic [ref=e939] [cursor=pointer]:
        - button "New home rebates available!" [ref=e940]:
          - generic [ref=e942]:
            - img "Click Here New home rebates available!" [ref=e945]
            - generic [ref=e948]: click here
        - generic [ref=e949]: "1"
        - img [ref=e951]
    - contentinfo "footer" [ref=e953]:
      - generic [ref=e955]:
        - generic [ref=e956]:
          - generic [ref=e957]:
            - heading "Explore" [level=2] [ref=e958]
            - list [ref=e960]:
              - listitem [ref=e961]:
                - link "Mattamy Homes USA" [ref=e962]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e963]:
                - link "Mattamy Homes Canada" [ref=e964]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e965]:
                - link "Design Studio" [ref=e966]:
                  - /url: /design-studio
              - listitem [ref=e967]:
                - link "Customer Care" [ref=e968]:
                  - /url: /customer-care
          - generic [ref=e970]:
            - heading "About Mattamy" [level=2] [ref=e971]
            - list [ref=e973]:
              - listitem [ref=e974]:
                - link "About Us" [ref=e975]:
                  - /url: /about/about-mattamy
              - listitem [ref=e976]:
                - link "Contact Us" [ref=e977]:
                  - /url: /contact
              - listitem [ref=e978]:
                - link "Careers" [ref=e979]:
                  - /url: /about/careers
              - listitem [ref=e980]:
                - link "Media and Investor Relations" [ref=e981]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e983]:
            - heading "Connect With Us" [level=2] [ref=e984]
            - generic [ref=e986]:
              - link "Facebook (opens in a new tab)" [ref=e987]:
                - /url: fb://profile/MattamyHomes
                - img [ref=e988]
              - link "Instagram (opens in a new tab)" [ref=e990]:
                - /url: instagram://user?username=mattamyhomes
                - img [ref=e991]
              - link "Youtube (opens in a new tab)" [ref=e993]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e994]
              - link "Pinterest (opens in a new tab)" [ref=e996]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e997]
              - link "Linkedin (opens in a new tab)" [ref=e999]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e1000]
        - generic [ref=e1003]:
          - paragraph [ref=e1004]:
            - link "Accessibility" [ref=e1005]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e1006]: "|"
            - button "Cookie Settings" [ref=e1007] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e1008]: "|"
            - link "Legal Disclaimers" [ref=e1009]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e1010]: "|"
            - link "Privacy Policy" [ref=e1011]:
              - /url: /privacy-policies
              - text: Privacy Policy
              - generic [ref=e1012]: "|"
            - link "Terms and Conditions" [ref=e1013]:
              - /url: /terms-and-conditions
          - paragraph [ref=e1014]: ©2026 Mattamy Homes
```

# Test source

```ts
  427 | 
  428 |     await field.focus({ timeout: 2000 }).catch(() => undefined);
  429 |     await field.blur({ timeout: 2000 }).catch(() => undefined);
  430 |   }
  431 | }
  432 | 
  433 | /** A visible field the form marks `required` / `aria-required="true"`. */
  434 | type RequiredField = {
  435 |   field: Locator;
  436 |   label: string;
  437 |   isChoice: boolean;
  438 | };
  439 | 
  440 | /** Fields the form itself marks required. */
  441 | const REQUIRED_FIELD_SELECTOR = ['input', 'select', 'textarea']
  442 |   .flatMap((tag) => [
  443 |     `${tag}[required]:not([required="false"]):not([disabled]):visible`,
  444 |     `${tag}[aria-required="true"]:not([disabled]):visible`,
  445 |   ])
  446 |   .join(', ');
  447 | 
  448 | /** Returns the visible fields the form marks as required, with the label their error names. */
  449 | async function getVisibleRequiredFields(form: Locator): Promise<RequiredField[]> {
  450 |   const fields = form.locator(REQUIRED_FIELD_SELECTOR);
  451 |   const count = await fields.count();
  452 |   const requiredFields: RequiredField[] = [];
  453 | 
  454 |   for (let index = 0; index < count; index++) {
  455 |     const field = fields.nth(index);
  456 |     const { label, isChoice } = await field.evaluate((element) => {
  457 |       const input = element as HTMLInputElement;
  458 |       // <label> first: a failed field's aria-label is rewritten to the error text.
  459 |       const rawLabel =
  460 |         input.labels?.[0]?.innerText || input.getAttribute('aria-label') || input.name || '';
  461 | 
  462 |       return {
  463 |         label: rawLabel
  464 |           .replace(/^\s*Error:\s*/i, '')
  465 |           .replace(/\s+is\s+Required.*$/i, '')
  466 |           .replace(/\*/g, '')
  467 |           .replace(/\s+/g, ' ')
  468 |           .trim(),
  469 |         isChoice: input.type === 'checkbox' || input.type === 'radio',
  470 |       };
  471 |     });
  472 | 
  473 |     requiredFields.push({ field, label, isChoice });
  474 |   }
  475 | 
  476 |   return requiredFields;
  477 | }
  478 | 
  479 | /** Assert each empty required field shows its "is Required" error; prefilled ones are reported, not failed. */
  480 | export async function expectRequiredErrorsInForm(form: Locator, timeout = 10000): Promise<void> {
  481 |   const initialErrorCount = test.info().errors.length;
  482 |   const requiredFields = await getVisibleRequiredFields(form);
  483 | 
  484 |   await reportValue(
  485 |     'Required fields marked on the form',
  486 |     requiredFields.map(({ label }) => label).join(', ') || '(none)',
  487 |   );
  488 | 
  489 |   expect(
  490 |     requiredFields.length,
  491 |     'Lead form should mark at least one field as required',
  492 |   ).toBeGreaterThan(0);
  493 | 
  494 |   for (const { field, label, isChoice } of requiredFields) {
  495 |     const state = await field.evaluate((element) => {
  496 |       const input = element as HTMLInputElement;
  497 |       const isChoiceInput = input.type === 'checkbox' || input.type === 'radio';
  498 | 
  499 |       return {
  500 |         isEmpty: isChoiceInput ? !input.checked : !input.value,
  501 |         valueMissing: input.validity.valueMissing,
  502 |       };
  503 |     });
  504 | 
  505 |     if (!state.isEmpty) {
  506 |       await reportValue(`${label} is required but prefilled`, 'no required error expected');
  507 |       continue;
  508 |     }
  509 | 
  510 |     expect.soft(state.valueMissing, `${label} should report a missing required value`).toBe(true);
  511 | 
  512 |     if (isChoice) {
  513 |       continue;
  514 |     }
  515 | 
  516 |     await expect
  517 |       .soft(
  518 |         form.getByText(new RegExp(`${escapeRegex(label)}\\s*(?:is\\s*)?Required`, 'i')).first(),
  519 |         `${label} required-field error should be visible`,
  520 |       )
  521 |       .toBeVisible({ timeout });
  522 |   }
  523 | 
  524 |   expect(
  525 |     test.info().errors.slice(initialErrorCount),
  526 |     'Required-field error audit should have no assertion failures',
> 527 |   ).toHaveLength(0);
      |     ^ Error: Required-field error audit should have no assertion failures
  528 | }
  529 | 
  530 | /** Assert invalid-email validation within a lead form. */
  531 | export async function expectInvalidEmailErrorInForm(form: Locator, timeout = 10000): Promise<void> {
  532 |   await expect(
  533 |     form
  534 |       .locator('text=/valid domain name|valid email|invalid email|Error:.*Email|Email.*Invalid/i')
  535 |       .first(),
  536 |   ).toBeVisible({ timeout });
  537 | }
  538 | 
  539 | // Composite fill (getByRole-based forms)
  540 | 
  541 | export type FillLeadOptions = {
  542 |   emailName?: RegExp;
  543 |   selectCountry?: boolean;
  544 |   selectCommunity?: boolean;
  545 |   selectPlan?: boolean;
  546 |   checkConsent?: boolean;
  547 | };
  548 | 
  549 | export type SideModalFormOptions = FillLeadOptions & {
  550 |   timeout?: number;
  551 |   formName?: string;
  552 |   location?: LocationKey;
  553 |   expectCommunity?: boolean;
  554 |   expectPlan?: boolean;
  555 | };
  556 | 
  557 | /** Fill a standard lead form from {@link LeadFieldData}, touching only the fields that are present. */
  558 | export async function fillLeadFormFields(
  559 |   form: Locator,
  560 |   data: LeadFieldData,
  561 |   options: FillLeadOptions = {},
  562 | ): Promise<void> {
  563 |   const emailName = options.emailName ?? /^email/i;
  564 | 
  565 |   await fillIfPresent(form.getByRole('textbox', { name: /first name/i }), data.firstName);
  566 |   await fillIfPresent(form.getByRole('textbox', { name: /last name/i }), data.lastName);
  567 |   await fillIfPresent(form.getByRole('textbox', { name: emailName }), data.email);
  568 |   await fillIfPresent(form.getByRole('textbox', { name: /phone/i }), data.phone);
  569 |   await fillIfPresent(form.getByRole('textbox', { name: /zip|postal/i }), data.zip);
  570 | 
  571 |   if (options.selectCountry !== false) {
  572 |     await selectCountryIfPresent(form, data.country);
  573 |   }
  574 | 
  575 |   if (options.selectCommunity) {
  576 |     await selectFirstOptionIfPresent(form.getByRole('combobox', { name: /community/i }).first());
  577 |   }
  578 | 
  579 |   if (options.selectPlan) {
  580 |     await selectFirstOptionIfPresent(
  581 |       form.getByRole('combobox', { name: /suite|floorplan|plan/i }).first(),
  582 |     );
  583 |   }
  584 | 
  585 |   if (options.checkConsent !== false) {
  586 |     await checkConsentIfPresent(form);
  587 |   }
  588 | }
  589 | 
  590 | /** Audit a side-modal lead form: core fields must render, others are checked if present, then required errors. */
  591 | export async function expectSideModalFormFields(
  592 |   form: Locator,
  593 |   options: SideModalFormOptions = {},
  594 | ): Promise<void> {
  595 |   const initialErrorCount = test.info().errors.length;
  596 |   const timeout = options.timeout ?? 10000;
  597 |   const location = options.location ?? (getLocationConfig().country as LocationKey);
  598 |   const formName = options.formName ?? 'side modal form';
  599 | 
  600 |   const optionalFields: Array<[Locator, string]> = [
  601 |     [form.getByRole('textbox', { name: /zip|postal/i }).first(), 'Zip/Postal Code'],
  602 |     [form.getByRole('textbox', { name: /phone/i }).first(), 'Phone number'],
  603 |     ...getExpectedLeadFormFields(location, formName).map((field): [Locator, string] => [
  604 |       getLeadFormFieldLocator(form, field).first(),
  605 |       getLeadFormFieldLabel(field),
  606 |     ]),
  607 |   ];
  608 | 
  609 |   if (options.expectCommunity) {
  610 |     optionalFields.push([form.getByRole('combobox', { name: /community/i }).first(), 'Community']);
  611 |   }
  612 | 
  613 |   if (options.expectPlan) {
  614 |     optionalFields.push([
  615 |       form.getByRole('combobox', { name: /suite|floorplan|plan/i }).first(),
  616 |       'Suite/Floorplan/Plan',
  617 |     ]);
  618 |   }
  619 | 
  620 |   // Core fields first, so a zero count on an optional field below means absent, not late.
  621 |   await Promise.all(
  622 |     getCoreSideModalFields(form).map(([field, label]) =>
  623 |       expectFieldVisible(field, label, timeout, { soft: true }),
  624 |     ),
  625 |   );
  626 | 
  627 |   const skippedFields: string[] = [];
```