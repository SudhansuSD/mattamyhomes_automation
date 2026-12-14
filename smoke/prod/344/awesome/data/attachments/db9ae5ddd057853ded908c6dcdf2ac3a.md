# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: communityPage.spec.ts >> Community Detail - Yorkville >> Lead Form >> Get Information Form Validation >> @smoke @regression | CAN | Validate community sideModalForm fields
- Location: tests/communityPage.spec.ts:99:11

# Error details

```
TimeoutError: locator.click: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('#HeaderPlanPage button').filter({ hasText: /^\s*(?:Get Information|Stay Updated)\s*$/i }).first()
    - locator resolved to <button tabindex="0" color="action-blue" textcolor="action-blue" aria-label="Stay updated about this community" class="Button__StyledButton-sc-dz2fra-0 gDZzVX inline-block uppercase font-trade-gothic-20 py-4 px-8 tracking-wide w-full md:w-auto content-center h-60-mattamy text-white bg-action-blue hover:bg-mattamy-blue cursor-pointer text-lg">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action

```

# Page snapshot

```yaml
- generic [ref=e1]:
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
        - button "Stay updated about this community" [active] [ref=e44] [cursor=pointer]:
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
          - link "View 1 Quick Move-Ins" [ref=e70]:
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
            - radio "Show Quick Move-In Homes, 1 available" [checked] [ref=e232] [cursor=pointer]:
              - generic:
                - generic: "1"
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
            - link "View all" [ref=e270] [cursor=pointer]:
              - /url: /search?productType=qmi&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
              - generic [ref=e271]: View all
            - paragraph [ref=e272]: Showing 1 of 1 quick move-in homes
      - generic [ref=e275]:
        - article [ref=e276]:
          - heading "Golf" [level=3] [ref=e278]
          - paragraph [ref=e279]: Enjoy weekend downtime at Sirocco Golf Club.
        - article [ref=e280]:
          - heading "Transit" [level=3] [ref=e282]
          - paragraph [ref=e283]: Commutes are a breeze with multiple transit stops just outside the community.
        - article [ref=e284]:
          - heading "Nature" [level=3] [ref=e286]
          - paragraph [ref=e287]: Enjoy the outdoors at Fish Creek Provincial Park or along the Rotary/Mattamy Greenway.
        - article [ref=e288]:
          - heading "Parks" [level=3] [ref=e290]
          - paragraph [ref=e291]: Direct access to Central Park, Calgary’s only all-season, all-abilities park.
        - article [ref=e292]:
          - heading "Shopping" [level=3] [ref=e294]
          - paragraph [ref=e295]: Close to several shopping complexes with groceries and more across the street.
        - article [ref=e296]:
          - heading "Recreation" [level=3] [ref=e298]
          - paragraph [ref=e299]: Find family fun at recreation centres, Granary Road and Spruce Meadows.
      - generic [ref=e300]:
        - generic [ref=e303]:
          - img "Better Living headline, person sitting on chair in living room looking towards window with sunlight coming in" [ref=e309]
          - generic [ref=e313]:
            - heading "Solar Power Made Simple!" [level=2] [ref=e314]
            - paragraph [ref=e317]: Turn sunlight into savings with solar panels, now included on all newly built Calgary homes! Learn more about how generating your own solar power can help lower your energy bills and contribute to a healthier planet.
            - link "LEARN MORE" [ref=e319] [cursor=pointer]:
              - /url: https://mattamyhomes.com/alberta/calgary/promos/solar-initiative
              - generic [ref=e320]: LEARN MORE
        - generic [ref=e323]:
          - img "Aerial view of houses with solar panels on roof, trees in background" [ref=e329]
          - generic [ref=e333]:
            - heading "Where Value Grows" [level=2] [ref=e334]
            - paragraph [ref=e337]:
              - text: Find the home that perfectly suits your life in Yorkville. With the option of Hardie Board exteriors, your home is built to withstand all the elements. For those who need more room to grow, our
              - strong [ref=e338]: WideLot
              - text: ™ options offer larger, brighter rooms, better flow between spaces and inviting front porches to help you connect with neighbours. Plus, as part of our mission to make sustainable living easier and more accessible for all, solar panels are now included on all new homes in Calgary – this is where sunshine creates savings.
        - generic [ref=e341]:
          - img "Aerial image of Central Park with playground, pathways, grass and trees" [ref=e347]
          - generic [ref=e351]:
            - heading "Where Nature Is Nearby" [level=2] [ref=e352]
            - generic [ref=e353]: Nature is just steps away in Yorkville’s Central Park. This 4-acre green space is Calgary’s only all-season, all-abilities park. It offers something for everyone with a skate park, a playground, ping-pong tables, a puddle rink and more. When you want to venture further, Fish Creek Provincial Park is a short drive away and the Rotary/Mattamy Greenway connects you to the city on foot or bike. This is where nature is part of every day.
        - generic [ref=e356]:
          - img "Father and two children at grocery store with shopping cart" [ref=e362]
          - generic [ref=e366]:
            - heading "Where Errands Are Easy" [level=2] [ref=e367]
            - generic [ref=e368]: Just across the street from Yorkville, you’ll find groceries, a pharmacy, restaurants, fitness/yoga centres and local medical clinics. Multiple transit routes are within walking distance and a short drive will lead you to shopping centres, schools, libraries, recreation complexes and more. This is where everything you need is at your fingertips.
      - generic [ref=e370]:
        - heading "Thoughtfully designed with you in mind" [level=2] [ref=e371]
        - generic [ref=e372]: Explore the community or model homes by selecting from the options below.
        - generic [ref=e374]:
          - radiogroup "Content type" [ref=e376]:
            - generic [ref=e377] [cursor=pointer]:
              - text: Community Gallery
              - img [ref=e378]
            - paragraph [ref=e380]: Slide has changed view to 0
          - generic:
            - button "Community Gallery" [ref=e381] [cursor=pointer]
            - button "Fullerton" [ref=e382] [cursor=pointer]
            - button "Monarch" [ref=e383] [cursor=pointer]
            - button "Smythe" [ref=e384] [cursor=pointer]
          - radiogroup "Content type" [ref=e385] [cursor=pointer]:
            - radio "Videos" [ref=e386]:
              - img [ref=e388]
              - generic [ref=e391]: Videos
            - radio "360 Tours" [ref=e392]:
              - img [ref=e394]
              - generic [ref=e397]: 360 Tours
            - radio "Photos" [ref=e398]:
              - img [ref=e400]
              - generic [ref=e403]: Photos
          - generic [ref=e404]:
            - generic [ref=e409]:
              - button [ref=e414] [cursor=pointer]
              - iframe [ref=e419]:
                - img [ref=f114e1]
              - iframe [ref=e424]:
                - img [ref=f115e1]
              - iframe [ref=e429]:
                - img [ref=f116e1]
              - button [ref=e434] [cursor=pointer]
              - button [ref=e439] [cursor=pointer]
              - button [ref=e444] [cursor=pointer]
              - button [ref=e449] [cursor=pointer]
              - button [ref=e454] [cursor=pointer]
              - button [ref=e459] [cursor=pointer]
              - button [ref=e464] [cursor=pointer]
              - button [ref=e469] [cursor=pointer]
              - button [ref=e474] [cursor=pointer]
              - button [ref=e479] [cursor=pointer]
              - button [ref=e484] [cursor=pointer]
              - button [ref=e489] [cursor=pointer]
              - button [ref=e494] [cursor=pointer]
              - button [ref=e499] [cursor=pointer]
              - iframe [ref=e504]:
                - main "145 Carrington Circle NW" [ref=f117e3]:
                  - generic "145 Carrington Circle NW" [ref=f117e5]
                  - generic [ref=f117e6] [cursor=pointer]:
                    - heading "145 Carrington Circle NW" [level=1] [ref=f117e9]
                    - generic [ref=f117e11]:
                      - img [ref=f117e12]
                      - button "Play" [ref=f117e15]:
                        - img [ref=f117e16]
                    - generic [ref=f117e18]:
                      - generic [ref=f117e19]: Powered by
                      - img "Matterport logo." [ref=f117e20]
              - iframe [ref=e509]:
                - generic [ref=f118e3] [cursor=pointer]:
                  - img [ref=f118e4]
                  - generic [ref=f118e5]:
                    - generic [ref=f118e6]: CLICK TO EXPLORE
                    - generic [ref=f118e7]:
                      - img [ref=f118e8]
                      - img [ref=f118e9]
              - iframe [ref=e514]:
                - main "Smythe" [ref=f119e3]:
                  - generic "Smythe" [ref=f119e5]
                  - generic [ref=f119e6] [cursor=pointer]:
                    - heading "Smythe" [level=1] [ref=f119e9]
                    - generic [ref=f119e11]:
                      - img [ref=f119e12]
                      - button "Play" [ref=f119e15]:
                        - img [ref=f119e16]
                    - generic [ref=f119e18]:
                      - generic [ref=f119e19]: Powered by
                      - img "Matterport logo." [ref=f119e20]
              - iframe [ref=e519]:
                - main "35 Cityscape Common NE" [ref=f120e3]:
                  - generic "35 Cityscape Common NE" [ref=f120e5]
                  - generic [ref=f120e6] [cursor=pointer]:
                    - heading "35 Cityscape Common NE" [level=1] [ref=f120e9]
                    - generic [ref=f120e11]:
                      - img [ref=f120e12]
                      - button "Play" [ref=f120e15]:
                        - img [ref=f120e16]
                    - generic [ref=f120e18]:
                      - generic [ref=f120e19]: Powered by
                      - img "Matterport logo." [ref=f120e20]
              - iframe [ref=e524]:
                - generic [ref=f121e3] [cursor=pointer]:
                  - img [ref=f121e4]
                  - generic [ref=f121e5]:
                    - generic [ref=f121e6]: CLICK TO EXPLORE
                    - generic [ref=f121e7]:
                      - img [ref=f121e8]
                      - img [ref=f121e9]
              - iframe [ref=e529]:
                - main "127 Carrington Circle NW" [ref=f122e3]:
                  - generic "127 Carrington Circle NW" [ref=f122e5]
                  - generic [ref=f122e6] [cursor=pointer]:
                    - heading "127 Carrington Circle NW" [level=1] [ref=f122e9]
                    - generic [ref=f122e11]:
                      - img [ref=f122e12]
                      - button "Play" [ref=f122e15]:
                        - img [ref=f122e16]
                    - generic [ref=f122e18]:
                      - generic [ref=f122e19]: Powered by
                      - img "Matterport logo." [ref=f122e20]
              - iframe [ref=e534]:
                - main "135 Carrington Circle NW" [ref=f123e3]:
                  - generic "135 Carrington Circle NW" [ref=f123e5]
                  - generic [ref=f123e6] [cursor=pointer]:
                    - heading "135 Carrington Circle NW" [level=1] [ref=f123e9]
                    - generic [ref=f123e11]:
                      - img [ref=f123e12]
                      - button "Play" [ref=f123e15]:
                        - img [ref=f123e16]
                    - generic [ref=f123e18]:
                      - generic [ref=f123e19]: Powered by
                      - img "Matterport logo." [ref=f123e20]
              - iframe [ref=e539]:
                - main "39 Cityscape Common NE" [ref=f124e3]:
                  - generic "39 Cityscape Common NE" [ref=f124e5]
                  - generic [ref=f124e6] [cursor=pointer]:
                    - heading "39 Cityscape Common NE" [level=1] [ref=f124e9]
                    - generic [ref=f124e11]:
                      - img [ref=f124e12]
                      - button "Play" [ref=f124e15]:
                        - img [ref=f124e16]
                    - generic [ref=f124e18]:
                      - generic [ref=f124e19]: Powered by
                      - img "Matterport logo." [ref=f124e20]
              - iframe [ref=e544]:
                - generic [ref=f125e3] [cursor=pointer]:
                  - img [ref=f125e4]
                  - generic [ref=f125e5]:
                    - generic [ref=f125e6]: CLICK TO EXPLORE
                    - generic [ref=f125e7]:
                      - img [ref=f125e8]
                      - img [ref=f125e9]
              - iframe [ref=e549]:
                - generic [active] [ref=f126e1]:
                  - main [ref=f126e2]:
                    - generic [ref=f126e3]:
                      - generic [ref=f126e4]:
                        - img "Icon for my.matterport.com" [ref=f126e5]
                        - heading "my.matterport.com" [level=1] [ref=f126e6]
                      - heading "Performing security verification" [level=2] [ref=f126e7]
                      - paragraph [ref=f126e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                  - contentinfo [ref=f126e13]:
                    - generic [ref=f126e15]:
                      - generic [ref=f126e17]:
                        - text: "Ray ID:"
                        - code [ref=f126e18]: a6a09faa5e9f6d8d
                      - generic [ref=f126e19]:
                        - generic [ref=f126e20]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f126e21] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f126e23] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e554]:
                - generic [ref=f127e3] [cursor=pointer]:
                  - img [ref=f127e4]
                  - generic [ref=f127e5]:
                    - generic [ref=f127e6]: CLICK TO EXPLORE
                    - generic [ref=f127e7]:
                      - img [ref=f127e8]
                      - img [ref=f127e9]
              - iframe [ref=e559]:
                - generic [ref=f128e3] [cursor=pointer]:
                  - img [ref=f128e4]
                  - generic [ref=f128e5]:
                    - generic [ref=f128e6]: CLICK TO EXPLORE
                    - generic [ref=f128e7]:
                      - img [ref=f128e8]
                      - img [ref=f128e9]
              - iframe [ref=e564]:
                - generic [ref=f129e14]:
                  - generic [ref=f129e43]: LIVING ROOM
                  - generic [ref=f129e51]: Finch
                  - generic [ref=f129e56]:
                    - generic [ref=f129e61]:
                      - img
                    - generic [ref=f129e66]:
                      - img
                    - generic [ref=f129e71]:
                      - img
                  - generic [ref=f129e89]:
                    - generic [ref=f129e92]: Disclaimer
                    - paragraph [ref=f129e93]
                    - generic [ref=f129e95]: All illustrations are artist’s concept. Specifications, terms, and conditions are subject to change without notice.
              - iframe [ref=e569]:
                - generic [ref=f130e3] [cursor=pointer]:
                  - img [ref=f130e4]
                  - generic [ref=f130e5]:
                    - generic [ref=f130e6]: CLICK TO EXPLORE
                    - generic [ref=f130e7]:
                      - img [ref=f130e8]
                      - img [ref=f130e9]
              - iframe [ref=e574]:
                - generic [ref=f131e3] [cursor=pointer]:
                  - img [ref=f131e4]
                  - generic [ref=f131e5]:
                    - generic [ref=f131e6]: CLICK TO EXPLORE
                    - generic [ref=f131e7]:
                      - img [ref=f131e8]
                      - img [ref=f131e9]
              - iframe [ref=e579]:
                - generic [ref=f132e3] [cursor=pointer]:
                  - img [ref=f132e4]
                  - generic [ref=f132e5]:
                    - generic [ref=f132e6]: CLICK TO EXPLORE
                    - generic [ref=f132e7]:
                      - img [ref=f132e8]
                      - img [ref=f132e9]
              - iframe [ref=e584]:
                - generic [ref=f133e3] [cursor=pointer]:
                  - img [ref=f133e4]
                  - generic [ref=f133e5]:
                    - generic [ref=f133e6]: CLICK TO EXPLORE
                    - generic [ref=f133e7]:
                      - img [ref=f133e8]
                      - img [ref=f133e9]
              - iframe [ref=e589]:
                - generic [ref=f134e3] [cursor=pointer]:
                  - img [ref=f134e4]
                  - generic [ref=f134e5]:
                    - generic [ref=f134e6]: CLICK TO EXPLORE
                    - generic [ref=f134e7]:
                      - img [ref=f134e8]
                      - img [ref=f134e9]
              - button [ref=e594] [cursor=pointer]
              - button [ref=e599] [cursor=pointer]
              - button [ref=e604] [cursor=pointer]
              - button [ref=e609] [cursor=pointer]
              - button [ref=e614] [cursor=pointer]
              - button [ref=e619] [cursor=pointer]
              - button [ref=e624] [cursor=pointer]
              - button [ref=e629] [cursor=pointer]
              - button [ref=e634] [cursor=pointer]
              - button [ref=e639] [cursor=pointer]
              - button [ref=e644] [cursor=pointer]
              - button [ref=e649] [cursor=pointer]
              - button [ref=e654] [cursor=pointer]
              - iframe [ref=e659]:
                - img [ref=f135e1]
            - generic [ref=e661]: Yorkville Central Park Promotion Video
            - paragraph [ref=e663]:
              - generic [ref=e664]: Slide number
              - text: 1/48
        - generic [ref=e665]:
          - generic [ref=e666]:
            - text: "Transcript:"
            - 'link "Download Yorkville Central Park: Grand Opening Event (.txt file) transcript" [ref=e667]':
              - /url: blob:https://mattamyhomes.com/05327638-f40d-45b1-9d2b-54dc8444fa8e
              - text: "Yorkville Central Park: Grand Opening Event (.txt file)"
          - generic [ref=e668]:
            - text: "Transcript:"
            - link "Download Yorkville in Calgary Alberta (.txt file) transcript" [ref=e669]:
              - /url: blob:https://mattamyhomes.com/9ccaf7d9-920f-4bf6-a1f1-aa160f4a31da
              - text: Yorkville in Calgary Alberta (.txt file)
          - generic [ref=e670]:
            - text: "Transcript:"
            - link "Download The Mattamy/Rotary Greenway (.txt file) transcript" [ref=e671]:
              - /url: blob:https://mattamyhomes.com/0fbed950-a644-47f3-8ceb-af1c95a5970a
              - text: The Mattamy/Rotary Greenway (.txt file)
      - generic [ref=e674]:
        - heading "Conveniently located to fit your needs" [level=2] [ref=e675]
        - button "Nearby Services dropdown list" [ref=e680] [cursor=pointer]:
          - generic [ref=e682]: What's Nearby
          - img [ref=e684]
        - generic [ref=e688]:
          - generic [ref=e694]:
            - button "+" [ref=e695] [cursor=pointer]
            - button "-" [ref=e696] [cursor=pointer]
          - generic [ref=e697]:
            - button "Move map up" [ref=e699] [cursor=pointer]:
              - img [ref=e700]
            - button "Move map left" [ref=e703] [cursor=pointer]:
              - img [ref=e704]
            - button "Reset map" [ref=e706] [cursor=pointer]:
              - img [ref=e707]
            - button "Move map right" [ref=e710] [cursor=pointer]:
              - img [ref=e711]
            - button "Move map down" [ref=e714] [cursor=pointer]:
              - img [ref=e715]
      - generic [ref=e719]:
        - heading "Explore the community" [level=2] [ref=e720]
        - generic [ref=e721]: Take a closer look at the community sitemap and get familiar with our available offerings.
        - button "VIEW SITEMAP" [ref=e722] [cursor=pointer]:
          - generic [ref=e723]: VIEW SITEMAP
      - generic [ref=e727]:
        - img "View of Calgary by the water with high-rise buildings and a bridge" [ref=e733]
        - generic [ref=e738]:
          - heading "Mattamy Homes in Calgary" [level=2] [ref=e739]
          - generic [ref=e740]: Experience vibrancy, rich culture and inspiring landscapes at the foothills of Canada's Rocky Mountains.
          - link "Learn More About Living in Calgary" [ref=e742] [cursor=pointer]:
            - /url: /alberta/calgary
            - generic [ref=e743]: Learn More About Living in Calgary
      - generic [ref=e746]:
        - button [ref=e747] [cursor=pointer]:
          - img [ref=e748]
        - generic [ref=e752]:
          - generic [ref=e753]:
            - heading "Sign Up For Community Updates" [level=3] [ref=e754]
            - generic [ref=e756]: Required fields are marked with *
            - separator [ref=e757]
          - generic [ref=e758]:
            - textbox [ref=e759]
            - textbox "company" [ref=e760]:
              - /placeholder: ""
            - generic [ref=e761]:
              - generic [ref=e762]: First name *
              - textbox "First name" [ref=e764]:
                - /placeholder: ""
            - generic [ref=e765]:
              - generic [ref=e766]: Last name *
              - textbox "Last name" [ref=e768]:
                - /placeholder: ""
            - generic [ref=e769]:
              - generic [ref=e770]: Email *
              - textbox "Email" [ref=e772]:
                - /placeholder: ""
            - generic [ref=e773]:
              - generic [ref=e774]: Country of Residence *
              - generic [ref=e775]:
                - combobox "Country of Residence" [ref=e776] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Canada"
                  - option "United States"
                  - option "Other"
                - generic:
                  - img
            - generic [ref=e777]:
              - generic [ref=e778]: Zip/Postal Code *
              - textbox "Zip/Postal Code" [ref=e780]:
                - /placeholder: ""
            - generic [ref=e781]:
              - generic [ref=e782]: Phone number
              - textbox "Phone number" [ref=e784]:
                - /placeholder: ""
            - generic [ref=e785]:
              - generic [ref=e786]:
                - text: When do you want to move into your home?
                - generic [ref=e787]: "*"
              - generic [ref=e788]:
                - combobox "When do you want to move into your home?" [ref=e789] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "0-3 Months"
                  - option "3-6 Months"
                  - option "6-12 Months"
                  - option "12+ Months"
                - generic:
                  - img
            - generic [ref=e790]:
              - generic [ref=e791]:
                - text: Are you a first time homebuyer?
                - generic [ref=e792]: "*"
              - generic [ref=e793]:
                - combobox "Are you a first time homebuyer?" [ref=e794] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "No"
                  - option "Yes"
                - generic:
                  - img
            - generic [ref=e795]:
              - generic [ref=e796]:
                - text: How many bedrooms do you need?
                - generic [ref=e797]: "*"
              - generic [ref=e798]:
                - combobox "How many bedrooms do you need?" [ref=e799] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "1"
                  - option "2"
                  - option "3"
                  - option "4"
                  - option "5+"
                - generic:
                  - img
            - generic [ref=e800]:
              - generic [ref=e801]:
                - text: What is your budget?
                - generic [ref=e802]: "*"
              - generic [ref=e803]:
                - combobox "What is your budget?" [ref=e804] [cursor=pointer]:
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
            - generic [ref=e806] [cursor=pointer]:
              - checkbox "I am a Real Estate Agent" [ref=e807]
              - generic [ref=e808]: I am a Real Estate Agent
            - generic [ref=e810] [cursor=pointer]:
              - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Policy ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Policy , SMS Privacy Policy , SMS Terms of Service , and/or Contact Us ." [ref=e811]'
              - generic [ref=e812]:
                - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                - link "SMS Privacy Policy" [ref=e813]:
                  - /url: /sms-privacy-policy
                - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                - link "Privacy Policy" [ref=e814]:
                  - /url: /privacy-policy
                - text: ","
                - link "SMS Privacy Policy" [ref=e815]:
                  - /url: /sms-privacy-policy
                - text: ","
                - link "SMS Terms of Service" [ref=e816]:
                  - /url: /sms-terms-of-service
                - text: ", and/or"
                - link "Contact Us" [ref=e817]:
                  - /url: /contact-us
                - text: .
            - button "SUBMIT" [ref=e819] [cursor=pointer]
      - button "View promotions" [ref=e821] [cursor=pointer]:
        - generic [ref=e822]: View promotions
        - img [ref=e823]
      - generic [ref=e827] [cursor=pointer]:
        - button "New home rebates available!" [ref=e828]:
          - generic [ref=e830]:
            - img "Click Here New home rebates available!" [ref=e833]
            - generic [ref=e836]: click here
        - generic [ref=e837]: "1"
        - img [ref=e839]
    - contentinfo "footer" [ref=e841]:
      - generic [ref=e843]:
        - generic [ref=e844]:
          - generic [ref=e845]:
            - heading "Explore" [level=2] [ref=e846]
            - list [ref=e848]:
              - listitem [ref=e849]:
                - link "Mattamy Homes USA" [ref=e850]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e851]:
                - link "Mattamy Homes Canada" [ref=e852]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e853]:
                - link "Design Studio" [ref=e854]:
                  - /url: /design-studio
              - listitem [ref=e855]:
                - link "Customer Care" [ref=e856]:
                  - /url: /customer-care
          - generic [ref=e858]:
            - heading "About Mattamy" [level=2] [ref=e859]
            - list [ref=e861]:
              - listitem [ref=e862]:
                - link "About Us" [ref=e863]:
                  - /url: /about/about-mattamy
              - listitem [ref=e864]:
                - link "Contact Us" [ref=e865]:
                  - /url: /contact
              - listitem [ref=e866]:
                - link "Careers" [ref=e867]:
                  - /url: /about/careers
              - listitem [ref=e868]:
                - link "Media and Investor Relations" [ref=e869]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e871]:
            - heading "Connect With Us" [level=2] [ref=e872]
            - generic [ref=e874]:
              - link "Facebook (opens in a new tab)" [ref=e875]:
                - /url: fb://profile/MattamyHomes
                - img [ref=e876]
              - link "Instagram (opens in a new tab)" [ref=e878]:
                - /url: instagram://user?username=mattamyhomes
                - img [ref=e879]
              - link "Youtube (opens in a new tab)" [ref=e881]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e882]
              - link "Pinterest (opens in a new tab)" [ref=e884]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e885]
              - link "Linkedin (opens in a new tab)" [ref=e887]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e888]
        - generic [ref=e891]:
          - paragraph [ref=e892]:
            - link "Accessibility" [ref=e893]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e894]: "|"
            - button "Cookie Settings" [ref=e895] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e896]: "|"
            - link "Legal Disclaimers" [ref=e897]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e898]: "|"
            - link "Privacy Notice" [ref=e899]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e900]: "|"
            - link "Terms and Conditions" [ref=e901]:
              - /url: /terms-and-conditions
          - paragraph [ref=e902]: ©2026 Mattamy Homes
```

