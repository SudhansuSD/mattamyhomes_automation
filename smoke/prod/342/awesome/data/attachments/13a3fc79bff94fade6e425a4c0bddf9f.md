# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: communityPage.spec.ts >> Community Detail - Yorkville >> UI Validation >> @smoke @regression | CAN | Validate Quick Move-In Homes and Floorplans tabs match available inventory
- Location: tests/communityPage.spec.ts:48:9

# Error details

```
Error: Floorplans tab should be selected

Timeout 15000ms exceeded while waiting on the predicate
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
      - link "Learn More" [ref=e12] [cursor=pointer]:
        - /url: http://mattamyhomes.com/promos/government-rebates
  - generic [ref=e14]:
    - banner [ref=e15]:
      - generic [ref=e16]:
        - link "Yorkville Mattamy logo in Calgary Alberta by Mattamy Homes. Go to HomePage" [ref=e17] [cursor=pointer]:
          - /url: /
          - figure [ref=e18]:
            - img "Yorkville Mattamy logo in Calgary Alberta by Mattamy Homes" [ref=e19]
        - navigation [ref=e20]:
          - generic [ref=e21]:
            - button "Find Your Dream Home" [ref=e23] [cursor=pointer]:
              - paragraph [ref=e24]:
                - text: Find Your Dream Home
                - img [ref=e25]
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
          - link "Sustainability" [ref=e28] [cursor=pointer]:
            - /url: /about/sustainability
            - paragraph [ref=e29]: Sustainability
          - button "Resources" [ref=e32] [cursor=pointer]:
            - paragraph [ref=e33]:
              - text: Resources
              - img [ref=e34]
          - link "Customer Care" [ref=e37] [cursor=pointer]:
            - /url: /customer-care
            - paragraph [ref=e38]: Customer Care
          - button "About" [ref=e41] [cursor=pointer]:
            - paragraph [ref=e42]:
              - text: About
              - img [ref=e43]
          - link "Contact Us" [ref=e46] [cursor=pointer]:
            - /url: /contact
            - paragraph [ref=e47]: Contact Us
        - generic [ref=e48]:
          - button "Go to Favorites Page" [ref=e49] [cursor=pointer]:
            - img "Favorite Icon" [ref=e50]
          - button "Select your country. CANADA country is selected" [ref=e55] [cursor=pointer]:
            - generic [ref=e57]: CANADA
            - img [ref=e59]
    - link "Navigate to Top." [ref=e61] [cursor=pointer]:
      - img [ref=e62]
    - main [ref=e64]:
      - generic [ref=e66]:
        - generic [ref=e67]:
          - generic [ref=e68]: Yorkville
          - generic [ref=e69]:
            - link "Go to 19515 Sheriff King Street SW, Calgary AB T2X 0T9. Opens in GoogleMaps" [ref=e70] [cursor=pointer]:
              - /url: https://www.google.com/maps/place/Mattamy+Homes+-+Yorkville/@50.8764291,-114.073834,17z/data=!3m1!4b1!4m6!3m5!1s0x537175ed93d2f151:0x403a433574372d94!8m2!3d50.8764257!4d-114.0712591!16s%2Fg%2F11gf31szvt?entry=ttu&g_ep=EgoyMDI1MDIyNC4wIKXMDSoASAFQAw%3D%3D
              - img "Map Location Icon" [ref=e71]
              - generic [ref=e73]:
                - text: 19515 Sheriff King Street SW, Calgary AB T2X 0T9
                - img "OpenNewTab Icon" [ref=e74]
            - link "Call to 403-471-1538" [ref=e77] [cursor=pointer]:
              - /url: tel:4034711538
              - img "Call Icon" [ref=e78]
              - generic [ref=e80]: 403-471-1538
            - link "Email to sls_yorkville@mattamycorp.com" [ref=e81] [cursor=pointer]:
              - /url: mailto:sls_yorkville@mattamycorp.com
              - img "Mail Icon" [ref=e82]
              - generic [ref=e85]: sls_yorkville@mattamycorp.com
        - link "STAY UPDATED" [ref=e87] [cursor=pointer]:
          - generic [ref=e88]: STAY UPDATED
      - generic [ref=e91]:
        - paragraph [ref=e92]: Now Selling
        - generic [ref=e93]:
          - heading "Yorkville" [level=1] [ref=e94]
          - button "Add to favorites" [ref=e96] [cursor=pointer]:
            - img [ref=e97]
        - generic [ref=e99]: Discover Yorkville, where timeless architecture, sustainable design, and a vibrant Central Park bring every season to life.
        - button "Stay updated about this community" [ref=e100] [cursor=pointer]:
          - generic [ref=e101]: STAY UPDATED
      - region "Sales center contact and quick links" [ref=e104]:
        - generic [ref=e105]:
          - heading "Mattamy Store" [level=2] [ref=e106]
          - generic [ref=e107]:
            - generic [ref=e108]: 19515 Sheriff King Street SW, Calgary, AB T2X 0T9
            - generic [ref=e109]: 403-471-1538
          - generic [ref=e110]:
            - link "Call 403-471-1538" [ref=e111] [cursor=pointer]:
              - /url: tel:4034711538
              - img "Call Icon" [ref=e112]
            - link "Email sls_yorkville@mattamycorp.com" [ref=e114] [cursor=pointer]:
              - /url: mailto:sls_yorkville@mattamycorp.com
              - img "Mail Icon" [ref=e115]
            - button "Hours" [ref=e118] [cursor=pointer]
            - link "Get directions to sales center, opens in new tab" [ref=e119] [cursor=pointer]:
              - /url: https://www.google.com/maps/place/Mattamy+Homes+-+Yorkville/@50.8764291,-114.073834,17z/data=!3m1!4b1!4m6!3m5!1s0x537175ed93d2f151:0x403a433574372d94!8m2!3d50.8764257!4d-114.0712591!16s%2Fg%2F11gf31szvt?entry=ttu&g_ep=EgoyMDI1MDIyNC4wIKXMDSoASAFQAw%3D%3D
              - img "Map Location Icon" [ref=e120]
              - generic [ref=e122]: Directions
        - generic [ref=e123]:
          - generic [ref=e124]:
            - heading "Discover our homes" [level=2] [ref=e125]
            - paragraph [ref=e126]: Explore floorplans and quick move-in homes ready for you.
          - generic [ref=e127]:
            - link "View 26 Floorplans" [ref=e128] [cursor=pointer]:
              - /url: /search?productType=plan&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
            - link "View 1 Quick Move-Ins" [ref=e129] [cursor=pointer]:
              - /url: /search?productType=qmi&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
      - generic [ref=e131]:
        - generic [ref=e133]:
          - img "Yorkville logo Circular icon containing a minimalist drawing of mountains and the sun above the text reading \"Yorkville\"" [ref=e135]
          - generic [ref=e136]:
            - heading "Welcome to Yorkville in Calgary." [level=2] [ref=e137]
            - generic [ref=e138]:
              - generic [ref=e139]:
                - paragraph [ref=e141]: Yorkville is a community designed around memorable moments, meaningful connections and year-round enjoyment. At its heart is Calgary's only all-season central park, creating a vibrant backdrop for play, recreation and everyday gathering. Surrounded by pathways, natural spaces and convenient amenities, Yorkville offers a lifestyle that...
                - button "Show more" [ref=e142] [cursor=pointer]: More+
              - paragraph
              - paragraph
        - generic [ref=e144]:
          - heading "Home Details" [level=2] [ref=e145]
          - generic [ref=e146]:
            - img [ref=e147]
            - generic [ref=e149]:
              - generic [ref=e150]: Home Types
              - generic [ref=e151]: Attached | Townhome | Detached
          - generic [ref=e152]:
            - generic [ref=e153]:
              - img [ref=e154]
              - generic [ref=e156]:
                - generic [ref=e157]: Bedrooms
                - generic [ref=e158]: 3 - 5
            - generic [ref=e159]:
              - img [ref=e160]
              - generic [ref=e162]:
                - generic [ref=e163]: Full Bathrooms
                - generic [ref=e164]: 2 - 3
            - generic [ref=e165]:
              - img [ref=e166]
              - generic [ref=e179]:
                - generic [ref=e180]: Half Bathrooms
                - generic [ref=e181]: "1"
            - generic [ref=e182]:
              - img [ref=e183]
              - generic [ref=e185]:
                - generic [ref=e186]: Sq. Ft.
                - generic [ref=e187]: 1342 - 2875
            - generic [ref=e188]:
              - img [ref=e189]
              - generic [ref=e199]:
                - generic [ref=e200]: Stories
                - generic [ref=e201]: "2"
            - generic [ref=e202]:
              - img [ref=e203]
              - generic [ref=e210]:
                - generic [ref=e211]: Garages
                - generic [ref=e212]: "2"
      - generic [ref=e218]:
        - generic [ref=e219]:
          - heading "Sign Up For Community Updates" [level=3] [ref=e220]
          - generic [ref=e222]: Required fields are marked with *
          - separator [ref=e223]
        - group [ref=e224]:
          - generic [ref=e225]:
            - textbox [ref=e226]
            - textbox "company" [ref=e227]:
              - /placeholder: ""
            - generic [ref=e228]:
              - generic [ref=e229]: First name *
              - textbox "First name" [ref=e231]:
                - /placeholder: ""
            - generic [ref=e232]:
              - generic [ref=e233]: Last name *
              - textbox "Last name" [ref=e235]:
                - /placeholder: ""
            - generic [ref=e236]:
              - generic [ref=e237]: Email *
              - textbox "Email" [ref=e239]:
                - /placeholder: ""
            - generic [ref=e240]:
              - generic [ref=e241]: Country of Residence *
              - generic [ref=e242]:
                - combobox "Country of Residence" [ref=e243] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Canada"
                  - option "United States"
                  - option "Other"
                - generic:
                  - img
            - generic [ref=e244]:
              - generic [ref=e245]: Zip/Postal Code *
              - textbox "Zip/Postal Code" [ref=e247]:
                - /placeholder: ""
            - generic [ref=e248]:
              - generic [ref=e249]: Phone number
              - textbox "Phone number" [ref=e251]:
                - /placeholder: ""
            - generic [ref=e252]:
              - generic [ref=e253]: When do you want to move into your home? *
              - generic [ref=e254]:
                - combobox "When do you want to move into your home?" [ref=e255] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "0-3 Months"
                  - option "3-6 Months"
                  - option "6-12 Months"
                  - option "12+ Months"
                - generic:
                  - img
            - generic [ref=e256]:
              - generic [ref=e257]: Are you a first time homebuyer? *
              - generic [ref=e258]:
                - combobox "Are you a first time homebuyer?" [ref=e259] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "No"
                  - option "Yes"
                - generic:
                  - img
            - generic [ref=e260]:
              - generic [ref=e261]: How many bedrooms do you need? *
              - generic [ref=e262]:
                - combobox "How many bedrooms do you need?" [ref=e263] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "1"
                  - option "2"
                  - option "3"
                  - option "4"
                  - option "5+"
                - generic:
                  - img
            - generic [ref=e264]:
              - generic [ref=e265]: What is your budget? *
              - generic [ref=e266]:
                - combobox "What is your budget?" [ref=e267] [cursor=pointer]:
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
            - generic [ref=e269] [cursor=pointer]:
              - checkbox "I am a Real Estate Agent" [ref=e270]
              - generic [ref=e271]: I am a Real Estate Agent
            - generic [ref=e273] [cursor=pointer]:
              - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Policy ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Policy , SMS Privacy Policy , SMS Terms of Service , and/or Contact Us ." [ref=e274]'
              - generic [ref=e275]:
                - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                - link "SMS Privacy Policy" [ref=e276]:
                  - /url: /sms-privacy-policy
                - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                - link "Privacy Policy" [ref=e277]:
                  - /url: /privacy-policy
                - text: ","
                - link "SMS Privacy Policy" [ref=e278]:
                  - /url: /sms-privacy-policy
                - text: ","
                - link "SMS Terms of Service" [ref=e279]:
                  - /url: /sms-terms-of-service
                - text: ", and/or"
                - link "Contact Us" [ref=e280]:
                  - /url: /contact-us
                - text: .
            - button "SUBMIT" [ref=e282] [cursor=pointer]
      - generic [ref=e284]:
        - radiogroup "Home type" [ref=e286]:
          - radio "Show Quick Move-In Homes, 1 available" [ref=e287] [cursor=pointer]:
            - generic:
              - generic: "1"
            - generic: Quick Move-In Homes
          - radio "Show Floorplans, 26 available" [checked] [active] [ref=e288] [cursor=pointer]:
            - generic:
              - generic: "26"
            - generic: Floorplans
        - generic [ref=e289]:
          - generic [ref=e291]:
            - heading "Explore available floorplans" [level=2] [ref=e292]
            - generic [ref=e293]: Take a look at the variety of plans this community offers.
            - link "View all" [ref=e295] [cursor=pointer]:
              - /url: /search?productType=plan&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
              - generic [ref=e296]: View all
          - generic [ref=e297]:
            - paragraph [ref=e298]: Showing 6 of 26 floorplans
            - generic [ref=e299]:
              - generic [ref=e302] [cursor=pointer]:
                - generic [ref=e304]:
                  - paragraph [ref=e305]:
                    - paragraph [ref=e307]: Staged Home to Tour
                  - paragraph [ref=e309]: Starting From $469,990
                  - img "2 story Craftsman style townhomes with light yellow and light grey exterior, dark roof, many windows, white trim, front porches, blue outline of 3rd home from right" [ref=e310]
                  - button "Mark as favorite" [ref=e311]:
                    - img "Favorite Icon" [ref=e312]
                - link "Yorkville Attached Brooke 1,342 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e314]:
                  - /url: /alberta/calgary/calgary/yorkville/brooke
                  - generic [ref=e315]: Attached
                  - generic [ref=e316]: Brooke
                  - generic [ref=e317]:
                    - paragraph [ref=e320]: 1,342 Sq. Ft.
                    - generic [ref=e321]:
                      - paragraph [ref=e322]: 3 Beds
                      - generic [ref=e323]: "|"
                      - paragraph [ref=e324]: 2 Baths
                    - generic [ref=e325]:
                      - paragraph [ref=e326]: 1 Half Bath
                      - generic [ref=e327]: "|"
                      - paragraph [ref=e329]: 2 Car Garage
              - generic [ref=e332] [cursor=pointer]:
                - generic [ref=e334]:
                  - paragraph [ref=e336]: Starting From $474,990
                  - img "Fisher townhome model with prairie elevation. 1 large windows sits above porch with 4 medium sized window to the left side." [ref=e337]
                  - button "Mark as favorite" [ref=e338]:
                    - img "Favorite Icon" [ref=e339]
                - link "Yorkville Attached Fisher 1,380 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e341]:
                  - /url: /alberta/calgary/calgary/yorkville/fisher
                  - generic [ref=e342]: Attached
                  - generic [ref=e343]: Fisher
                  - generic [ref=e344]:
                    - paragraph [ref=e347]: 1,380 Sq. Ft.
                    - generic [ref=e348]:
                      - paragraph [ref=e349]: 3 Beds
                      - generic [ref=e350]: "|"
                      - paragraph [ref=e351]: 2 Baths
                    - generic [ref=e352]:
                      - paragraph [ref=e353]: 1 Half Bath
                      - generic [ref=e354]: "|"
                      - paragraph [ref=e356]: 2 Car Garage
              - generic [ref=e359] [cursor=pointer]:
                - generic [ref=e361]:
                  - paragraph [ref=e363]: Starting From $498,990
                  - img "Alberta Richmond RLT Render - End Unit" [ref=e364]
                  - button "Mark as favorite" [ref=e365]:
                    - img "Favorite Icon" [ref=e366]
                - link "Yorkville Townhome Richmond 1,429 Sq. Ft. 4 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e368]:
                  - /url: /alberta/calgary/calgary/yorkville/richmond
                  - generic [ref=e369]: Townhome
                  - generic [ref=e370]: Richmond
                  - generic [ref=e371]:
                    - paragraph [ref=e374]: 1,429 Sq. Ft.
                    - generic [ref=e375]:
                      - paragraph [ref=e376]: 4 Beds
                      - generic [ref=e377]: "|"
                      - paragraph [ref=e378]: 2 Baths
                    - generic [ref=e379]:
                      - paragraph [ref=e380]: 1 Half Bath
                      - generic [ref=e381]: "|"
                      - paragraph [ref=e383]: 2 Car Garage
              - generic [ref=e386] [cursor=pointer]:
                - generic [ref=e388]:
                  - paragraph [ref=e390]: Starting From $499,990
                  - img "Hampton End Exterior Render" [ref=e391]
                  - button "Mark as favorite" [ref=e392]:
                    - img "Favorite Icon" [ref=e393]
                - link "Yorkville Attached Hampton End 1,373-1,374 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e395]:
                  - /url: /alberta/calgary/calgary/yorkville/hampton-end
                  - generic [ref=e396]: Attached
                  - generic [ref=e397]: Hampton End
                  - generic [ref=e398]:
                    - paragraph [ref=e401]: 1,373-1,374 Sq. Ft.
                    - generic [ref=e402]:
                      - paragraph [ref=e403]: 3 Beds
                      - generic [ref=e404]: "|"
                      - paragraph [ref=e405]: 2 Baths
                    - generic [ref=e406]:
                      - paragraph [ref=e407]: 1 Half Bath
                      - generic [ref=e408]: "|"
                      - paragraph [ref=e410]: 2 Car Garage
              - generic [ref=e413] [cursor=pointer]:
                - generic [ref=e415]:
                  - paragraph [ref=e417]: Starting From $503,990
                  - img "Alberta Willow RLT Render - End Unit" [ref=e418]
                  - button "Mark as favorite" [ref=e419]:
                    - img "Favorite Icon" [ref=e420]
                - link "Yorkville Townhome Willow 1,451 Sq. Ft. 4 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e422]:
                  - /url: /alberta/calgary/calgary/yorkville/willow
                  - generic [ref=e423]: Townhome
                  - generic [ref=e424]: Willow
                  - generic [ref=e425]:
                    - paragraph [ref=e428]: 1,451 Sq. Ft.
                    - generic [ref=e429]:
                      - paragraph [ref=e430]: 4 Beds
                      - generic [ref=e431]: "|"
                      - paragraph [ref=e432]: 2 Baths
                    - generic [ref=e433]:
                      - paragraph [ref=e434]: 1 Half Bath
                      - generic [ref=e435]: "|"
                      - paragraph [ref=e437]: 2 Car Garage
              - generic [ref=e440] [cursor=pointer]:
                - generic [ref=e442]:
                  - paragraph [ref=e443]:
                    - paragraph [ref=e445]: Staged Home to Tour
                  - paragraph [ref=e447]: Starting From $503,990
                  - img "2 story Brownstone style attached homes with grey exterior, dark grey roof, white trim, many windows, front steps and porches, red front doors, blue outline of 2nd right home" [ref=e448]
                  - button "Mark as favorite" [ref=e449]:
                    - img "Favorite Icon" [ref=e450]
                - link "Yorkville Attached Brinkley I 1,424 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e452]:
                  - /url: /alberta/calgary/calgary/yorkville/brinkley-i
                  - generic [ref=e453]: Attached
                  - generic [ref=e454]: Brinkley I
                  - generic [ref=e455]:
                    - paragraph [ref=e458]: 1,424 Sq. Ft.
                    - generic [ref=e459]:
                      - paragraph [ref=e460]: 3 Beds
                      - generic [ref=e461]: "|"
                      - paragraph [ref=e462]: 2 Baths
                    - generic [ref=e463]:
                      - paragraph [ref=e464]: 1 Half Bath
                      - generic [ref=e465]: "|"
                      - paragraph [ref=e467]: 2 Car Garage
            - button "SHOW MORE" [ref=e469] [cursor=pointer]:
              - paragraph [ref=e471]: SHOW MORE
      - generic [ref=e474]:
        - article [ref=e475]:
          - heading "Golf" [level=3] [ref=e477]
          - paragraph [ref=e478]: Enjoy weekend downtime at Sirocco Golf Club.
        - article [ref=e479]:
          - heading "Transit" [level=3] [ref=e481]
          - paragraph [ref=e482]: Commutes are a breeze with multiple transit stops just outside the community.
        - article [ref=e483]:
          - heading "Nature" [level=3] [ref=e485]
          - paragraph [ref=e486]: Enjoy the outdoors at Fish Creek Provincial Park or along the Rotary/Mattamy Greenway.
        - article [ref=e487]:
          - heading "Parks" [level=3] [ref=e489]
          - paragraph [ref=e490]: Direct access to Central Park, Calgary’s only all-season, all-abilities park.
        - article [ref=e491]:
          - heading "Shopping" [level=3] [ref=e493]
          - paragraph [ref=e494]: Close to several shopping complexes with groceries and more across the street.
        - article [ref=e495]:
          - heading "Recreation" [level=3] [ref=e497]
          - paragraph [ref=e498]: Find family fun at recreation centres, Granary Road and Spruce Meadows.
      - generic [ref=e499]:
        - generic [ref=e503]:
          - img "Better Living headline, person sitting on chair in living room looking towards window with sunlight coming in" [ref=e508]
          - generic [ref=e511]:
            - heading "Solar Power Made Simple!" [level=2] [ref=e512]
            - paragraph [ref=e515]: Turn sunlight into savings with solar panels, now included on all newly built Calgary homes! Learn more about how generating your own solar power can help lower your energy bills and contribute to a healthier planet.
            - link "LEARN MORE" [ref=e517] [cursor=pointer]:
              - /url: https://mattamyhomes.com/alberta/calgary/promos/solar-initiative
              - generic [ref=e518]: LEARN MORE
        - generic [ref=e522]:
          - img "Aerial view of houses with solar panels on roof, trees in background" [ref=e527]
          - generic [ref=e530]:
            - heading "Where Value Grows" [level=2] [ref=e531]
            - paragraph [ref=e534]:
              - text: Find the home that perfectly suits your life in Yorkville. With the option of Hardie Board exteriors, your home is built to withstand all the elements. For those who need more room to grow, our
              - strong [ref=e535]: WideLot
              - text: ™ options offer larger, brighter rooms, better flow between spaces and inviting front porches to help you connect with neighbours. Plus, as part of our mission to make sustainable living easier and more accessible for all, solar panels are now included on all new homes in Calgary – this is where sunshine creates savings.
        - generic [ref=e539]:
          - img "Aerial image of Central Park with playground, pathways, grass and trees" [ref=e544]
          - generic [ref=e547]:
            - heading "Where Nature Is Nearby" [level=2] [ref=e548]
            - generic [ref=e549]: Nature is just steps away in Yorkville’s Central Park. This 4-acre green space is Calgary’s only all-season, all-abilities park. It offers something for everyone with a skate park, a playground, ping-pong tables, a puddle rink and more. When you want to venture further, Fish Creek Provincial Park is a short drive away and the Rotary/Mattamy Greenway connects you to the city on foot or bike. This is where nature is part of every day.
        - generic [ref=e553]:
          - img "Father and two children at grocery store with shopping cart" [ref=e558]
          - generic [ref=e561]:
            - heading "Where Errands Are Easy" [level=2] [ref=e562]
            - generic [ref=e563]: Just across the street from Yorkville, you’ll find groceries, a pharmacy, restaurants, fitness/yoga centres and local medical clinics. Multiple transit routes are within walking distance and a short drive will lead you to shopping centres, schools, libraries, recreation complexes and more. This is where everything you need is at your fingertips.
      - generic [ref=e565]:
        - heading "Thoughtfully designed with you in mind" [level=2] [ref=e566]
        - generic [ref=e567]: Explore the community or model homes by selecting from the options below.
        - generic [ref=e569]:
          - generic [ref=e570]:
            - radiogroup "Content type" [ref=e572] [cursor=pointer]:
              - radio "Videos" [ref=e573]:
                - img [ref=e575]
                - generic [ref=e578]: Videos
              - radio "360 Tours" [ref=e579]:
                - img [ref=e581]
                - generic [ref=e584]: 360 Tours
              - radio "Photos" [ref=e585]:
                - img [ref=e587]
                - generic [ref=e590]: Photos
            - radiogroup "Content type" [ref=e591]:
              - radio "Community Gallery" [checked] [ref=e592] [cursor=pointer]:
                - paragraph [ref=e593]: Community Gallery
              - generic [ref=e594]: "|"
              - radio "Fullerton" [ref=e595] [cursor=pointer]:
                - paragraph [ref=e596]: Fullerton
              - generic [ref=e597]: "|"
              - radio "Monarch" [ref=e598] [cursor=pointer]:
                - paragraph [ref=e599]: Monarch
              - generic [ref=e600]: "|"
              - radio "Smythe" [ref=e601] [cursor=pointer]:
                - paragraph [ref=e602]: Smythe
              - paragraph [ref=e603]: Slide has changed view to 0
          - generic [ref=e604]:
            - generic [ref=e606]:
              - button "Previous slide of Gallery" [ref=e608] [cursor=pointer]:
                - img [ref=e609]
              - generic [ref=e612]:
                - button [ref=e617] [cursor=pointer]
                - iframe [ref=e622]:
                  - generic [ref=f172e1]:
                    - heading "We couldn't verify the security of your connection." [level=1] [ref=f172e2]
                    - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f172e3]
                - iframe [ref=e627]:
                  - generic [ref=f173e1]:
                    - heading "We couldn't verify the security of your connection." [level=1] [ref=f173e2]
                    - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f173e3]
                - iframe [ref=e632]:
                  - generic [ref=f174e1]:
                    - heading "We couldn't verify the security of your connection." [level=1] [ref=f174e2]
                    - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f174e3]
                - button [ref=e637] [cursor=pointer]
                - button [ref=e642] [cursor=pointer]
                - button [ref=e647] [cursor=pointer]
                - button [ref=e652] [cursor=pointer]
                - button [ref=e657] [cursor=pointer]
                - button [ref=e662] [cursor=pointer]
                - button [ref=e667] [cursor=pointer]
                - button [ref=e672] [cursor=pointer]
                - button [ref=e677] [cursor=pointer]
                - button [ref=e682] [cursor=pointer]
                - button [ref=e687] [cursor=pointer]
                - button [ref=e692] [cursor=pointer]
                - button [ref=e697] [cursor=pointer]
                - button [ref=e702] [cursor=pointer]
                - iframe [ref=e707]:
                  - generic [active] [ref=f175e1]:
                    - main [ref=f175e2]:
                      - generic [ref=f175e3]:
                        - generic [ref=f175e4]:
                          - img "Icon for my.matterport.com" [ref=f175e5]
                          - heading "my.matterport.com" [level=1] [ref=f175e6]
                        - heading "Performing security verification" [level=2] [ref=f175e7]
                        - paragraph [ref=f175e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f175e13]:
                      - generic [ref=f175e15]:
                        - generic [ref=f175e17]:
                          - text: "Ray ID:"
                          - code [ref=f175e18]: a68f61fe1c86ff32
                        - generic [ref=f175e19]:
                          - generic [ref=f175e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f175e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f175e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e712]:
                  - generic [ref=f176e3] [cursor=pointer]:
                    - img [ref=f176e4]
                    - generic [ref=f176e5]:
                      - generic [ref=f176e6]: CLICK TO EXPLORE
                      - generic [ref=f176e7]:
                        - img [ref=f176e8]
                        - img [ref=f176e9]
                - iframe [ref=e717]:
                  - generic [active] [ref=f177e1]:
                    - main [ref=f177e2]:
                      - generic [ref=f177e3]:
                        - generic [ref=f177e4]:
                          - img "Icon for my.matterport.com" [ref=f177e5]
                          - heading "my.matterport.com" [level=1] [ref=f177e6]
                        - heading "Performing security verification" [level=2] [ref=f177e7]
                        - paragraph [ref=f177e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f177e13]:
                      - generic [ref=f177e15]:
                        - generic [ref=f177e17]:
                          - text: "Ray ID:"
                          - code [ref=f177e18]: a68f623d495eff32
                        - generic [ref=f177e19]:
                          - generic [ref=f177e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f177e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f177e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e722]:
                  - generic [active] [ref=f178e1]:
                    - main [ref=f178e2]:
                      - generic [ref=f178e3]:
                        - generic [ref=f178e4]:
                          - img "Icon for my.matterport.com" [ref=f178e5]
                          - heading "my.matterport.com" [level=1] [ref=f178e6]
                        - heading "Performing security verification" [level=2] [ref=f178e7]
                        - paragraph [ref=f178e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f178e13]:
                      - generic [ref=f178e15]:
                        - generic [ref=f178e17]:
                          - text: "Ray ID:"
                          - code [ref=f178e18]: a68f625e3a71ff32
                        - generic [ref=f178e19]:
                          - generic [ref=f178e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f178e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f178e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e727]:
                  - generic [ref=f179e3] [cursor=pointer]:
                    - img [ref=f179e4]
                    - generic [ref=f179e5]:
                      - generic [ref=f179e6]: CLICK TO EXPLORE
                      - generic [ref=f179e7]:
                        - img [ref=f179e8]
                        - img [ref=f179e9]
                - iframe [ref=e732]:
                  - generic [active] [ref=f180e1]:
                    - main [ref=f180e2]:
                      - generic [ref=f180e3]:
                        - generic [ref=f180e4]:
                          - img "Icon for my.matterport.com" [ref=f180e5]
                          - heading "my.matterport.com" [level=1] [ref=f180e6]
                        - heading "Performing security verification" [level=2] [ref=f180e7]
                        - paragraph [ref=f180e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f180e13]:
                      - generic [ref=f180e15]:
                        - generic [ref=f180e17]:
                          - text: "Ray ID:"
                          - code [ref=f180e18]: a68f62859c22ff32
                        - generic [ref=f180e19]:
                          - generic [ref=f180e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f180e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f180e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e737]:
                  - generic [active] [ref=f181e1]:
                    - main [ref=f181e2]:
                      - generic [ref=f181e3]:
                        - generic [ref=f181e4]:
                          - img "Icon for my.matterport.com" [ref=f181e5]
                          - heading "my.matterport.com" [level=1] [ref=f181e6]
                        - heading "Performing security verification" [level=2] [ref=f181e7]
                        - paragraph [ref=f181e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f181e13]:
                      - generic [ref=f181e15]:
                        - generic [ref=f181e17]:
                          - text: "Ray ID:"
                          - code [ref=f181e18]: a68f62867ce4ff32
                        - generic [ref=f181e19]:
                          - generic [ref=f181e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f181e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f181e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e742]:
                  - generic [active] [ref=f182e1]:
                    - main [ref=f182e2]:
                      - generic [ref=f182e3]:
                        - generic [ref=f182e4]:
                          - img "Icon for my.matterport.com" [ref=f182e5]
                          - heading "my.matterport.com" [level=1] [ref=f182e6]
                        - heading "Performing security verification" [level=2] [ref=f182e7]
                        - paragraph [ref=f182e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f182e13]:
                      - generic [ref=f182e15]:
                        - generic [ref=f182e17]:
                          - text: "Ray ID:"
                          - code [ref=f182e18]: a68f62875d5dff32
                        - generic [ref=f182e19]:
                          - generic [ref=f182e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f182e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f182e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e747]:
                  - generic [ref=f183e3] [cursor=pointer]:
                    - img [ref=f183e4]
                    - generic [ref=f183e5]:
                      - generic [ref=f183e6]: CLICK TO EXPLORE
                      - generic [ref=f183e7]:
                        - img [ref=f183e8]
                        - img [ref=f183e9]
                - iframe [ref=e752]:
                  - generic [active] [ref=f184e1]:
                    - main [ref=f184e2]:
                      - generic [ref=f184e3]:
                        - generic [ref=f184e4]:
                          - img "Icon for my.matterport.com" [ref=f184e5]
                          - heading "my.matterport.com" [level=1] [ref=f184e6]
                        - heading "Performing security verification" [level=2] [ref=f184e7]
                        - paragraph [ref=f184e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f184e13]:
                      - generic [ref=f184e15]:
                        - generic [ref=f184e17]:
                          - text: "Ray ID:"
                          - code [ref=f184e18]: a68f62885dd8ff32
                        - generic [ref=f184e19]:
                          - generic [ref=f184e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f184e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f184e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e757]:
                  - generic [ref=f185e3] [cursor=pointer]:
                    - img [ref=f185e4]
                    - generic [ref=f185e5]:
                      - generic [ref=f185e6]: CLICK TO EXPLORE
                      - generic [ref=f185e7]:
                        - img [ref=f185e8]
                        - img [ref=f185e9]
                - iframe [ref=e762]:
                  - generic [ref=f186e3] [cursor=pointer]:
                    - img [ref=f186e4]
                    - generic [ref=f186e5]:
                      - generic [ref=f186e6]: CLICK TO EXPLORE
                      - generic [ref=f186e7]:
                        - img [ref=f186e8]
                        - img [ref=f186e9]
                - iframe [ref=e767]:
                  - generic [ref=f187e14]:
                    - generic [ref=f187e32]: Finch
                    - generic [ref=f187e41]: LIVING ROOM
                    - generic [ref=f187e46]:
                      - generic [ref=f187e51]:
                        - img
                      - generic [ref=f187e56]:
                        - img
                      - generic [ref=f187e61]:
                        - img
                    - generic [ref=f187e80]:
                      - generic [ref=f187e83]: DISCLAIMER
                      - paragraph [ref=f187e84]
                      - generic [ref=f187e86]: All illustrations are artist’s concept. Specifications, terms, and conditions are subject to change without notice.
                - iframe [ref=e772]:
                  - generic [ref=f188e3] [cursor=pointer]:
                    - img [ref=f188e4]
                    - generic [ref=f188e5]:
                      - generic [ref=f188e6]: CLICK TO EXPLORE
                      - generic [ref=f188e7]:
                        - img [ref=f188e8]
                        - img [ref=f188e9]
                - iframe [ref=e777]:
                  - generic [ref=f189e3] [cursor=pointer]:
                    - img [ref=f189e4]
                    - generic [ref=f189e5]:
                      - generic [ref=f189e6]: CLICK TO EXPLORE
                      - generic [ref=f189e7]:
                        - img [ref=f189e8]
                        - img [ref=f189e9]
                - iframe [ref=e782]:
                  - generic [ref=f190e3] [cursor=pointer]:
                    - img [ref=f190e4]
                    - generic [ref=f190e5]:
                      - generic [ref=f190e6]: CLICK TO EXPLORE
                      - generic [ref=f190e7]:
                        - img [ref=f190e8]
                        - img [ref=f190e9]
                - iframe [ref=e787]:
                  - generic [ref=f191e3] [cursor=pointer]:
                    - img [ref=f191e4]
                    - generic [ref=f191e5]:
                      - generic [ref=f191e6]: CLICK TO EXPLORE
                      - generic [ref=f191e7]:
                        - img [ref=f191e8]
                        - img [ref=f191e9]
                - iframe [ref=e792]:
                  - generic [ref=f192e3] [cursor=pointer]:
                    - img [ref=f192e4]
                    - generic [ref=f192e5]:
                      - generic [ref=f192e6]: CLICK TO EXPLORE
                      - generic [ref=f192e7]:
                        - img [ref=f192e8]
                        - img [ref=f192e9]
                - button [ref=e797] [cursor=pointer]
                - button [ref=e802] [cursor=pointer]
                - button [ref=e807] [cursor=pointer]
                - button [ref=e812] [cursor=pointer]
                - button [ref=e817] [cursor=pointer]
                - button [ref=e822] [cursor=pointer]
                - button [ref=e827] [cursor=pointer]
                - button [ref=e832] [cursor=pointer]
                - button [ref=e837] [cursor=pointer]
                - button [ref=e842] [cursor=pointer]
                - button [ref=e847] [cursor=pointer]
                - button [ref=e852] [cursor=pointer]
                - button [ref=e857] [cursor=pointer]
                - iframe [ref=e862]:
                  - generic [ref=f193e1]:
                    - heading "We couldn't verify the security of your connection." [level=1] [ref=f193e2]
                    - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f193e3]
              - button "Next slide of Gallery" [ref=e864] [cursor=pointer]:
                - img [ref=e865]
            - generic [ref=e867]: Yorkville Central Park Promotion Video
            - paragraph [ref=e869]:
              - generic [ref=e870]: Slide number
              - text: 1/48
        - generic [ref=e871]:
          - generic [ref=e872]:
            - text: "Transcript:"
            - 'link "Download Yorkville Central Park: Grand Opening Event (.txt file) transcript" [ref=e873] [cursor=pointer]':
              - /url: blob:https://mattamyhomes.com/01c817b8-38a9-4339-9650-c7d669499208
              - text: "Yorkville Central Park: Grand Opening Event (.txt file)"
          - generic [ref=e874]:
            - text: "Transcript:"
            - link "Download Yorkville in Calgary Alberta (.txt file) transcript" [ref=e875] [cursor=pointer]:
              - /url: blob:https://mattamyhomes.com/772b171a-89e4-49a7-bb15-ed9348066c3d
              - text: Yorkville in Calgary Alberta (.txt file)
          - generic [ref=e876]:
            - text: "Transcript:"
            - link "Download The Mattamy/Rotary Greenway (.txt file) transcript" [ref=e877] [cursor=pointer]:
              - /url: blob:https://mattamyhomes.com/d8a33f7e-6ffe-4da1-b871-bbb00cb77761
              - text: The Mattamy/Rotary Greenway (.txt file)
      - generic [ref=e880]:
        - heading "Conveniently located to fit your needs" [level=2] [ref=e881]
        - button "Nearby Services dropdown list" [ref=e886] [cursor=pointer]:
          - generic [ref=e888]: What's Nearby
          - img [ref=e890]
      - generic [ref=e901]:
        - heading "Explore the community" [level=2] [ref=e902]
        - generic [ref=e903]: Take a closer look at the community sitemap and get familiar with our available offerings.
        - generic [ref=e904]:
          - button "Resize Iframe" [ref=e905] [cursor=pointer]:
            - img "Resize Icon" [ref=e906]
          - iframe [ref=e911]:
            - generic [ref=f266e3]:
              - generic [ref=f266e5]:
                - generic [ref=f266e11]:
                  - button "Hide UI" [ref=f266e12] [cursor=pointer]:
                    - img [ref=f266e14]
                  - button "Reset" [ref=f266e15] [cursor=pointer]:
                    - img [ref=f266e17]
                  - button "Print" [ref=f266e18] [cursor=pointer]:
                    - img [ref=f266e20]
                  - generic [ref=f266e21]:
                    - button "Increase Zoom" [ref=f266e22] [cursor=pointer]:
                      - img [ref=f266e24]
                    - button "Decrease Zoom" [ref=f266e25] [cursor=pointer]:
                      - img [ref=f266e27]
                  - generic "position controls" [ref=f266e29]:
                    - button "move map up" [ref=f266e30] [cursor=pointer]
                    - generic [ref=f266e32]:
                      - button "move map left" [ref=f266e33] [cursor=pointer]
                      - button "move map right" [ref=f266e36] [cursor=pointer]
                    - button "move map down" [ref=f266e38] [cursor=pointer]
                - generic [ref=f266e40]:
                  - generic [ref=f266e41]:
                    - generic [ref=f266e42]:
                      - img [ref=f266e44]
                      - generic [ref=f266e45]:
                        - text: Yorkville
                        - text: SITE MAP
                    - generic [ref=f266e46]:
                      - generic [ref=f266e47]: "Neighborhood:"
                      - combobox "Select Neighborhood" [disabled] [ref=f266e48]:
                        - generic [ref=f266e49]:
                          - generic [ref=f266e51]: Yorkville
                          - img [ref=f266e54]
                  - generic [ref=f266e55]:
                    - generic [ref=f266e57]:
                      - button "Homesite Search" [ref=f266e58] [cursor=pointer]
                      - button "Homesite Details"
                    - generic [ref=f266e60]:
                      - generic [ref=f266e63]:
                        - generic [ref=f266e64]:
                          - generic [ref=f266e65]:
                            - heading "Homesite Status" [level=2] [ref=f266e66]
                            - generic [ref=f266e67]: All
                          - button "Collapse Homesite Status" [ref=f266e68] [cursor=pointer]:
                            - img [ref=f266e70]
                        - generic [ref=f266e73]:
                          - generic [ref=f266e75]:
                            - img [ref=f266e77]
                            - generic [ref=f266e78]: Show All
                            - checkbox "Show All" [checked] [ref=f266e81] [cursor=pointer]
                          - generic [ref=f266e82]:
                            - generic [ref=f266e84]:
                              - generic [ref=f266e85]:
                                - generic [ref=f266e86]:
                                  - heading "Available" [level=2] [ref=f266e87]
                                  - generic [ref=f266e88]:
                                    - generic [ref=f266e89]: "56"
                                    - checkbox "Available" [checked] [ref=f266e92] [cursor=pointer]
                                - button "Collapse Available" [ref=f266e93] [cursor=pointer]:
                                  - img [ref=f266e95]
                              - generic [ref=f266e98]:
                                - generic [ref=f266e99]:
                                  - generic [ref=f266e101]: Pre-Sale
                                  - generic [ref=f266e102]: "15"
                                  - checkbox "Pre-Sale" [checked] [ref=f266e105] [cursor=pointer]
                                - generic [ref=f266e106]:
                                  - generic [ref=f266e108]: Quick Move-In
                                  - generic [ref=f266e109]: "11"
                                  - checkbox "Quick Move-In" [checked] [ref=f266e112] [cursor=pointer]
                                - generic [ref=f266e113]:
                                  - generic [ref=f266e115]: Spec Home
                                  - generic [ref=f266e116]: "30"
                                  - checkbox "Spec Home" [checked] [ref=f266e119] [cursor=pointer]
                            - generic [ref=f266e120]:
                              - generic [ref=f266e122]: Sold
                              - generic [ref=f266e123]: "212"
                              - checkbox "Sold" [checked] [ref=f266e126] [cursor=pointer]
                            - generic [ref=f266e127]:
                              - generic [ref=f266e129]: Conditionally Sold
                              - generic [ref=f266e130]: "13"
                              - checkbox "Conditionally Sold" [checked] [ref=f266e133] [cursor=pointer]
                            - generic [ref=f266e134]:
                              - generic [ref=f266e136]: Show Homes
                              - generic [ref=f266e137]: "3"
                              - checkbox "Show Homes" [checked] [ref=f266e140] [cursor=pointer]
                            - generic [ref=f266e141]:
                              - generic [ref=f266e143]: Future
                              - generic [ref=f266e144]: "181"
                              - checkbox "Future" [checked] [ref=f266e147] [cursor=pointer]
                      - generic [ref=f266e150]:
                        - generic [ref=f266e151]:
                          - generic [ref=f266e152]:
                            - checkbox [ref=f266e155] [cursor=pointer]
                            - heading "Tag Filter" [level=2] [ref=f266e156]
                          - button "Collapse Tag Filter" [ref=f266e157] [cursor=pointer]:
                            - img [ref=f266e159]
                        - combobox "Select a tag" [ref=f266e163]:
                          - generic [ref=f266e164] [cursor=pointer]:
                            - generic [ref=f266e165]: Select a tag
                            - img [ref=f266e168]
                      - generic [ref=f266e171]:
                        - generic [ref=f266e172]:
                          - generic [ref=f266e173]:
                            - checkbox "Enable Floorplan Filters" [ref=f266e176] [cursor=pointer]
                            - heading "Floorplan Filters" [level=2] [ref=f266e177]
                            - generic [ref=f266e178]: All
                          - button "Collapse Floorplan Filters" [ref=f266e179] [cursor=pointer]:
                            - img [ref=f266e181]
                        - generic [ref=f266e182]:
                          - generic [ref=f266e183]:
                            - img [ref=f266e185]
                            - generic [ref=f266e186]: "--"
                          - generic [ref=f266e187]:
                            - img [ref=f266e189]
                            - generic [ref=f266e190]: "--"
                          - generic [ref=f266e191]:
                            - img [ref=f266e193]
                            - generic [ref=f266e194]: "--"
                          - generic [ref=f266e195]:
                            - img [ref=f266e197]
                            - generic [ref=f266e198]: "--"
                          - generic [ref=f266e199]:
                            - img [ref=f266e201]
                            - generic [ref=f266e202]: "--"
                          - generic [ref=f266e203]:
                            - img [ref=f266e205]
                            - generic [ref=f266e206]: "--"
                          - generic [ref=f266e207]:
                            - img [ref=f266e209]
                            - generic [ref=f266e210]: "--"
                        - generic [ref=f266e213]:
                          - generic [ref=f266e214]:
                            - generic [ref=f266e215]: "Filter by:"
                            - button "Reset All" [ref=f266e217] [cursor=pointer]:
                              - img [ref=f266e219]
                              - generic [ref=f266e220]: Reset All
                          - generic [ref=f266e221]:
                            - generic [ref=f266e222]:
                              - generic [ref=f266e223]:
                                - img [ref=f266e225]
                                - text: Floorplan
                              - combobox "Select Floorplan Filter" [ref=f266e226]:
                                - generic [ref=f266e227] [cursor=pointer]:
                                  - generic [ref=f266e229]: View All
                                  - img [ref=f266e232]
                            - generic [ref=f266e233]:
                              - generic [ref=f266e234]:
                                - img [ref=f266e236]
                                - text: Price
                              - generic [ref=f266e237]: From
                              - combobox "Select Minimum Price Filter" [ref=f266e238]:
                                - generic [ref=f266e239] [cursor=pointer]:
                                  - generic [ref=f266e241]: "--"
                                  - img [ref=f266e244]
                            - generic [ref=f266e245]:
                              - generic [ref=f266e247]: To
                              - combobox "Select Maximum Price Filter" [ref=f266e248]:
                                - generic [ref=f266e249] [cursor=pointer]:
                                  - generic [ref=f266e251]: "--"
                                  - img [ref=f266e254]
                            - generic [ref=f266e255]:
                              - generic [ref=f266e256]:
                                - img [ref=f266e258]
                                - text: Floors
                              - generic [ref=f266e259]:
                                - button "Decrease Floors":
                                  - generic:
                                    - img
                                - generic [ref=f266e260]: "--"
                                - button "Increase Floors" [ref=f266e261] [cursor=pointer]:
                                  - img [ref=f266e263]
                            - generic [ref=f266e264]:
                              - generic [ref=f266e265]:
                                - img [ref=f266e267]
                                - text: Bedrooms
                              - generic [ref=f266e268]:
                                - button "Decrease Bedrooms":
                                  - generic:
                                    - img
                                - generic [ref=f266e269]: "--"
                                - button "Increase Bedrooms" [ref=f266e270] [cursor=pointer]:
                                  - img [ref=f266e272]
                            - generic [ref=f266e273]:
                              - generic [ref=f266e274]:
                                - img [ref=f266e276]
                                - text: Bathrooms
                              - generic [ref=f266e277]:
                                - button "Decrease Bathrooms":
                                  - generic:
                                    - img
                                - generic [ref=f266e278]: "--"
                                - button "Increase Bathrooms" [ref=f266e279] [cursor=pointer]:
                                  - img [ref=f266e281]
                            - generic [ref=f266e282]:
                              - generic [ref=f266e283]:
                                - img [ref=f266e285]
                                - text: Car Garage
                              - generic [ref=f266e286]:
                                - button "Decrease Garage Size":
                                  - generic:
                                    - img
                                - generic [ref=f266e287]: "--"
                                - button "Increase Garage Size" [ref=f266e288] [cursor=pointer]:
                                  - img [ref=f266e290]
                            - generic [ref=f266e291]:
                              - generic [ref=f266e292]:
                                - img [ref=f266e294]
                                - text: Square Feet
                              - generic [ref=f266e295]: From
                              - combobox "Select Minimum Square Foot Filter" [ref=f266e296]:
                                - generic [ref=f266e297] [cursor=pointer]:
                                  - generic [ref=f266e299]: "--"
                                  - img [ref=f266e302]
                            - generic [ref=f266e303]:
                              - generic [ref=f266e305]: To
                              - combobox "Select Maximum Square Foot Filter" [ref=f266e306]:
                                - generic [ref=f266e307] [cursor=pointer]:
                                  - generic [ref=f266e309]: "--"
                                  - img [ref=f266e312]
                  - button "Close Side Menu" [ref=f266e314] [cursor=pointer]:
                    - img [ref=f266e316]
              - generic:
                - generic:
                  - generic:
                    - img
      - generic [ref=e916]:
        - img "View of Calgary by the water with high-rise buildings and a bridge" [ref=e921]
        - generic [ref=e924]:
          - heading "Mattamy Homes in Calgary" [level=2] [ref=e925]
          - generic [ref=e926]: Experience vibrancy, rich culture and inspiring landscapes at the foothills of Canada's Rocky Mountains.
          - link "Learn More About Living in Calgary" [ref=e928] [cursor=pointer]:
            - /url: /alberta/calgary
            - generic [ref=e929]: Learn More About Living in Calgary
      - button "View promotions" [ref=e931] [cursor=pointer]:
        - generic [ref=e932]: View promotions
        - img [ref=e933]
      - generic [ref=e937] [cursor=pointer]:
        - button "New home rebates available!" [ref=e938]:
          - generic [ref=e940]:
            - img "Click Here New home rebates available!" [ref=e943]
            - generic [ref=e946]: click here
        - generic [ref=e947]: "1"
        - img [ref=e949]
    - contentinfo "footer" [ref=e951]:
      - generic [ref=e953]:
        - generic [ref=e954]:
          - generic [ref=e955]:
            - heading "Explore" [level=2] [ref=e956]
            - list [ref=e958]:
              - listitem [ref=e959]:
                - link "Mattamy Homes USA" [ref=e960] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e961]:
                - link "Mattamy Homes Canada" [ref=e962] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e963]:
                - link "Design Studio" [ref=e964] [cursor=pointer]:
                  - /url: /design-studio
              - listitem [ref=e965]:
                - link "Customer Care" [ref=e966] [cursor=pointer]:
                  - /url: /customer-care
          - generic [ref=e968]:
            - heading "About Mattamy" [level=2] [ref=e969]
            - list [ref=e971]:
              - listitem [ref=e972]:
                - link "About Us" [ref=e973] [cursor=pointer]:
                  - /url: /about/about-mattamy
              - listitem [ref=e974]:
                - link "Contact Us" [ref=e975] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e976]:
                - link "Careers" [ref=e977] [cursor=pointer]:
                  - /url: /about/careers
              - listitem [ref=e978]:
                - link "Media and Investor Relations" [ref=e979] [cursor=pointer]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e981]:
            - heading "Connect With Us" [level=2] [ref=e982]
            - generic [ref=e984]:
              - link "Facebook (opens in a new tab)" [ref=e985] [cursor=pointer]:
                - /url: https://www.facebook.com/MattamyHomes
                - img [ref=e986]
              - link "Instagram (opens in a new tab)" [ref=e988] [cursor=pointer]:
                - /url: https://www.instagram.com/mattamyhomes/
                - img [ref=e989]
              - link "Youtube (opens in a new tab)" [ref=e991] [cursor=pointer]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e992]
              - link "Pinterest (opens in a new tab)" [ref=e994] [cursor=pointer]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e995]
              - link "Linkedin (opens in a new tab)" [ref=e997] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e998]
        - generic [ref=e1001]:
          - paragraph [ref=e1002]:
            - link "Accessibility" [ref=e1003] [cursor=pointer]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e1004]: "|"
            - button "Cookie Settings" [ref=e1005] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e1006]: "|"
            - link "Legal Disclaimers" [ref=e1007] [cursor=pointer]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e1008]: "|"
            - link "Privacy Notice" [ref=e1009] [cursor=pointer]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e1010]: "|"
            - link "Terms and Conditions" [ref=e1011] [cursor=pointer]:
              - /url: /terms-and-conditions
          - paragraph [ref=e1012]: ©2026 Mattamy Homes
```

