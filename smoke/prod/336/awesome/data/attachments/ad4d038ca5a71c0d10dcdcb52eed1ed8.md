# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: communityPage.spec.ts >> Community Detail - Yorkville >> Lead Form >> Get Information Form Validation >> @smoke @regression | CAN | Validate community sideModalForm fields
- Location: tests/communityPage.spec.ts:99:11

# Error details

```
Error: When do you want to move into your home? required-field error should be visible

expect(locator).toBeVisible() failed

Locator: locator('#ModalForm, [id*="ModalForm"], .ReactModal__Content, [role="dialog"], aside, [class*="drawer" i], [class*="sidebar" i]').filter({ visible: true }).filter({ has: locator('button[type="submit"], input[type="submit"], button:has-text("Submit"), [role="button"]:has-text("Submit")') }).and(locator(':not([aria-label*="promotion" i]):not([aria-label*="notification" i])')).first().getByText(/When do you want to move into your home\?\s*(?:is\s*)?Required/i).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - When do you want to move into your home? required-field error should be visible with timeout 10000ms
  - waiting for locator('#ModalForm, [id*="ModalForm"], .ReactModal__Content, [role="dialog"], aside, [class*="drawer" i], [class*="sidebar" i]').filter({ visible: true }).filter({ has: locator('button[type="submit"], input[type="submit"], button:has-text("Submit"), [role="button"]:has-text("Submit")') }).and(locator(':not([aria-label*="promotion" i]):not([aria-label*="notification" i])')).first().getByText(/When do you want to move into your home\?\s*(?:is\s*)?Required/i).first()

```