# Test source

```ts
  785 |   private async openLeadFormFromGetInformationCtaIfPresent(): Promise<void> {
  786 |     const cta = await this.resolveGetInformationCta();
  787 | 
  788 |     if (!cta || !(await cta.isVisible({ timeout: 5000 }).catch(() => false))) {
  789 |       return;
  790 |     }
  791 | 
  792 |     const previousUrl = this.page.url();
  793 | 
  794 |     // No separate scroll: click() auto-scrolls, and an extra scroll throws if the page re-renders.
  795 |     await cta.click();
  796 |     await this.waitForPageReady();
  797 | 
  798 |     await this.settle(1000);
  799 |     expect(
  800 |       this.page.url(),
  801 |       `Community lead-form CTA should keep the flow on page, not redirect from ${previousUrl}`,
  802 |     ).not.toMatch(/\/contact\/?($|[?#])/i);
  803 |   }
  804 | 
  805 |   /** Returns a named in-page form once it is usable; throws if it is missing. */
  806 |   private async getAvailableForm(
  807 |     resolveForm: () => Promise<Locator>,
  808 |     formName: string,
  809 |   ): Promise<Locator> {
  810 |     await this.dismissPromoPopupIfPresent({ appearTimeout: 3000 });
  811 |     // A late promo leaves #root aria-hidden, which hides the forms from the lookups below.
  812 |     await this.ensurePageInAccessibilityTree();
  813 | 
  814 |     let form = await resolveForm();
  815 | 
  816 |     if (!(await form.count())) {
  817 |       // Some layouts only render the in-page form after the lead-form CTA runs.
  818 |       await this.openLeadFormFromGetInformationCtaIfPresent();
  819 |       form = await resolveForm();
  820 |     }
  821 | 
  822 |     if (!(await form.count())) {
  823 |       throw new Error(`${formName} not present on the community page`);
  824 |     }
  825 | 
  826 |     // Forms far down the page only hydrate once scrolled into view; before that, submit does nothing.
  827 |     await form.scrollIntoViewIfNeeded({ timeout: 10_000 });
  828 |     await this.settle(1000);
  829 | 
  830 |     await expect(getSubmitButton(form), `${formName} submit button should be visible`).toBeVisible({
  831 |       timeout: 10000,
  832 |     });
  833 | 
  834 |     return form;
  835 |   }
  836 | 
  837 |   /** Clicks the CTA that opens the side modal form; fails if it cannot, unless one is already open. */
  838 |   private async openSideModalFromGetInformationCta(formName: string): Promise<void> {
  839 |     if (await this.leadFormDialogOrSidebar.count()) {
  840 |       return;
  841 |     }
  842 | 
  843 |     // Dismiss the promo overlay rather than force-clicking, so an unreachable CTA still fails.
  844 |     await this.dismissPromoPopupIfPresent({ appearTimeout: 3000 });
  845 | 
  846 |     const previousUrl = this.page.url();
  847 |     const deadline = Date.now() + 45_000;
  848 |     const lastResortAfter = Date.now() + 35_000;
  849 |     const reloadAfter = Date.now() + 25_000;
  850 |     let lastClickError: unknown = null;
  851 |     let sawCandidate = false;
  852 |     let reloaded = false;
  853 | 
  854 |     // Re-resolve each attempt: a re-render can detach a CTA resolved a moment earlier.
  855 |     while (Date.now() < deadline) {
  856 |       const cta = await this.resolveGetInformationCta(Date.now() > lastResortAfter, deadline);
  857 | 
  858 |       if (!cta) {
  859 |         // Nothing reachable: clear the promo banners that cover the hero CTA on phones.
  860 |         await this.dismissPromoPopupIfPresent({ appearTimeout: 1000 });
  861 | 
  862 |         // No CTA ever visible means hydration died, leaving a dead page shell; only a reload fixes it.
  863 |         if (!sawCandidate && !reloaded && Date.now() > reloadAfter) {
  864 |           reloaded = true;
  865 | 
  866 |           await this.page
  867 |             .reload({ waitUntil: 'domcontentloaded', timeout: 90_000 })
  868 |             .catch(() => undefined);
  869 |           await this.waitForPageReady();
  870 |         }
  871 | 
  872 |         continue;
  873 |       }
  874 | 
  875 |       sawCandidate = true;
  876 | 
  877 |       // Center it first, clear of the promo banners that re-mount over the top of the page.
  878 |       await cta
  879 |         .evaluate((element) => element.scrollIntoView({ block: 'center' }))
  880 |         .catch(() => undefined);
  881 |       await this.settle(300);
  882 | 
  883 |       // No force, so a covered CTA fails here with a call log instead of a silent miss.
  884 |       const clicked = await cta
> 885 |         .click({ timeout: 10_000 })
      |          ^ TimeoutError: locator.click: Timeout 10000ms exceeded.
  886 |         .then(() => true)
  887 |         .catch((error: unknown) => {
  888 |           lastClickError = error;
  889 |           return false;
  890 |         });
  891 | 
  892 |       if (!clicked) {
  893 |         // Promo banners re-mount on a timer and may now cover the CTA; clear them before retrying.
  894 |         await this.dismissPromoPopupIfPresent({ appearTimeout: 1000 });
  895 |         continue;
  896 |       }
  897 | 
  898 |       await this.waitForPageReady();
  899 |       await this.settle(1000);
  900 | 
  901 |       expect(
  902 |         this.page.url(),
  903 |         `Community lead-form CTA should keep the flow on page, not redirect from ${previousUrl}`,
  904 |       ).not.toMatch(/\/contact\/?($|[?#])/i);
  905 | 
  906 |       return;
  907 |     }
  908 | 
  909 |     if (lastClickError) {
  910 |       throw lastClickError;
  911 |     }
  912 | 
  913 |     throw new Error(
  914 |       `No Get Information / Stay Updated CTA found on the community page to open ${formName}`,
  915 |     );
  916 |   }
  917 | 
  918 |   /** Returns the Get Information form once its CTA has opened it. */
  919 |   private async getAvailableGetInformationForm(
  920 |     formName = 'Get Information community form',
  921 |   ): Promise<Locator | null> {
  922 |     await this.openSideModalFromGetInformationCta(formName);
  923 |     await this.ensurePageInAccessibilityTree();
  924 | 
  925 |     const modalFormCount = await expect
  926 |       .poll(() => this.leadFormDialogOrSidebar.count(), {
  927 |         message: `${formName} sidebar/modal should be open after clicking the Get Information CTA`,
  928 |         timeout: 15000,
  929 |       })
  930 |       .toBeGreaterThan(0)
  931 |       .then(() => this.leadFormDialogOrSidebar.count())
  932 |       .catch(() => 0);
  933 | 
  934 |     if (!modalFormCount) {
  935 |       throw new Error(`${formName} sidebar/modal form did not open`);
  936 |     }
  937 | 
  938 |     const modalForm = this.leadFormDialogOrSidebar.first();
  939 |     const submitButton = getSubmitButton(modalForm);
  940 | 
  941 |     await this.waitForPageReady();
  942 | 
  943 |     await expect(
  944 |       submitButton,
  945 |       `${formName} submit button should be visible inside sidebar/modal`,
  946 |     ).toBeVisible({ timeout: 10000 });
  947 | 
  948 |     return modalForm;
  949 |   }
  950 | 
  951 |   /** Picks the country of residence, when the form asks for one. */
  952 |   private async selectCountryOfResidenceIfPresent(form: Locator): Promise<void> {
  953 |     const countryOfResidence = form
  954 |       .getByRole('combobox', {
  955 |         name: /country of residence/i,
  956 |       })
  957 |       .first();
  958 | 
  959 |     if (!(await countryOfResidence.count())) {
  960 |       return;
  961 |     }
  962 | 
  963 |     const preferredCountry = this.location.country === 'USA' ? 'United States' : 'Canada';
  964 | 
  965 |     const selectedPreferred = await countryOfResidence
  966 |       .selectOption({ label: preferredCountry })
  967 |       .then(() => true)
  968 |       .catch(() => false);
  969 | 
  970 |     if (!selectedPreferred) {
  971 |       await countryOfResidence.selectOption({ index: 1 }).catch(() => undefined);
  972 |     }
  973 |   }
  974 | 
  975 |   /** Checks the consent checkbox when it is present. */
  976 |   private async checkConsentIfPresent(form: Locator): Promise<void> {
  977 |     await checkConsentIfPresent(form);
  978 |   }
  979 | 
  980 |   /** Fills the community lead form with the given data. */
  981 |   private async fillCommunityLeadForm(form: Locator, leadData: LeadFieldData): Promise<void> {
  982 |     await fillIfPresent(form.getByRole('textbox', { name: /first name/i }), leadData.firstName);
  983 |     await fillIfPresent(form.getByRole('textbox', { name: /last name/i }), leadData.lastName);
  984 |     await fillIfPresent(form.getByRole('textbox', { name: /^email/i }), leadData.email);
  985 |     await fillIfPresent(form.getByRole('textbox', { name: /phone/i }), leadData.phone);
```