# Test source

```ts
  29  |   },
  30  |   floorplans: {
  31  |     label: 'Floorplans',
  32  |     tabName: /Floorplans/i,
  33  |     heading: /Explore available floorplans/i,
  34  |     liveRegion: /floorplans/i,
  35  |   },
  36  | };
  37  | 
  38  | const TIMEOUT = 15_000;
  39  | 
  40  | const NO_INVENTORY_MESSAGE =
  41  |   'Community has no quick move-in homes or floorplans - Available Homes section not rendered';
  42  | 
  43  | export class HomeTypeTabs {
  44  |   private readonly page: Page;
  45  |   private readonly deps: HomeTypeTabsDeps;
  46  | 
  47  |   /** Sets up the tab checks for one community page. */
  48  |   constructor(page: Page, deps: HomeTypeTabsDeps) {
  49  |     this.page = page;
  50  |     this.deps = deps;
  51  |   }
  52  | 
  53  |   /** The Available Homes section that holds the tabs and both listings. */
  54  |   private get section(): Locator {
  55  |     return this.page.locator('#availablehomes').first();
  56  |   }
  57  | 
  58  |   /** The Home type radio group. */
  59  |   private get tabGroup(): Locator {
  60  |     return this.section.getByRole('radiogroup', { name: /^Home type$/i });
  61  |   }
  62  | 
  63  |   /** The tab for one home type. */
  64  |   private tab(type: HomeType): Locator {
  65  |     return this.tabGroup.getByRole('radio', { name: HOME_TYPES[type].tabName });
  66  |   }
  67  | 
  68  |   /** One home type's listing heading, matched by tag so a hidden one can still be asserted hidden. */
  69  |   private heading(type: HomeType): Locator {
  70  |     return this.section.locator('h2, h3').filter({ hasText: HOME_TYPES[type].heading });
  71  |   }
  72  | 
  73  |   /** The "Showing X of N ..." live region of one home type's listing. */
  74  |   private liveRegion(type: HomeType): Locator {
  75  |     return this.section.locator('[aria-live]').filter({ hasText: HOME_TYPES[type].liveRegion });
  76  |   }
  77  | 
  78  |   /** True when the page renders Available Homes; checked after the footer, so absence is final. */
  79  |   async hasSection(): Promise<boolean> {
  80  |     await expect(
  81  |       getFooter(this.page).first(),
  82  |       'Community page should render through to its footer',
  83  |     ).toBeAttached({ timeout: TIMEOUT });
  84  | 
  85  |     return (await this.section.count()) > 0;
  86  |   }
  87  | 
  88  |   /** Brings the section on screen and waits for its listing to render. */
  89  |   private async waitForRendered(): Promise<void> {
  90  |     await this.section.scrollIntoViewIfNeeded();
  91  |     await this.deps.waitForPageReady();
  92  | 
  93  |     // Every listing has a "Showing X of N" live region; its arrival means the section hydrated.
  94  |     await expect(
  95  |       this.section.locator('[aria-live]').first(),
  96  |       'Available Homes section should render its listing',
  97  |     ).toBeAttached({ timeout: TIMEOUT });
  98  |   }
  99  | 
  100 |   /** Reads which listings the community renders once the section has hydrated. */
  101 |   async inventory(): Promise<Inventory> {
  102 |     if (!(await this.hasSection())) {
  103 |       return 'none';
  104 |     }
  105 | 
  106 |     await this.waitForRendered();
  107 | 
  108 |     return (await this.tabGroup.count()) > 0 ? 'tabbed' : 'floorplansOnly';
  109 |   }
  110 | 
  111 |   /** Switches to one home type's tab and checks it is the selected one. */
  112 |   async select(type: HomeType): Promise<void> {
  113 |     const tab = this.tab(type);
  114 | 
  115 |     await expect(tab, `${HOME_TYPES[type].label} tab should be visible`).toBeVisible({
  116 |       timeout: TIMEOUT,
  117 |     });
  118 | 
  119 |     // The tabs are server-rendered, so a click that lands before hydration is dropped;
  120 |     // clicking again until the tab reports itself checked rides that window out.
  121 |     await expect(async () => {
  122 |       if ((await tab.getAttribute('aria-checked')) !== 'true') {
  123 |         // On a phone the tabs otherwise end up under the pinned banners or sticky bars.
  124 |         await scrollToUncoveredSpot(tab);
  125 |         await tab.click();
  126 |       }
  127 | 
  128 |       await expect(tab).toHaveAttribute('aria-checked', 'true', { timeout: 2000 });
> 129 |     }, `${HOME_TYPES[type].label} tab should be selected`).toPass({ timeout: TIMEOUT });
      |                                                            ^ Error: Floorplans tab should be selected
  130 |     await expect(
  131 |       this.heading(type).first(),
  132 |       `${HOME_TYPES[type].label} listing should show once its tab is selected`,
  133 |     ).toBeVisible({ timeout: TIMEOUT });
  134 |   }
  135 | 
  136 |   /** Shows the floorplans listing, or returns false when the community has no inventory. */
  137 |   async showFloorplans(): Promise<boolean> {
  138 |     const inventory = await this.inventory();
  139 | 
  140 |     if (inventory === 'none') {
  141 |       await this.deps.report(NO_INVENTORY_MESSAGE);
  142 |       return false;
  143 |     }
  144 | 
  145 |     if (inventory === 'tabbed') {
  146 |       await this.select('floorplans');
  147 |     }
  148 | 
  149 |     return true;
  150 |   }
  151 | 
  152 |   /** Shows the quick move-in listing, or returns false when the community has no QMI inventory. */
  153 |   async showQuickMoveIns(): Promise<boolean> {
  154 |     const inventory = await this.inventory();
  155 | 
  156 |     if (inventory !== 'tabbed') {
  157 |       await this.deps.report(
  158 |         inventory === 'none'
  159 |           ? NO_INVENTORY_MESSAGE
  160 |           : 'Community has no quick move-in inventory - Home type tabs not rendered',
  161 |       );
  162 |       return false;
  163 |     }
  164 | 
  165 |     await this.select('qmi');
  166 | 
  167 |     return true;
  168 |   }
  169 | 
  170 |   /** Visible card hrefs of one home type inside the section. */
  171 |   async visibleCardHrefs(type: HomeType): Promise<string[]> {
  172 |     return this.cardHrefs(type, this.section.locator('a[href]').filter({ visible: true }));
  173 |   }
  174 | 
  175 |   /** Every card href of one home type inside the section, hidden ones included. */
  176 |   private async allCardHrefs(type: HomeType): Promise<string[]> {
  177 |     return this.cardHrefs(type, this.section.locator('a[href]'));
  178 |   }
  179 | 
  180 |   /** Card hrefs of one home type, told apart by path depth (plan = 1 segment, QMI = 2). */
  181 |   private async cardHrefs(type: HomeType, links: Locator): Promise<string[]> {
  182 |     const communityPath = getPathnameFromHref(this.page.url());
  183 |     const depth = type === 'qmi' ? '[^/]+/[^/]+' : '[^/]+';
  184 |     const pattern = new RegExp(`^${escapeRegex(communityPath)}/${depth}$`, 'i');
  185 |     const hrefs = await links.evaluateAll((elements) =>
  186 |       elements.map((element) => element.getAttribute('href') ?? ''),
  187 |     );
  188 | 
  189 |     return [
  190 |       ...new Set(hrefs.filter((href) => pattern.test(getPathnameFromHref(href, this.page.url())))),
  191 |     ];
  192 |   }
  193 | 
  194 |   /** Reads the inventory count a tab announces in its accessible name. */
  195 |   private async tabCount(type: HomeType): Promise<number> {
  196 |     const label = (await this.tab(type).getAttribute('aria-label')) ?? '';
  197 |     const count = label.match(/(\d+)\s+available/i)?.[1];
  198 | 
  199 |     expect(
  200 |       count,
  201 |       `${HOME_TYPES[type].label} tab should announce its count: "${label}"`,
  202 |     ).toBeTruthy();
  203 | 
  204 |     return Number(count);
  205 |   }
  206 | 
  207 |   /** Reads the total a listing's "Showing X of N" live region reports. */
  208 |   private async liveRegionTotal(type: HomeType): Promise<number> {
  209 |     const text = (await this.liveRegion(type).first().textContent()) ?? '';
  210 |     const total = text.match(/of\s+(\d+)/i)?.[1];
  211 | 
  212 |     expect(
  213 |       total,
  214 |       `${HOME_TYPES[type].label} listing should report its total: "${text}"`,
  215 |     ).toBeTruthy();
  216 | 
  217 |     return Number(total);
  218 |   }
  219 | 
  220 |   /** Checks the tabs and listings match the community's inventory. */
  221 |   async verifyTabsMatchInventory(): Promise<void> {
  222 |     const inventory = await this.inventory();
  223 | 
  224 |     if (inventory === 'tabbed') {
  225 |       await this.verifyTabbedListing();
  226 |     } else if (inventory === 'floorplansOnly') {
  227 |       await this.verifyFloorplansOnlyListing();
  228 |     } else {
  229 |       await this.verifyNoInventory();
```