```
Error: Required-field error audit should have no assertion failures

expect(received).toHaveLength(expected)

Expected length: 0
Received length: 1
Received array:  [{"cause": undefined, "message": "Error: When do you want to move into your home? required-field error should be visible·
expect(locator).toBeVisible() failed·
Locator: locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/When do you want to move into your home\\?\\s*(?:is\\s*)?Required/i).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found·
Call log:
  - When do you want to move into your home? required-field error should be visible with timeout 10000ms
  - waiting for locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/When do you want to move into your home\\?\\s*(?:is\\s*)?Required/i).first()
", "stack": "Error: When do you want to move into your home? required-field error should be visible·
expect(locator).toBeVisible() failed·
Locator: locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/When do you want to move into your home\\?\\s*(?:is\\s*)?Required/i).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found·
Call log:
  - When do you want to move into your home? required-field error should be visible with timeout 10000ms
  - waiting for locator('#ModalForm, [id*=\"ModalForm\"], .ReactModal__Content, [role=\"dialog\"], aside, [class*=\"drawer\" i], [class*=\"sidebar\" i]').filter({ visible: true }).filter({ has: locator('button[type=\"submit\"], input[type=\"submit\"], button:has-text(\"Submit\"), [role=\"button\"]:has-text(\"Submit\")') }).and(locator(':not([aria-label*=\"promotion\" i]):not([aria-label*=\"notification\" i])')).first().getByText(/When do you want to move into your home\\?\\s*(?:is\\s*)?Required/i).first()·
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
          - link "View 3 Quick Move-Ins" [ref=e70]:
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
            - radio "Show Quick Move-In Homes, 3 available" [checked] [ref=e232] [cursor=pointer]:
              - generic:
                - generic: "3"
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
              - link "Craftsman Elevation Rendering of the Brinkley II. Includes 1 medium sized window and 1 large window on the second floor. The pathway to the home leads you from the side walk to the spacious front porch." [ref=e277]:
                - /url: /alberta/calgary/calgary/yorkville/brinkley-ii/14-yorkville-drive-sw
                - img "Craftsman Elevation Rendering of the Brinkley II. Includes 1 medium sized window and 1 large window on the second floor. The pathway to the home leads you from the side walk to the spacious front porch." [ref=e280]
              - link "View 14 Yorkville Drive SW information.Brinkley II Floorplan | Attached 1,459 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage $499,990" [ref=e282]:
                - /url: /alberta/calgary/calgary/yorkville/brinkley-ii/14-yorkville-drive-sw
                - generic [ref=e283]: 14 Yorkville Drive SW
                - generic [ref=e284]: Brinkley II Floorplan | Attached
                - generic [ref=e287]:
                  - paragraph [ref=e289]: 1,459 Sq. Ft.|3 Beds|2 Baths
                  - paragraph [ref=e291]: 1 Half Bath|2 Car Garage
                  - paragraph [ref=e293]: $499,990
              - button "Mark as favorite" [ref=e294] [cursor=pointer]:
                - img "Favorite Icon" [ref=e295]
          - generic [ref=e297]:
            - paragraph [ref=e300]: Ready Now
            - generic [ref=e302]:
              - link "Bishop Craftsman Elevation Rendering" [ref=e305]:
                - /url: /alberta/calgary/calgary/yorkville/bishop/20531-yorklyn-street-sw
                - img "Bishop Craftsman Elevation Rendering" [ref=e308]
              - link "View 20531 Yorklyn Street SW information.Bishop Floorplan | Detached 2,769 Sq. Ft. 5 Beds 3 Baths 1 Half Bath 2 Car Garage $804,990" [ref=e310]:
                - /url: /alberta/calgary/calgary/yorkville/bishop/20531-yorklyn-street-sw
                - generic [ref=e311]: 20531 Yorklyn Street SW
                - generic [ref=e312]: Bishop Floorplan | Detached
                - generic [ref=e315]:
                  - paragraph [ref=e317]: 2,769 Sq. Ft.|5 Beds|3 Baths
                  - paragraph [ref=e319]: 1 Half Bath|2 Car Garage
                  - paragraph [ref=e321]: $804,990
              - button "Mark as favorite" [ref=e322] [cursor=pointer]:
                - img "Favorite Icon" [ref=e323]
          - generic [ref=e325]:
            - link "View all" [ref=e326] [cursor=pointer]:
              - /url: /search?productType=qmi&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
              - generic [ref=e327]: View all
            - paragraph [ref=e328]: Showing 3 of 3 quick move-in homes
      - generic [ref=e331]:
        - article [ref=e332]:
          - heading "Golf" [level=3] [ref=e334]
          - paragraph [ref=e335]: Enjoy weekend downtime at Sirocco Golf Club.
        - article [ref=e336]:
          - heading "Transit" [level=3] [ref=e338]
          - paragraph [ref=e339]: Commutes are a breeze with multiple transit stops just outside the community.
        - article [ref=e340]:
          - heading "Nature" [level=3] [ref=e342]
          - paragraph [ref=e343]: Enjoy the outdoors at Fish Creek Provincial Park or along the Rotary/Mattamy Greenway.
        - article [ref=e344]:
          - heading "Parks" [level=3] [ref=e346]
          - paragraph [ref=e347]: Direct access to Central Park, Calgary’s only all-season, all-abilities park.
        - article [ref=e348]:
          - heading "Shopping" [level=3] [ref=e350]
          - paragraph [ref=e351]: Close to several shopping complexes with groceries and more across the street.
        - article [ref=e352]:
          - heading "Recreation" [level=3] [ref=e354]
          - paragraph [ref=e355]: Find family fun at recreation centres, Granary Road and Spruce Meadows.
      - generic [ref=e356]:
        - generic [ref=e359]:
          - img "Better Living headline, person sitting on chair in living room looking towards window with sunlight coming in" [ref=e365]
          - generic [ref=e369]:
            - heading "Solar Power Made Simple!" [level=2] [ref=e370]
            - paragraph [ref=e373]: Turn sunlight into savings with solar panels, now included on all newly built Calgary homes! Learn more about how generating your own solar power can help lower your energy bills and contribute to a healthier planet.
            - link "LEARN MORE" [ref=e375] [cursor=pointer]:
              - /url: https://mattamyhomes.com/alberta/calgary/promos/solar-initiative
              - generic [ref=e376]: LEARN MORE
        - generic [ref=e379]:
          - img "Aerial view of houses with solar panels on roof, trees in background" [ref=e385]
          - generic [ref=e389]:
            - heading "Where Value Grows" [level=2] [ref=e390]
            - paragraph [ref=e393]:
              - text: Find the home that perfectly suits your life in Yorkville. With the option of Hardie Board exteriors, your home is built to withstand all the elements. For those who need more room to grow, our
              - strong [ref=e394]: WideLot
              - text: ™ options offer larger, brighter rooms, better flow between spaces and inviting front porches to help you connect with neighbours. Plus, as part of our mission to make sustainable living easier and more accessible for all, solar panels are now included on all new homes in Calgary – this is where sunshine creates savings.
        - generic [ref=e397]:
          - img "Aerial image of Central Park with playground, pathways, grass and trees" [ref=e403]
          - generic [ref=e407]:
            - heading "Where Nature Is Nearby" [level=2] [ref=e408]
            - generic [ref=e409]: Nature is just steps away in Yorkville’s Central Park. This 4-acre green space is Calgary’s only all-season, all-abilities park. It offers something for everyone with a skate park, a playground, ping-pong tables, a puddle rink and more. When you want to venture further, Fish Creek Provincial Park is a short drive away and the Rotary/Mattamy Greenway connects you to the city on foot or bike. This is where nature is part of every day.
        - generic [ref=e412]:
          - img "Father and two children at grocery store with shopping cart" [ref=e418]
          - generic [ref=e422]:
            - heading "Where Errands Are Easy" [level=2] [ref=e423]
            - generic [ref=e424]: Just across the street from Yorkville, you’ll find groceries, a pharmacy, restaurants, fitness/yoga centres and local medical clinics. Multiple transit routes are within walking distance and a short drive will lead you to shopping centres, schools, libraries, recreation complexes and more. This is where everything you need is at your fingertips.
      - generic [ref=e426]:
        - heading "Thoughtfully designed with you in mind" [level=2] [ref=e427]
        - generic [ref=e428]: Explore the community or model homes by selecting from the options below.
        - generic [ref=e430]:
          - radiogroup "Content type" [ref=e432]:
            - generic [ref=e433] [cursor=pointer]:
              - text: Community Gallery
              - img [ref=e434]
            - paragraph [ref=e436]: Slide has changed view to 0
          - generic:
            - button "Community Gallery" [ref=e437] [cursor=pointer]
            - button "Fullerton" [ref=e438] [cursor=pointer]
            - button "Monarch" [ref=e439] [cursor=pointer]
            - button "Smythe" [ref=e440] [cursor=pointer]
          - radiogroup "Content type" [ref=e441] [cursor=pointer]:
            - radio "Videos" [ref=e442]:
              - img [ref=e444]
              - generic [ref=e447]: Videos
            - radio "360 Tours" [ref=e448]:
              - img [ref=e450]
              - generic [ref=e453]: 360 Tours
            - radio "Photos" [ref=e454]:
              - img [ref=e456]
              - generic [ref=e459]: Photos
          - generic [ref=e460]:
            - generic [ref=e465]:
              - button [ref=e470] [cursor=pointer]
              - iframe [ref=e475]:
                - generic [ref=f130e1]:
                  - heading "We couldn't verify the security of your connection." [level=1] [ref=f130e2]
                  - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f130e3]
              - iframe [ref=e480]:
                - generic [ref=f131e1]:
                  - heading "We couldn't verify the security of your connection." [level=1] [ref=f131e2]
                  - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f131e3]
              - iframe [ref=e485]:
                - generic [ref=f132e2]:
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
                        - 'link "The Rotary/Mattamy Greenway: An Urban Pathway Network Connecting the City of Calgary"':
                          - /url: https://vimeo.com/793022759?fl=pl&fe=ti
                        - generic: "The Rotary/Mattamy Greenway: An Urban Pathway Network Connecting the City of Calgary"
                      - link "Mattamy Homes":
                        - /url: https://vimeo.com/user30910553?fl=pl&fe=by
                        - generic: Mattamy Homes
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - generic: More options
                          - button "More options" [ref=f132e9] [cursor=pointer]:
                            - img
                    - generic:
                      - button "Play" [ref=f132e11] [cursor=pointer]:
                        - img [ref=f132e12]
                        - generic:
                          - generic: Play
                          - img [ref=f132e15]
                      - generic [ref=f132e21]:
                        - generic [ref=f132e22]:
                          - slider "Progress Bar" [ref=f132e23] [cursor=pointer]
                          - generic:
                            - generic:
                              - generic: 00:00
                          - generic [ref=f132e28]: 02:28
                        - generic [ref=f132e29]:
                          - generic [ref=f132e30]:
                            - generic [ref=f132e31]:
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
                          - button "Show controls" [ref=f132e33] [cursor=pointer]:
                            - img [ref=f132e34]
                            - generic:
                              - generic: Show controls
                          - link "Watch on Vimeo" [ref=f132e36]:
                            - /url: https://vimeo.com/793022759?fl=pl&fe=vl
                            - img [ref=f132e37]
              - button [ref=e490] [cursor=pointer]
              - button [ref=e495] [cursor=pointer]
              - button [ref=e500] [cursor=pointer]
              - button [ref=e505] [cursor=pointer]
              - button [ref=e510] [cursor=pointer]
              - button [ref=e515] [cursor=pointer]
              - button [ref=e520] [cursor=pointer]
              - button [ref=e525] [cursor=pointer]
              - button [ref=e530] [cursor=pointer]
              - button [ref=e535] [cursor=pointer]
              - button [ref=e540] [cursor=pointer]
              - button [ref=e545] [cursor=pointer]
              - button [ref=e550] [cursor=pointer]
              - button [ref=e555] [cursor=pointer]
              - iframe [ref=e560]:
                - main "145 Carrington Circle NW" [ref=f133e3]:
                  - generic "145 Carrington Circle NW" [ref=f133e5]
                  - generic [ref=f133e6] [cursor=pointer]:
                    - heading "145 Carrington Circle NW" [level=1] [ref=f133e9]
                    - generic [ref=f133e11]:
                      - img [ref=f133e12]
                      - button "Play" [ref=f133e15]:
                        - img [ref=f133e16]
                    - generic [ref=f133e18]:
                      - generic [ref=f133e19]: Powered by
                      - img "Matterport logo." [ref=f133e20]
              - iframe [ref=e565]:
                - generic [ref=f134e3] [cursor=pointer]:
                  - img [ref=f134e4]
                  - generic [ref=f134e5]:
                    - generic [ref=f134e6]: CLICK TO EXPLORE
                    - generic [ref=f134e7]:
                      - img [ref=f134e8]
                      - img [ref=f134e9]
              - iframe [ref=e570]:
                - main "Smythe" [ref=f135e3]:
                  - generic "Smythe" [ref=f135e5]
                  - generic [ref=f135e6] [cursor=pointer]:
                    - heading "Smythe" [level=1] [ref=f135e9]
                    - generic [ref=f135e11]:
                      - img [ref=f135e12]
                      - button "Play" [ref=f135e15]:
                        - img [ref=f135e16]
                    - generic [ref=f135e18]:
                      - generic [ref=f135e19]: Powered by
                      - img "Matterport logo." [ref=f135e20]
              - iframe [ref=e575]:
                - generic [active] [ref=f136e1]:
                  - main [ref=f136e2]:
                    - generic [ref=f136e3]:
                      - generic [ref=f136e4]:
                        - img "Icon for my.matterport.com" [ref=f136e5]
                        - heading "my.matterport.com" [level=1] [ref=f136e6]
                      - heading "Performing security verification" [level=2] [ref=f136e7]
                      - paragraph [ref=f136e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                  - contentinfo [ref=f136e13]:
                    - generic [ref=f136e15]:
                      - generic [ref=f136e17]:
                        - text: "Ray ID:"
                        - code [ref=f136e18]: a66503b77f7ac17b
                      - generic [ref=f136e19]:
                        - generic [ref=f136e20]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f136e21] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f136e23] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e580]:
                - generic [ref=f137e3] [cursor=pointer]:
                  - img [ref=f137e4]
                  - generic [ref=f137e5]:
                    - generic [ref=f137e6]: CLICK TO EXPLORE
                    - generic [ref=f137e7]:
                      - img [ref=f137e8]
                      - img [ref=f137e9]
              - iframe [ref=e585]:
                - main "127 Carrington Circle NW" [ref=f138e3]:
                  - generic "127 Carrington Circle NW" [ref=f138e5]
                  - generic [ref=f138e6] [cursor=pointer]:
                    - heading "127 Carrington Circle NW" [level=1] [ref=f138e9]
                    - generic [ref=f138e11]:
                      - img [ref=f138e12]
                      - button "Play" [ref=f138e15]:
                        - img [ref=f138e16]
                    - generic [ref=f138e18]:
                      - generic [ref=f138e19]: Powered by
                      - img "Matterport logo." [ref=f138e20]
              - iframe [ref=e590]:
                - main "135 Carrington Circle NW" [ref=f139e3]:
                  - generic "135 Carrington Circle NW" [ref=f139e5]
                  - generic [ref=f139e6] [cursor=pointer]:
                    - heading "135 Carrington Circle NW" [level=1] [ref=f139e9]
                    - generic [ref=f139e11]:
                      - img [ref=f139e12]
                      - button "Play" [ref=f139e15]:
                        - img [ref=f139e16]
                    - generic [ref=f139e18]:
                      - generic [ref=f139e19]: Powered by
                      - img "Matterport logo." [ref=f139e20]
              - iframe [ref=e595]:
                - generic [active] [ref=f140e1]:
                  - main [ref=f140e2]:
                    - generic [ref=f140e3]:
                      - generic [ref=f140e4]:
                        - img "Icon for my.matterport.com" [ref=f140e5]
                        - heading "my.matterport.com" [level=1] [ref=f140e6]
                      - heading "Performing security verification" [level=2] [ref=f140e7]
                      - paragraph [ref=f140e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                  - contentinfo [ref=f140e13]:
                    - generic [ref=f140e15]:
                      - generic [ref=f140e17]:
                        - text: "Ray ID:"
                        - code [ref=f140e18]: a66503b77f84c17b
                      - generic [ref=f140e19]:
                        - generic [ref=f140e20]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f140e21] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f140e23] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e600]:
                - generic [ref=f141e3] [cursor=pointer]:
                  - img [ref=f141e4]
                  - generic [ref=f141e5]:
                    - generic [ref=f141e6]: CLICK TO EXPLORE
                    - generic [ref=f141e7]:
                      - img [ref=f141e8]
                      - img [ref=f141e9]
              - iframe [ref=e605]:
                - main "Monarch" [ref=f142e3]:
                  - generic "Monarch" [ref=f142e5]
                  - generic [ref=f142e6] [cursor=pointer]:
                    - heading "Monarch" [level=1] [ref=f142e9]
                    - generic [ref=f142e11]:
                      - img [ref=f142e12]
                      - button "Play" [ref=f142e15]:
                        - img [ref=f142e16]
                    - generic [ref=f142e18]:
                      - generic [ref=f142e19]: Powered by
                      - img "Matterport logo." [ref=f142e20]
              - iframe [ref=e610]:
                - generic [ref=f143e3] [cursor=pointer]:
                  - img [ref=f143e4]
                  - generic [ref=f143e5]:
                    - generic [ref=f143e6]: CLICK TO EXPLORE
                    - generic [ref=f143e7]:
                      - img [ref=f143e8]
                      - img [ref=f143e9]
              - iframe [ref=e615]:
                - generic [ref=f144e3] [cursor=pointer]:
                  - img [ref=f144e4]
                  - generic [ref=f144e5]:
                    - generic [ref=f144e6]: CLICK TO EXPLORE
                    - generic [ref=f144e7]:
                      - img [ref=f144e8]
                      - img [ref=f144e9]
              - iframe [ref=e620]:
                - generic [ref=f145e13]:
                  - generic [ref=f145e32]: LIVING ROOM
                  - generic [ref=f145e40]: Finch
                  - generic [ref=f145e45]:
                    - generic [ref=f145e50]:
                      - img
                    - generic [ref=f145e55]:
                      - img
                    - generic [ref=f145e60]:
                      - img
                  - generic [ref=f145e78]:
                    - generic [ref=f145e81]: Disclaimer
                    - paragraph [ref=f145e82]
                    - generic [ref=f145e84]: All illustrations are artist’s concept. Specifications, terms, and conditions are subject to change without notice.
              - iframe [ref=e625]:
                - generic [ref=f146e3] [cursor=pointer]:
                  - img [ref=f146e4]
                  - generic [ref=f146e5]:
                    - generic [ref=f146e6]: CLICK TO EXPLORE
                    - generic [ref=f146e7]:
                      - img [ref=f146e8]
                      - img [ref=f146e9]
              - iframe [ref=e630]:
                - generic [ref=f147e3] [cursor=pointer]:
                  - img [ref=f147e4]
                  - generic [ref=f147e5]:
                    - generic [ref=f147e6]: CLICK TO EXPLORE
                    - generic [ref=f147e7]:
                      - img [ref=f147e8]
                      - img [ref=f147e9]
              - iframe [ref=e635]:
                - generic [ref=f148e3] [cursor=pointer]:
                  - img [ref=f148e4]
                  - generic [ref=f148e5]:
                    - generic [ref=f148e6]: CLICK TO EXPLORE
                    - generic [ref=f148e7]:
                      - img [ref=f148e8]
                      - img [ref=f148e9]
              - iframe [ref=e640]:
                - generic [ref=f149e3] [cursor=pointer]:
                  - img [ref=f149e4]
                  - generic [ref=f149e5]:
                    - generic [ref=f149e6]: CLICK TO EXPLORE
                    - generic [ref=f149e7]:
                      - img [ref=f149e8]
                      - img [ref=f149e9]
              - iframe [ref=e645]:
                - generic [ref=f150e3] [cursor=pointer]:
                  - img [ref=f150e4]
                  - generic [ref=f150e5]:
                    - generic [ref=f150e6]: CLICK TO EXPLORE
                    - generic [ref=f150e7]:
                      - img [ref=f150e8]
                      - img [ref=f150e9]
              - button [ref=e650] [cursor=pointer]
              - button [ref=e655] [cursor=pointer]
              - button [ref=e660] [cursor=pointer]
              - button [ref=e665] [cursor=pointer]
              - button [ref=e670] [cursor=pointer]
              - button [ref=e675] [cursor=pointer]
              - button [ref=e680] [cursor=pointer]
              - button [ref=e685] [cursor=pointer]
              - button [ref=e690] [cursor=pointer]
              - button [ref=e695] [cursor=pointer]
              - button [ref=e700] [cursor=pointer]
              - button [ref=e705] [cursor=pointer]
              - button [ref=e710] [cursor=pointer]
              - iframe [ref=e715]:
                - generic [ref=f151e1]:
                  - heading "We couldn't verify the security of your connection." [level=1] [ref=f151e2]
                  - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f151e3]
            - generic [ref=e717]: Yorkville Central Park Promotion Video
            - paragraph [ref=e719]:
              - generic [ref=e720]: Slide number
              - text: 1/48
        - generic [ref=e721]:
          - generic [ref=e722]:
            - text: "Transcript:"
            - 'link "Download Yorkville Central Park: Grand Opening Event (.txt file) transcript" [ref=e723]':
              - /url: blob:https://mattamyhomes.com/cd3debbe-d6f6-43fc-b409-e54328d2e5e8
              - text: "Yorkville Central Park: Grand Opening Event (.txt file)"
          - generic [ref=e724]:
            - text: "Transcript:"
            - link "Download Yorkville in Calgary Alberta (.txt file) transcript" [ref=e725]:
              - /url: blob:https://mattamyhomes.com/c15e503b-3817-4c45-986c-a1a30200b161
              - text: Yorkville in Calgary Alberta (.txt file)
          - generic [ref=e726]:
            - text: "Transcript:"
            - link "Download The Mattamy/Rotary Greenway (.txt file) transcript" [ref=e727]:
              - /url: blob:https://mattamyhomes.com/c7810aa0-3b4e-4c54-b7d5-d9bede53cc44
              - text: The Mattamy/Rotary Greenway (.txt file)
      - generic [ref=e730]:
        - heading "Conveniently located to fit your needs" [level=2] [ref=e731]
        - button "Nearby Services dropdown list" [ref=e736] [cursor=pointer]:
          - generic [ref=e738]: What's Nearby
          - img [ref=e740]
        - generic [ref=e744]:
          - generic [ref=e750]:
            - button "+" [ref=e751] [cursor=pointer]
            - button "-" [ref=e752] [cursor=pointer]
          - generic [ref=e753]:
            - button "Move map up" [ref=e755] [cursor=pointer]:
              - img [ref=e756]
            - button "Move map left" [ref=e759] [cursor=pointer]:
              - img [ref=e760]
            - button "Reset map" [ref=e762] [cursor=pointer]:
              - img [ref=e763]
            - button "Move map right" [ref=e766] [cursor=pointer]:
              - img [ref=e767]
            - button "Move map down" [ref=e770] [cursor=pointer]:
              - img [ref=e771]
      - generic [ref=e775]:
        - heading "Explore the community" [level=2] [ref=e776]
        - generic [ref=e777]: Take a closer look at the community sitemap and get familiar with our available offerings.
        - button "VIEW SITEMAP" [ref=e778] [cursor=pointer]:
          - generic [ref=e779]: VIEW SITEMAP
      - generic [ref=e783]:
        - img "View of Calgary by the water with high-rise buildings and a bridge" [ref=e789]
        - generic [ref=e794]:
          - heading "Mattamy Homes in Calgary" [level=2] [ref=e795]
          - generic [ref=e796]: Experience vibrancy, rich culture and inspiring landscapes at the foothills of Canada's Rocky Mountains.
          - link "Learn More About Living in Calgary" [ref=e798] [cursor=pointer]:
            - /url: /alberta/calgary
            - generic [ref=e799]: Learn More About Living in Calgary
      - generic [ref=e802]:
        - button [ref=e803] [cursor=pointer]:
          - img [ref=e804]
        - generic [ref=e808]:
          - generic [ref=e809]:
            - heading "Sign Up For Community Updates" [level=3] [ref=e810]
            - generic [ref=e812]: Required fields are marked with *
            - separator [ref=e813]
          - generic [ref=e814]:
            - textbox [ref=e815]
            - textbox "company" [ref=e816]:
              - /placeholder: ""
            - generic [ref=e817]:
              - generic [ref=e818]: First name *
              - textbox "First name" [ref=e820]:
                - /placeholder: ""
              - generic [ref=e821]:
                - img [ref=e822]
                - generic [ref=e824]: "Error: First name is Required"
            - generic [ref=e825]:
              - generic [ref=e826]: Last name *
              - textbox "Last name" [ref=e828]:
                - /placeholder: ""
              - generic [ref=e829]:
                - img [ref=e830]
                - generic [ref=e832]: "Error: Last name is Required"
            - generic [ref=e833]:
              - generic [ref=e834]: Email *
              - textbox "Email" [ref=e836]:
                - /placeholder: ""
              - generic [ref=e837]:
                - img [ref=e838]
                - generic [ref=e840]: "Error: Email is Required"
            - generic [ref=e841]:
              - generic [ref=e842]: Country of Residence *
              - generic [ref=e843]:
                - combobox "Country of Residence" [ref=e844] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Canada"
                  - option "United States"
                  - option "Other"
                - generic:
                  - img
              - generic [ref=e845]:
                - img [ref=e846]
                - generic [ref=e848]: "Error: Country of Residence is Required"
            - generic [ref=e849]:
              - generic [ref=e850]: Zip/Postal Code *
              - textbox "Zip/Postal Code" [ref=e852]:
                - /placeholder: ""
              - generic [ref=e853]:
                - img [ref=e854]
                - generic [ref=e856]: "Error: Zip/Postal Code is Required"
            - generic [ref=e857]:
              - generic [ref=e858]: Phone number
              - textbox "Phone number" [ref=e860]:
                - /placeholder: ""
            - generic [ref=e861]:
              - generic [ref=e862]:
                - text: When do you want to move into your home?
                - generic [ref=e863]: "*"
              - generic [ref=e864]:
                - combobox "When do you want to move into your home?" [ref=e865] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "0-3 Months"
                  - option "3-6 Months"
                  - option "6-12 Months"
                  - option "12+ Months"
                - generic:
                  - img
            - generic [ref=e866]:
              - generic [ref=e867]:
                - text: Are you a first time homebuyer?
                - generic [ref=e868]: "*"
              - generic [ref=e869]:
                - combobox "Are you a first time homebuyer?" [ref=e870] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "No"
                  - option "Yes"
                - generic:
                  - img
              - generic [ref=e871]:
                - img [ref=e872]
                - generic [ref=e874]: "Error: Are you a first time homebuyer? is Required"
            - generic [ref=e875]:
              - generic [ref=e876]:
                - text: How many bedrooms do you need?
                - generic [ref=e877]: "*"
              - generic [ref=e878]:
                - combobox "How many bedrooms do you need?" [ref=e879] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "1"
                  - option "2"
                  - option "3"
                  - option "4"
                  - option "5+"
                - generic:
                  - img
              - generic [ref=e880]:
                - img [ref=e881]
                - generic [ref=e883]: "Error: How many bedrooms do you need? is Required"
            - generic [ref=e884]:
              - generic [ref=e885]:
                - text: What is your budget?
                - generic [ref=e886]: "*"
              - generic [ref=e887]:
                - combobox "What is your budget?" [ref=e888] [cursor=pointer]:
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
              - generic [ref=e889]:
                - img [ref=e890]
                - generic [ref=e892]: "Error: What is your budget? is Required"
            - generic [ref=e894] [cursor=pointer]:
              - checkbox "I am a Real Estate Agent" [ref=e895]
              - generic [ref=e896]: I am a Real Estate Agent
            - generic [ref=e898] [cursor=pointer]:
              - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Policy ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Policy , SMS Privacy Policy , SMS Terms of Service , and/or Contact Us ." [ref=e899]'
              - generic [ref=e900]:
                - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                - link "SMS Privacy Policy" [ref=e901]:
                  - /url: /sms-privacy-policy
                - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                - link "Privacy Policy" [ref=e902]:
                  - /url: /privacy-policy
                - text: ","
                - link "SMS Privacy Policy" [ref=e903]:
                  - /url: /sms-privacy-policy
                - text: ","
                - link "SMS Terms of Service" [ref=e904]:
                  - /url: /sms-terms-of-service
                - text: ", and/or"
                - link "Contact Us" [ref=e905]:
                  - /url: /contact-us
                - text: .
            - button "SUBMIT" [ref=e907] [cursor=pointer]
      - button "View promotions" [ref=e909] [cursor=pointer]:
        - generic [ref=e910]: View promotions
        - img [ref=e911]
      - generic [ref=e915] [cursor=pointer]:
        - button "New home rebates available!" [ref=e916]:
          - generic [ref=e918]:
            - img "Click Here New home rebates available!" [ref=e921]
            - generic [ref=e924]: click here
        - generic [ref=e925]: "1"
        - img [ref=e927]
    - contentinfo "footer" [ref=e929]:
      - generic [ref=e931]:
        - generic [ref=e932]:
          - generic [ref=e933]:
            - heading "Explore" [level=2] [ref=e934]
            - list [ref=e936]:
              - listitem [ref=e937]:
                - link "Mattamy Homes USA" [ref=e938]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e939]:
                - link "Mattamy Homes Canada" [ref=e940]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e941]:
                - link "Design Studio" [ref=e942]:
                  - /url: /design-studio
              - listitem [ref=e943]:
                - link "Customer Care" [ref=e944]:
                  - /url: /customer-care
          - generic [ref=e946]:
            - heading "About Mattamy" [level=2] [ref=e947]
            - list [ref=e949]:
              - listitem [ref=e950]:
                - link "About Us" [ref=e951]:
                  - /url: /about/about-mattamy
              - listitem [ref=e952]:
                - link "Contact Us" [ref=e953]:
                  - /url: /contact
              - listitem [ref=e954]:
                - link "Careers" [ref=e955]:
                  - /url: /about/careers
              - listitem [ref=e956]:
                - link "Media and Investor Relations" [ref=e957]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e959]:
            - heading "Connect With Us" [level=2] [ref=e960]
            - generic [ref=e962]:
              - link "Facebook (opens in a new tab)" [ref=e963]:
                - /url: fb://profile/MattamyHomes
                - img [ref=e964]
              - link "Instagram (opens in a new tab)" [ref=e966]:
                - /url: instagram://user?username=mattamyhomes
                - img [ref=e967]
              - link "Youtube (opens in a new tab)" [ref=e969]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e970]
              - link "Pinterest (opens in a new tab)" [ref=e972]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e973]
              - link "Linkedin (opens in a new tab)" [ref=e975]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e976]
        - generic [ref=e979]:
          - paragraph [ref=e980]:
            - link "Accessibility" [ref=e981]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e982]: "|"
            - button "Cookie Settings" [ref=e983] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e984]: "|"
            - link "Legal Disclaimers" [ref=e985]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e986]: "|"
            - link "Privacy Policy" [ref=e987]:
              - /url: /privacy-policies
              - text: Privacy Policy
              - generic [ref=e988]: "|"
            - link "Terms and Conditions" [ref=e989]:
              - /url: /terms-and-conditions
          - paragraph [ref=e990]: ©2026 Mattamy Homes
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