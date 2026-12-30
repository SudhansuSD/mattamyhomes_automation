# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: communityPage.spec.ts >> Community Detail - Yorkville >> Lead Form >> Get Information Form Validation >> @smoke @regression | CAN | Validate community sideModalForm fields
- Location: tests/communityPage.spec.ts:133:11

# Error details

```
Test timeout of 300000ms exceeded.
```

```
Error: Required-field error audit should have no assertion failures

expect(received).toHaveLength(expected)

Expected length: 0
Received length: 1
Received array:  [{"cause": undefined, "message": "Test timeout of 300000ms exceeded.", "stack": "Test timeout of 300000ms exceeded."}]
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
  - generic [ref=e16]:
    - banner [ref=e17]:
      - generic [ref=e18]:
        - link "Yorkville Mattamy logo in Calgary Alberta by Mattamy Homes. Go to HomePage" [ref=e19] [cursor=pointer]:
          - /url: /
          - figure [ref=e20]:
            - img "Yorkville Mattamy logo in Calgary Alberta by Mattamy Homes" [ref=e21]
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
          - link "Sustainability" [ref=e30] [cursor=pointer]:
            - /url: /about/sustainability
            - paragraph [ref=e31]: Sustainability
          - button "Resources" [ref=e34] [cursor=pointer]:
            - paragraph [ref=e35]:
              - text: Resources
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
          - button "Select your country. CANADA country is selected" [ref=e57] [cursor=pointer]:
            - generic [ref=e59]: CANADA
            - img [ref=e61]
    - main [ref=e63]:
      - generic [ref=e65]:
        - generic [ref=e66]:
          - generic [ref=e67]: Yorkville
          - generic [ref=e68]:
            - link [ref=e69] [cursor=pointer]:
              - /url: https://www.google.com/maps/place/Mattamy+Homes+-+Yorkville/@50.8764291,-114.073834,17z/data=!3m1!4b1!4m6!3m5!1s0x537175ed93d2f151:0x403a433574372d94!8m2!3d50.8764257!4d-114.0712591!16s%2Fg%2F11gf31szvt?entry=ttu&g_ep=EgoyMDI1MDIyNC4wIKXMDSoASAFQAw%3D%3D
              - img [ref=e70]
              - generic [ref=e72]:
                - text: 19515 Sheriff King Street SW, Calgary AB T2X 0T9
                - img [ref=e73]
            - link [ref=e76] [cursor=pointer]:
              - /url: tel:4034711538
              - img [ref=e77]
              - generic [ref=e79]: 403-471-1538
            - link [ref=e80] [cursor=pointer]:
              - /url: mailto:sls_yorkville@mattamycorp.com
              - img [ref=e81]
              - generic [ref=e84]: sls_yorkville@mattamycorp.com
        - link [ref=e86] [cursor=pointer]:
          - generic [ref=e87]: STAY UPDATED
      - generic [ref=e90]:
        - paragraph [ref=e91]: Now Selling
        - generic [ref=e92]:
          - heading "Yorkville" [level=1] [ref=e93]
          - button "Add to favorites" [ref=e95] [cursor=pointer]:
            - img [ref=e96]
        - generic [ref=e98]: Discover Yorkville, where timeless architecture, sustainable design, and a vibrant Central Park bring every season to life.
        - button "STAY UPDATED" [ref=e99] [cursor=pointer]:
          - generic [ref=e100]: STAY UPDATED
      - region "Sales center contact and quick links" [ref=e103]:
        - generic [ref=e104]:
          - heading "Mattamy Store" [level=2] [ref=e105]
          - generic [ref=e106]:
            - generic [ref=e107]: 19515 Sheriff King Street SW, Calgary, AB T2X 0T9
            - generic [ref=e108]: 403-471-1538
          - generic [ref=e109]:
            - link "Call 403-471-1538" [ref=e110] [cursor=pointer]:
              - /url: tel:4034711538
              - img "Call Icon" [ref=e111]
            - link "Email sls_yorkville@mattamycorp.com" [ref=e113] [cursor=pointer]:
              - /url: mailto:sls_yorkville@mattamycorp.com
              - img "Mail Icon" [ref=e114]
            - button "Hours" [ref=e117] [cursor=pointer]
            - link "Directions to sales center, opens in new tab" [ref=e118] [cursor=pointer]:
              - /url: https://www.google.com/maps/place/Mattamy+Homes+-+Yorkville/@50.8764291,-114.073834,17z/data=!3m1!4b1!4m6!3m5!1s0x537175ed93d2f151:0x403a433574372d94!8m2!3d50.8764257!4d-114.0712591!16s%2Fg%2F11gf31szvt?entry=ttu&g_ep=EgoyMDI1MDIyNC4wIKXMDSoASAFQAw%3D%3D
              - img "Map Location Icon" [ref=e119]
              - generic [ref=e121]: Directions
        - generic [ref=e122]:
          - generic [ref=e123]:
            - heading "Discover our homes" [level=2] [ref=e124]
            - paragraph [ref=e125]: Explore floorplans and quick move-in homes ready for you.
          - link "View 26 Floorplans" [ref=e127] [cursor=pointer]:
            - /url: /search?productType=plan&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
      - generic [ref=e129]:
        - generic [ref=e131]:
          - img "Yorkville logo Circular icon containing a minimalist drawing of mountains and the sun above the text reading \"Yorkville\"" [ref=e133]
          - generic [ref=e134]:
            - heading "Welcome to Yorkville in Calgary." [level=2] [ref=e135]
            - generic [ref=e136]:
              - generic [ref=e137]:
                - paragraph [ref=e139]: Yorkville is a community designed around memorable moments, meaningful connections and year-round enjoyment. At its heart is Calgary's only all-season central park, creating a vibrant backdrop for play, recreation and everyday gathering. Surrounded by pathways, natural spaces and convenient amenities, Yorkville offers a lifestyle that...
                - button "Show more" [ref=e140] [cursor=pointer]: More+
              - paragraph
              - paragraph
        - generic [ref=e142]:
          - heading "Home Details" [level=2] [ref=e143]
          - generic [ref=e144]:
            - img [ref=e145]
            - generic [ref=e147]:
              - generic [ref=e148]: Home Types
              - generic [ref=e149]: Attached | Townhome | Detached
          - generic [ref=e150]:
            - generic [ref=e151]:
              - img [ref=e152]
              - generic [ref=e154]:
                - generic [ref=e155]: Bedrooms
                - generic [ref=e156]: 3 - 5
            - generic [ref=e157]:
              - img [ref=e158]
              - generic [ref=e160]:
                - generic [ref=e161]: Full Bathrooms
                - generic [ref=e162]: 2 - 3
            - generic [ref=e163]:
              - img [ref=e164]
              - generic [ref=e177]:
                - generic [ref=e178]: Half Bathrooms
                - generic [ref=e179]: "1"
            - generic [ref=e180]:
              - img [ref=e181]
              - generic [ref=e183]:
                - generic [ref=e184]: Sq. Ft.
                - generic [ref=e185]: 1342 - 2875
            - generic [ref=e186]:
              - img [ref=e187]
              - generic [ref=e197]:
                - generic [ref=e198]: Stories
                - generic [ref=e199]: "2"
            - generic [ref=e200]:
              - img [ref=e201]
              - generic [ref=e208]:
                - generic [ref=e209]: Garages
                - generic [ref=e210]: "2"
      - generic [ref=e216]:
        - generic [ref=e217]:
          - heading "Sign Up For Community Updates" [level=3] [ref=e218]
          - generic [ref=e220]: Required fields are marked with *
          - separator [ref=e221]
        - group [ref=e222]:
          - generic [ref=e223]:
            - textbox [ref=e224]
            - textbox "company" [ref=e225]:
              - /placeholder: ""
            - generic [ref=e226]:
              - generic [ref=e227]: First name *
              - textbox "First name" [ref=e229]:
                - /placeholder: ""
            - generic [ref=e230]:
              - generic [ref=e231]: Last name *
              - textbox "Last name" [ref=e233]:
                - /placeholder: ""
            - generic [ref=e234]:
              - generic [ref=e235]: Email *
              - textbox "Email" [ref=e237]:
                - /placeholder: ""
            - generic [ref=e238]:
              - generic [ref=e239]: Country of Residence *
              - generic [ref=e240]:
                - combobox "Country of Residence" [ref=e241] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Canada"
                  - option "United States"
                  - option "Other"
                - generic:
                  - img
            - generic [ref=e242]:
              - generic [ref=e243]: Zip/Postal Code *
              - textbox "Zip/Postal Code" [ref=e245]:
                - /placeholder: ""
            - generic [ref=e246]:
              - generic [ref=e247]: Phone number
              - textbox "Phone number" [ref=e249]:
                - /placeholder: ""
            - generic [ref=e250]:
              - generic [ref=e251]: When do you want to move into your home? *
              - generic [ref=e252]:
                - combobox "When do you want to move into your home?" [ref=e253] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "0-3 Months"
                  - option "3-6 Months"
                  - option "6-12 Months"
                  - option "12+ Months"
                - generic:
                  - img
            - generic [ref=e254]:
              - generic [ref=e255]: Are you a first time homebuyer? *
              - generic [ref=e256]:
                - combobox "Are you a first time homebuyer?" [ref=e257] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "No"
                  - option "Yes"
                - generic:
                  - img
            - generic [ref=e258]:
              - generic [ref=e259]: How many bedrooms do you need? *
              - generic [ref=e260]:
                - combobox "How many bedrooms do you need?" [ref=e261] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "1"
                  - option "2"
                  - option "3"
                  - option "4"
                  - option "5+"
                - generic:
                  - img
            - generic [ref=e262]:
              - generic [ref=e263]: What is your budget? *
              - generic [ref=e264]:
                - combobox "What is your budget?" [ref=e265] [cursor=pointer]:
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
            - generic [ref=e267] [cursor=pointer]:
              - checkbox "I am a Real Estate Agent" [ref=e268]
              - generic [ref=e269]: I am a Real Estate Agent
            - generic [ref=e271] [cursor=pointer]:
              - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Notice ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Notice , SMS Privacy Notice , SMS Terms of Service , and/or Contact Us ." [ref=e272]'
              - generic [ref=e273]:
                - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                - link "SMS Privacy Notice" [ref=e274]:
                  - /url: /sms-privacy-policy
                - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                - link "Privacy Notice" [ref=e275]:
                  - /url: /privacy-policy
                - text: ","
                - link "SMS Privacy Notice" [ref=e276]:
                  - /url: /sms-privacy-policy
                - text: ","
                - link "SMS Terms of Service" [ref=e277]:
                  - /url: /sms-terms-of-service
                - text: ", and/or"
                - link "Contact Us" [ref=e278]:
                  - /url: /contact-us
                - text: .
            - button "SUBMIT" [ref=e280] [cursor=pointer]
      - generic [ref=e283]:
        - generic [ref=e285]:
          - heading "Explore available floorplans" [level=2] [ref=e286]
          - generic [ref=e287]: Take a look at the variety of plans this community offers.
          - link "View all" [ref=e289] [cursor=pointer]:
            - /url: /search?productType=plan&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
            - generic [ref=e290]: View all
        - generic [ref=e291]:
          - paragraph [ref=e292]: Showing 6 of 26 floorplans
          - generic [ref=e293]:
            - generic [ref=e296] [cursor=pointer]:
              - generic [ref=e298]:
                - paragraph [ref=e299]:
                  - paragraph [ref=e301]: Staged Home to Tour
                - paragraph [ref=e303]: Starting From $469,990
                - img "2 story Craftsman style townhomes with light yellow and light grey exterior, dark roof, many windows, white trim, front porches, blue outline of 3rd home from right" [ref=e304]
                - button "Mark as favorite" [ref=e305]:
                  - img "Favorite Icon" [ref=e306]
              - link "Attached Brooke 1,342 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e308]:
                - /url: /alberta/calgary/calgary/yorkville/brooke
                - generic [ref=e309]: Attached
                - generic [ref=e310]: Brooke
                - generic [ref=e311]:
                  - paragraph [ref=e314]: 1,342 Sq. Ft.
                  - generic [ref=e315]:
                    - paragraph [ref=e316]: 3 Beds
                    - generic [ref=e317]: "|"
                    - paragraph [ref=e318]: 2 Baths
                  - generic [ref=e319]:
                    - paragraph [ref=e320]: 1 Half Bath
                    - generic [ref=e321]: "|"
                    - paragraph [ref=e323]: 2 Car Garage
            - generic [ref=e326] [cursor=pointer]:
              - generic [ref=e328]:
                - paragraph [ref=e330]: Starting From $474,990
                - img "Fisher townhome model with prairie elevation. 1 large windows sits above porch with 4 medium sized window to the left side." [ref=e331]
                - button "Mark as favorite" [ref=e332]:
                  - img "Favorite Icon" [ref=e333]
              - link "Attached Fisher 1,380 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e335]:
                - /url: /alberta/calgary/calgary/yorkville/fisher
                - generic [ref=e336]: Attached
                - generic [ref=e337]: Fisher
                - generic [ref=e338]:
                  - paragraph [ref=e341]: 1,380 Sq. Ft.
                  - generic [ref=e342]:
                    - paragraph [ref=e343]: 3 Beds
                    - generic [ref=e344]: "|"
                    - paragraph [ref=e345]: 2 Baths
                  - generic [ref=e346]:
                    - paragraph [ref=e347]: 1 Half Bath
                    - generic [ref=e348]: "|"
                    - paragraph [ref=e350]: 2 Car Garage
            - generic [ref=e353] [cursor=pointer]:
              - generic [ref=e355]:
                - paragraph [ref=e357]: Starting From $498,990
                - img "Alberta Richmond RLT Render - End Unit" [ref=e358]
                - button "Mark as favorite" [ref=e359]:
                  - img "Favorite Icon" [ref=e360]
              - link "Townhome Richmond 1,429 Sq. Ft. 4 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e362]:
                - /url: /alberta/calgary/calgary/yorkville/richmond
                - generic [ref=e363]: Townhome
                - generic [ref=e364]: Richmond
                - generic [ref=e365]:
                  - paragraph [ref=e368]: 1,429 Sq. Ft.
                  - generic [ref=e369]:
                    - paragraph [ref=e370]: 4 Beds
                    - generic [ref=e371]: "|"
                    - paragraph [ref=e372]: 2 Baths
                  - generic [ref=e373]:
                    - paragraph [ref=e374]: 1 Half Bath
                    - generic [ref=e375]: "|"
                    - paragraph [ref=e377]: 2 Car Garage
            - generic [ref=e380] [cursor=pointer]:
              - generic [ref=e382]:
                - paragraph [ref=e384]: Starting From $499,990
                - img "Hampton End Exterior Render" [ref=e385]
                - button "Mark as favorite" [ref=e386]:
                  - img "Favorite Icon" [ref=e387]
              - link "Attached Hampton End 1,373-1,374 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e389]:
                - /url: /alberta/calgary/calgary/yorkville/hampton-end
                - generic [ref=e390]: Attached
                - generic [ref=e391]: Hampton End
                - generic [ref=e392]:
                  - paragraph [ref=e395]: 1,373-1,374 Sq. Ft.
                  - generic [ref=e396]:
                    - paragraph [ref=e397]: 3 Beds
                    - generic [ref=e398]: "|"
                    - paragraph [ref=e399]: 2 Baths
                  - generic [ref=e400]:
                    - paragraph [ref=e401]: 1 Half Bath
                    - generic [ref=e402]: "|"
                    - paragraph [ref=e404]: 2 Car Garage
            - generic [ref=e407] [cursor=pointer]:
              - generic [ref=e409]:
                - paragraph [ref=e410]:
                  - paragraph [ref=e412]: Staged Home to Tour
                - paragraph [ref=e414]: Starting From $503,990
                - img "2 story Brownstone style attached homes with grey exterior, dark grey roof, white trim, many windows, front steps and porches, red front doors, blue outline of 2nd right home" [ref=e415]
                - button "Mark as favorite" [ref=e416]:
                  - img "Favorite Icon" [ref=e417]
              - link "Attached Brinkley I 1,424 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e419]:
                - /url: /alberta/calgary/calgary/yorkville/brinkley-i
                - generic [ref=e420]: Attached
                - generic [ref=e421]: Brinkley I
                - generic [ref=e422]:
                  - paragraph [ref=e425]: 1,424 Sq. Ft.
                  - generic [ref=e426]:
                    - paragraph [ref=e427]: 3 Beds
                    - generic [ref=e428]: "|"
                    - paragraph [ref=e429]: 2 Baths
                  - generic [ref=e430]:
                    - paragraph [ref=e431]: 1 Half Bath
                    - generic [ref=e432]: "|"
                    - paragraph [ref=e434]: 2 Car Garage
            - generic [ref=e437] [cursor=pointer]:
              - generic [ref=e439]:
                - paragraph [ref=e441]: Starting From $503,990
                - img "Alberta Willow RLT Render - End Unit" [ref=e442]
                - button "Mark as favorite" [ref=e443]:
                  - img "Favorite Icon" [ref=e444]
              - link "Townhome Willow 1,451 Sq. Ft. 4 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e446]:
                - /url: /alberta/calgary/calgary/yorkville/willow
                - generic [ref=e447]: Townhome
                - generic [ref=e448]: Willow
                - generic [ref=e449]:
                  - paragraph [ref=e452]: 1,451 Sq. Ft.
                  - generic [ref=e453]:
                    - paragraph [ref=e454]: 4 Beds
                    - generic [ref=e455]: "|"
                    - paragraph [ref=e456]: 2 Baths
                  - generic [ref=e457]:
                    - paragraph [ref=e458]: 1 Half Bath
                    - generic [ref=e459]: "|"
                    - paragraph [ref=e461]: 2 Car Garage
          - button "SHOW MORE" [ref=e463] [cursor=pointer]:
            - paragraph [ref=e465]: SHOW MORE
      - generic [ref=e468]:
        - article [ref=e469]:
          - heading "Golf" [level=3] [ref=e471]
          - paragraph [ref=e472]: Enjoy weekend downtime at Sirocco Golf Club.
        - article [ref=e473]:
          - heading "Transit" [level=3] [ref=e475]
          - paragraph [ref=e476]: Commutes are a breeze with multiple transit stops just outside the community.
        - article [ref=e477]:
          - heading "Nature" [level=3] [ref=e479]
          - paragraph [ref=e480]: Enjoy the outdoors at Fish Creek Provincial Park or along the Rotary/Mattamy Greenway.
        - article [ref=e481]:
          - heading "Parks" [level=3] [ref=e483]
          - paragraph [ref=e484]: Direct access to Central Park, Calgary’s only all-season, all-abilities park.
        - article [ref=e485]:
          - heading "Shopping" [level=3] [ref=e487]
          - paragraph [ref=e488]: Close to several shopping complexes with groceries and more across the street.
        - article [ref=e489]:
          - heading "Recreation" [level=3] [ref=e491]
          - paragraph [ref=e492]: Find family fun at recreation centres, Granary Road and Spruce Meadows.
      - generic [ref=e493]:
        - generic [ref=e497]:
          - img "Better Living headline, person sitting on chair in living room looking towards window with sunlight coming in" [ref=e502]
          - generic [ref=e505]:
            - heading "Solar Power Made Simple!" [level=2] [ref=e506]
            - paragraph [ref=e509]: Turn sunlight into savings with solar panels, now included on all newly built Calgary homes! Learn more about how generating your own solar power can help lower your energy bills and contribute to a healthier planet.
            - link "LEARN MORE" [ref=e511] [cursor=pointer]:
              - /url: https://mattamyhomes.com/alberta/calgary/promos/solar-initiative
              - generic [ref=e512]: LEARN MORE
        - generic [ref=e516]:
          - img "Aerial view of houses with solar panels on roof, trees in background" [ref=e521]
          - generic [ref=e524]:
            - heading "Where Value Grows" [level=2] [ref=e525]
            - paragraph [ref=e528]:
              - text: Find the home that perfectly suits your life in Yorkville. With the option of Hardie Board exteriors, your home is built to withstand all the elements. For those who need more room to grow, our
              - strong [ref=e529]: WideLot
              - text: ™ options offer larger, brighter rooms, better flow between spaces and inviting front porches to help you connect with neighbours. Plus, as part of our mission to make sustainable living easier and more accessible for all, solar panels are now included on all new homes in Calgary – this is where sunshine creates savings.
        - generic [ref=e533]:
          - img "Aerial image of Central Park with playground, pathways, grass and trees" [ref=e538]
          - generic [ref=e541]:
            - heading "Where Nature Is Nearby" [level=2] [ref=e542]
            - generic [ref=e543]: Nature is just steps away in Yorkville’s Central Park. This 4-acre green space is Calgary’s only all-season, all-abilities park. It offers something for everyone with a skate park, a playground, ping-pong tables, a puddle rink and more. When you want to venture further, Fish Creek Provincial Park is a short drive away and the Rotary/Mattamy Greenway connects you to the city on foot or bike. This is where nature is part of every day.
        - generic [ref=e547]:
          - img "Father and two children at grocery store with shopping cart" [ref=e552]
          - generic [ref=e555]:
            - heading "Where Errands Are Easy" [level=2] [ref=e556]
            - generic [ref=e557]: Just across the street from Yorkville, you’ll find groceries, a pharmacy, restaurants, fitness/yoga centres and local medical clinics. Multiple transit routes are within walking distance and a short drive will lead you to shopping centres, schools, libraries, recreation complexes and more. This is where everything you need is at your fingertips.
      - generic [ref=e559]:
        - heading "Thoughtfully designed with you in mind" [level=2] [ref=e560]
        - generic [ref=e561]: Explore the community or model homes by selecting from the options below.
        - generic [ref=e563]:
          - generic [ref=e564]:
            - radiogroup "Content type" [ref=e566] [cursor=pointer]:
              - radio "Videos" [ref=e567]:
                - img [ref=e569]
                - generic [ref=e572]: Videos
              - radio "360 Tours" [ref=e573]:
                - img [ref=e575]
                - generic [ref=e578]: 360 Tours
              - radio "Photos" [ref=e579]:
                - img [ref=e581]
                - generic [ref=e584]: Photos
            - generic [ref=e585]:
              - radiogroup "Gallery" [ref=e586]:
                - radio "Community Gallery" [checked] [ref=e587] [cursor=pointer]:
                  - generic [ref=e588]: Community Gallery
                - generic [ref=e589]: "|"
                - radio "Fullerton" [ref=e590] [cursor=pointer]:
                  - generic [ref=e591]: Fullerton
                - generic [ref=e592]: "|"
                - radio "Monarch" [ref=e593] [cursor=pointer]:
                  - generic [ref=e594]: Monarch
                - generic [ref=e595]: "|"
                - radio "Smythe" [ref=e596] [cursor=pointer]:
                  - generic [ref=e597]: Smythe
              - paragraph [ref=e598]
          - generic [ref=e599]:
            - generic [ref=e601]:
              - button "Previous slide of Gallery" [ref=e603] [cursor=pointer]:
                - img [ref=e604]
              - generic [ref=e607]:
                - img [ref=e612]
                - iframe [ref=e617]:
                  - generic [ref=f94e1]:
                    - heading "We couldn't verify the security of your connection." [level=1] [ref=f94e2]
                    - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f94e3]
                - iframe [ref=e622]:
                  - generic [ref=f95e1]:
                    - heading "We couldn't verify the security of your connection." [level=1] [ref=f95e2]
                    - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f95e3]
                - iframe [ref=e627]:
                  - generic [ref=f96e1]:
                    - heading "We couldn't verify the security of your connection." [level=1] [ref=f96e2]
                    - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f96e3]
                - img [ref=e632]
                - img [ref=e637]
                - img [ref=e642]
                - img [ref=e647]
                - img [ref=e652]
                - img [ref=e657]
                - img [ref=e662]
                - img [ref=e667]
                - img [ref=e672]
                - img [ref=e677]
                - img [ref=e682]
                - img [ref=e687]
                - img [ref=e692]
                - img [ref=e697]
                - iframe [ref=e702]:
                  - generic [active] [ref=f97e1]:
                    - main [ref=f97e2]:
                      - generic [ref=f97e3]:
                        - generic [ref=f97e4]:
                          - img "Icon for my.matterport.com" [ref=f97e5]
                          - heading "my.matterport.com" [level=1] [ref=f97e6]
                        - heading "Performing security verification" [level=2] [ref=f97e7]
                        - paragraph [ref=f97e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f97e13]:
                      - generic [ref=f97e15]:
                        - generic [ref=f97e17]:
                          - text: "Ray ID:"
                          - code [ref=f97e18]: a72104799f8d252d
                        - generic [ref=f97e19]:
                          - generic [ref=f97e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f97e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f97e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e707]:
                  - generic [ref=f98e3] [cursor=pointer]:
                    - img [ref=f98e4]
                    - generic [ref=f98e5]:
                      - generic [ref=f98e6]: CLICK TO EXPLORE
                      - generic [ref=f98e7]:
                        - img [ref=f98e8]
                        - img [ref=f98e9]
                - iframe [ref=e712]:
                  - generic [active] [ref=f99e1]:
                    - main [ref=f99e2]:
                      - generic [ref=f99e3]:
                        - generic [ref=f99e4]:
                          - img "Icon for my.matterport.com" [ref=f99e5]
                          - heading "my.matterport.com" [level=1] [ref=f99e6]
                        - heading "Performing security verification" [level=2] [ref=f99e7]
                        - paragraph [ref=f99e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f99e13]:
                      - generic [ref=f99e15]:
                        - generic [ref=f99e17]:
                          - text: "Ray ID:"
                          - code [ref=f99e18]: a7210495ecbb252d
                        - generic [ref=f99e19]:
                          - generic [ref=f99e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f99e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f99e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e717]:
                  - generic [active] [ref=f100e1]:
                    - main [ref=f100e2]:
                      - generic [ref=f100e3]:
                        - generic [ref=f100e4]:
                          - img "Icon for my.matterport.com" [ref=f100e5]
                          - heading "my.matterport.com" [level=1] [ref=f100e6]
                        - heading "Performing security verification" [level=2] [ref=f100e7]
                        - paragraph [ref=f100e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f100e13]:
                      - generic [ref=f100e15]:
                        - generic [ref=f100e17]:
                          - text: "Ray ID:"
                          - code [ref=f100e18]: a72105406852252d
                        - generic [ref=f100e19]:
                          - generic [ref=f100e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f100e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f100e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e722]:
                  - generic [ref=f101e3] [cursor=pointer]:
                    - img [ref=f101e4]
                    - generic [ref=f101e5]:
                      - generic [ref=f101e6]: CLICK TO EXPLORE
                      - generic [ref=f101e7]:
                        - img [ref=f101e8]
                        - img [ref=f101e9]
                - iframe [ref=e727]:
                  - generic [active] [ref=f102e1]:
                    - main [ref=f102e2]:
                      - generic [ref=f102e3]:
                        - generic [ref=f102e4]:
                          - img "Icon for my.matterport.com" [ref=f102e5]
                          - heading "my.matterport.com" [level=1] [ref=f102e6]
                        - heading "Performing security verification" [level=2] [ref=f102e7]
                        - paragraph [ref=f102e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f102e13]:
                      - generic [ref=f102e15]:
                        - generic [ref=f102e17]:
                          - text: "Ray ID:"
                          - code [ref=f102e18]: a72105419873252d
                        - generic [ref=f102e19]:
                          - generic [ref=f102e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f102e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f102e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e732]:
                  - generic [active] [ref=f103e1]:
                    - main [ref=f103e2]:
                      - generic [ref=f103e3]:
                        - generic [ref=f103e4]:
                          - img "Icon for my.matterport.com" [ref=f103e5]
                          - heading "my.matterport.com" [level=1] [ref=f103e6]
                        - heading "Performing security verification" [level=2] [ref=f103e7]
                        - paragraph [ref=f103e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f103e13]:
                      - generic [ref=f103e15]:
                        - generic [ref=f103e17]:
                          - text: "Ray ID:"
                          - code [ref=f103e18]: a7210542d8a7252d
                        - generic [ref=f103e19]:
                          - generic [ref=f103e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f103e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f103e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e737]:
                  - generic [active] [ref=f104e1]:
                    - main [ref=f104e2]:
                      - generic [ref=f104e3]:
                        - generic [ref=f104e4]:
                          - img "Icon for my.matterport.com" [ref=f104e5]
                          - heading "my.matterport.com" [level=1] [ref=f104e6]
                        - heading "Performing security verification" [level=2] [ref=f104e7]
                        - paragraph [ref=f104e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f104e13]:
                      - generic [ref=f104e15]:
                        - generic [ref=f104e17]:
                          - text: "Ray ID:"
                          - code [ref=f104e18]: a72104ded961252d
                        - generic [ref=f104e19]:
                          - generic [ref=f104e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f104e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f104e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e742]:
                  - generic [ref=f105e3] [cursor=pointer]:
                    - img [ref=f105e4]
                    - generic [ref=f105e5]:
                      - generic [ref=f105e6]: CLICK TO EXPLORE
                      - generic [ref=f105e7]:
                        - img [ref=f105e8]
                        - img [ref=f105e9]
                - iframe [ref=e747]:
                  - generic [active] [ref=f106e1]:
                    - main [ref=f106e2]:
                      - generic [ref=f106e3]:
                        - generic [ref=f106e4]:
                          - img "Icon for my.matterport.com" [ref=f106e5]
                          - heading "my.matterport.com" [level=1] [ref=f106e6]
                        - heading "Performing security verification" [level=2] [ref=f106e7]
                        - paragraph [ref=f106e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                    - contentinfo [ref=f106e13]:
                      - generic [ref=f106e15]:
                        - generic [ref=f106e17]:
                          - text: "Ray ID:"
                          - code [ref=f106e18]: a721054518f7252d
                        - generic [ref=f106e19]:
                          - generic [ref=f106e20]:
                            - text: Performance and Security by
                            - link "Cloudflare, opens in a new tab" [ref=f106e21] [cursor=pointer]:
                              - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                              - text: Cloudflare
                          - link "Privacy, opens in a new tab" [ref=f106e23] [cursor=pointer]:
                            - /url: https://www.cloudflare.com/privacypolicy/
                            - text: Privacy
                - iframe [ref=e752]:
                  - generic [ref=f107e3] [cursor=pointer]:
                    - img [ref=f107e4]
                    - generic [ref=f107e5]:
                      - generic [ref=f107e6]: CLICK TO EXPLORE
                      - generic [ref=f107e7]:
                        - img [ref=f107e8]
                        - img [ref=f107e9]
                - iframe [ref=e757]:
                  - generic [ref=f108e3] [cursor=pointer]:
                    - img [ref=f108e4]
                    - generic [ref=f108e5]:
                      - generic [ref=f108e6]: CLICK TO EXPLORE
                      - generic [ref=f108e7]:
                        - img [ref=f108e8]
                        - img [ref=f108e9]
                - iframe [ref=e762]:
                  - generic [ref=f109e14]:
                    - generic [ref=f109e32]: Finch
                    - generic [ref=f109e41]: LIVING ROOM
                    - generic [ref=f109e46]:
                      - generic [ref=f109e51]:
                        - img
                      - generic [ref=f109e56]:
                        - img
                      - generic [ref=f109e61]:
                        - img
                    - generic [ref=f109e80]:
                      - generic [ref=f109e83]: DISCLAIMER
                      - paragraph [ref=f109e84]
                      - generic [ref=f109e86]: All illustrations are artist’s concept. Specifications, terms, and conditions are subject to change without notice.
                - iframe [ref=e767]:
                  - generic [ref=f110e3] [cursor=pointer]:
                    - img [ref=f110e4]
                    - generic [ref=f110e5]:
                      - generic [ref=f110e6]: CLICK TO EXPLORE
                      - generic [ref=f110e7]:
                        - img [ref=f110e8]
                        - img [ref=f110e9]
                - iframe [ref=e772]:
                  - generic [ref=f111e3] [cursor=pointer]:
                    - img [ref=f111e4]
                    - generic [ref=f111e5]:
                      - generic [ref=f111e6]: CLICK TO EXPLORE
                      - generic [ref=f111e7]:
                        - img [ref=f111e8]
                        - img [ref=f111e9]
                - iframe [ref=e777]:
                  - generic [ref=f112e3] [cursor=pointer]:
                    - img [ref=f112e4]
                    - generic [ref=f112e5]:
                      - generic [ref=f112e6]: CLICK TO EXPLORE
                      - generic [ref=f112e7]:
                        - img [ref=f112e8]
                        - img [ref=f112e9]
                - iframe [ref=e782]:
                  - generic [ref=f113e3] [cursor=pointer]:
                    - img [ref=f113e4]
                    - generic [ref=f113e5]:
                      - generic [ref=f113e6]: CLICK TO EXPLORE
                      - generic [ref=f113e7]:
                        - img [ref=f113e8]
                        - img [ref=f113e9]
                - iframe [ref=e787]:
                  - generic [ref=f114e3] [cursor=pointer]:
                    - img [ref=f114e4]
                    - generic [ref=f114e5]:
                      - generic [ref=f114e6]: CLICK TO EXPLORE
                      - generic [ref=f114e7]:
                        - img [ref=f114e8]
                        - img [ref=f114e9]
                - img [ref=e792]
                - img [ref=e797]
                - img [ref=e802]
                - img [ref=e807]
                - img [ref=e812]
                - img [ref=e817]
                - img [ref=e822]
                - img [ref=e827]
                - img [ref=e832]
                - img [ref=e837]
                - img [ref=e842]
                - img [ref=e847]
                - img [ref=e852]
                - iframe [ref=e857]:
                  - generic [ref=f115e1]:
                    - heading "We couldn't verify the security of your connection." [level=1] [ref=f115e2]
                    - heading "Access to this content has been restricted. Contact your internet service provider for help." [level=2] [ref=f115e3]
              - button "Next slide of Gallery" [ref=e859] [cursor=pointer]:
                - img [ref=e860]
            - generic [ref=e862]: Yorkville Central Park Promotion Video
            - paragraph [ref=e864]:
              - generic [ref=e865]: Slide number
              - text: 1/48
        - generic [ref=e866]:
          - generic [ref=e867]:
            - text: "Transcript:"
            - 'link "Yorkville Central Park: Grand Opening Event (.txt file) Download transcript" [ref=e868] [cursor=pointer]':
              - /url: blob:https://mattamyhomes.com/e082d8cb-8b6a-491c-81fa-71909ae6bcd0
              - text: "Yorkville Central Park: Grand Opening Event (.txt file)"
          - generic [ref=e869]:
            - text: "Transcript:"
            - link "Yorkville in Calgary Alberta (.txt file) Download transcript" [ref=e870] [cursor=pointer]:
              - /url: blob:https://mattamyhomes.com/7e8eeaea-153d-44c0-950d-81b30a9fa225
              - text: Yorkville in Calgary Alberta (.txt file)
          - generic [ref=e871]:
            - text: "Transcript:"
            - link "The Mattamy/Rotary Greenway (.txt file) Download transcript" [ref=e872] [cursor=pointer]:
              - /url: blob:https://mattamyhomes.com/579f6f86-e23e-4c0b-855f-b5c62b5c39a0
              - text: The Mattamy/Rotary Greenway (.txt file)
      - generic [ref=e875]:
        - heading "Conveniently located to fit your needs" [level=2] [ref=e876]
        - button "What's Nearby dropdown list" [ref=e881] [cursor=pointer]:
          - generic [ref=e883]: What's Nearby
          - img [ref=e885]
      - generic [ref=e896]:
        - heading "Explore the community" [level=2] [ref=e897]
        - generic [ref=e898]: Take a closer look at the community sitemap and get familiar with our available offerings.
        - generic [ref=e899]:
          - button "Resize Iframe" [ref=e900] [cursor=pointer]:
            - img "Resize Icon" [ref=e901]
          - iframe [ref=e906]:
            - generic [ref=f297e3]:
              - generic [ref=f297e5]:
                - generic [ref=f297e11]:
                  - button "Hide UI" [ref=f297e12] [cursor=pointer]:
                    - img [ref=f297e14]
                  - button "Reset" [ref=f297e15] [cursor=pointer]:
                    - img [ref=f297e17]
                  - button "Print" [ref=f297e18] [cursor=pointer]:
                    - img [ref=f297e20]
                  - generic [ref=f297e21]:
                    - button "Increase Zoom" [ref=f297e22] [cursor=pointer]:
                      - img [ref=f297e24]
                    - button "Decrease Zoom" [ref=f297e25] [cursor=pointer]:
                      - img [ref=f297e27]
                  - generic "position controls" [ref=f297e29]:
                    - button "move map up" [ref=f297e30] [cursor=pointer]
                    - generic [ref=f297e32]:
                      - button "move map left" [ref=f297e33] [cursor=pointer]
                      - button "move map right" [ref=f297e36] [cursor=pointer]
                    - button "move map down" [ref=f297e38] [cursor=pointer]
                - generic [ref=f297e40]:
                  - generic [ref=f297e41]:
                    - generic [ref=f297e42]:
                      - img [ref=f297e44]
                      - generic [ref=f297e45]:
                        - text: Yorkville
                        - text: SITE MAP
                    - generic [ref=f297e46]:
                      - generic [ref=f297e47]: "Neighborhood:"
                      - combobox "Select Neighborhood" [disabled] [ref=f297e48]:
                        - generic [ref=f297e49]:
                          - generic [ref=f297e51]: Yorkville
                          - img [ref=f297e54]
                  - generic [ref=f297e55]:
                    - generic [ref=f297e57]:
                      - button "Homesite Search" [ref=f297e58] [cursor=pointer]
                      - button "Homesite Details"
                    - generic [ref=f297e60]:
                      - generic [ref=f297e63]:
                        - generic [ref=f297e64]:
                          - generic [ref=f297e65]:
                            - heading "Homesite Status" [level=2] [ref=f297e66]
                            - generic [ref=f297e67]: All
                          - button "Collapse Homesite Status" [ref=f297e68] [cursor=pointer]:
                            - img [ref=f297e70]
                        - generic [ref=f297e73]:
                          - generic [ref=f297e75]:
                            - img [ref=f297e77]
                            - generic [ref=f297e78]: Show All
                            - checkbox "Show All" [checked] [ref=f297e81] [cursor=pointer]
                          - generic [ref=f297e82]:
                            - generic [ref=f297e84]:
                              - generic [ref=f297e85]:
                                - generic [ref=f297e86]:
                                  - heading "Available" [level=2] [ref=f297e87]
                                  - generic [ref=f297e88]:
                                    - generic [ref=f297e89]: "46"
                                    - checkbox "Available" [checked] [ref=f297e92] [cursor=pointer]
                                - button "Collapse Available" [ref=f297e93] [cursor=pointer]:
                                  - img [ref=f297e95]
                              - generic [ref=f297e98]:
                                - generic [ref=f297e99]:
                                  - generic [ref=f297e101]: Pre-Sale
                                  - generic [ref=f297e102]: "10"
                                  - checkbox "Pre-Sale" [checked] [ref=f297e105] [cursor=pointer]
                                - generic [ref=f297e106]:
                                  - generic [ref=f297e108]: Quick Move-In
                                  - generic [ref=f297e109]: "8"
                                  - checkbox "Quick Move-In" [checked] [ref=f297e112] [cursor=pointer]
                                - generic [ref=f297e113]:
                                  - generic [ref=f297e115]: Spec Home
                                  - generic [ref=f297e116]: "28"
                                  - checkbox "Spec Home" [checked] [ref=f297e119] [cursor=pointer]
                            - generic [ref=f297e120]:
                              - generic [ref=f297e122]: Staged Home
                              - generic [ref=f297e123]: "1"
                              - checkbox "Staged Home" [checked] [ref=f297e126] [cursor=pointer]
                            - generic [ref=f297e127]:
                              - generic [ref=f297e129]: Sold
                              - generic [ref=f297e130]: "223"
                              - checkbox "Sold" [checked] [ref=f297e133] [cursor=pointer]
                            - generic [ref=f297e134]:
                              - generic [ref=f297e136]: Conditionally Sold
                              - generic [ref=f297e137]: "13"
                              - checkbox "Conditionally Sold" [checked] [ref=f297e140] [cursor=pointer]
                            - generic [ref=f297e141]:
                              - generic [ref=f297e143]: Show Homes
                              - generic [ref=f297e144]: "3"
                              - checkbox "Show Homes" [checked] [ref=f297e147] [cursor=pointer]
                            - generic [ref=f297e148]:
                              - generic [ref=f297e150]: Future
                              - generic [ref=f297e151]: "179"
                              - checkbox "Future" [checked] [ref=f297e154] [cursor=pointer]
                      - generic [ref=f297e157]:
                        - generic [ref=f297e158]:
                          - generic [ref=f297e159]:
                            - checkbox [ref=f297e162] [cursor=pointer]
                            - heading "Tag Filter" [level=2] [ref=f297e163]
                          - button "Collapse Tag Filter" [ref=f297e164] [cursor=pointer]:
                            - img [ref=f297e166]
                        - combobox "Select a tag" [ref=f297e170]:
                          - generic [ref=f297e171] [cursor=pointer]:
                            - generic [ref=f297e172]: Select a tag
                            - img [ref=f297e175]
                      - generic [ref=f297e178]:
                        - generic [ref=f297e179]:
                          - generic [ref=f297e180]:
                            - checkbox "Enable Floorplan Filters" [ref=f297e183] [cursor=pointer]
                            - heading "Floorplan Filters" [level=2] [ref=f297e184]
                            - generic [ref=f297e185]: All
                          - button "Collapse Floorplan Filters" [ref=f297e186] [cursor=pointer]:
                            - img [ref=f297e188]
                        - generic [ref=f297e189]:
                          - generic [ref=f297e190]:
                            - img [ref=f297e192]
                            - generic [ref=f297e193]: "--"
                          - generic [ref=f297e194]:
                            - img [ref=f297e196]
                            - generic [ref=f297e197]: "--"
                          - generic [ref=f297e198]:
                            - img [ref=f297e200]
                            - generic [ref=f297e201]: "--"
                          - generic [ref=f297e202]:
                            - img [ref=f297e204]
                            - generic [ref=f297e205]: "--"
                          - generic [ref=f297e206]:
                            - img [ref=f297e208]
                            - generic [ref=f297e209]: "--"
                          - generic [ref=f297e210]:
                            - img [ref=f297e212]
                            - generic [ref=f297e213]: "--"
                          - generic [ref=f297e214]:
                            - img [ref=f297e216]
                            - generic [ref=f297e217]: "--"
                        - generic [ref=f297e220]:
                          - generic [ref=f297e221]:
                            - generic [ref=f297e222]: "Filter by:"
                            - button "Reset All" [ref=f297e224] [cursor=pointer]:
                              - img [ref=f297e226]
                              - generic [ref=f297e227]: Reset All
                          - generic [ref=f297e228]:
                            - generic [ref=f297e229]:
                              - generic [ref=f297e230]:
                                - img [ref=f297e232]
                                - text: Floorplan
                              - combobox "Select Floorplan Filter" [ref=f297e233]:
                                - generic [ref=f297e234] [cursor=pointer]:
                                  - generic [ref=f297e236]: View All
                                  - img [ref=f297e239]
                            - generic [ref=f297e240]:
                              - generic [ref=f297e241]:
                                - img [ref=f297e243]
                                - text: Price
                              - generic [ref=f297e244]: From
                              - combobox "Select Minimum Price Filter" [ref=f297e245]:
                                - generic [ref=f297e246] [cursor=pointer]:
                                  - generic [ref=f297e248]: "--"
                                  - img [ref=f297e251]
                            - generic [ref=f297e252]:
                              - generic [ref=f297e254]: To
                              - combobox "Select Maximum Price Filter" [ref=f297e255]:
                                - generic [ref=f297e256] [cursor=pointer]:
                                  - generic [ref=f297e258]: "--"
                                  - img [ref=f297e261]
                            - generic [ref=f297e262]:
                              - generic [ref=f297e263]:
                                - img [ref=f297e265]
                                - text: Floors
                              - generic [ref=f297e266]:
                                - button "Decrease Floors":
                                  - generic:
                                    - img
                                - generic [ref=f297e267]: "--"
                                - button "Increase Floors" [ref=f297e268] [cursor=pointer]:
                                  - img [ref=f297e270]
                            - generic [ref=f297e271]:
                              - generic [ref=f297e272]:
                                - img [ref=f297e274]
                                - text: Bedrooms
                              - generic [ref=f297e275]:
                                - button "Decrease Bedrooms":
                                  - generic:
                                    - img
                                - generic [ref=f297e276]: "--"
                                - button "Increase Bedrooms" [ref=f297e277] [cursor=pointer]:
                                  - img [ref=f297e279]
                            - generic [ref=f297e280]:
                              - generic [ref=f297e281]:
                                - img [ref=f297e283]
                                - text: Bathrooms
                              - generic [ref=f297e284]:
                                - button "Decrease Bathrooms":
                                  - generic:
                                    - img
                                - generic [ref=f297e285]: "--"
                                - button "Increase Bathrooms" [ref=f297e286] [cursor=pointer]:
                                  - img [ref=f297e288]
                            - generic [ref=f297e289]:
                              - generic [ref=f297e290]:
                                - img [ref=f297e292]
                                - text: Car Garage
                              - generic [ref=f297e293]:
                                - button "Decrease Garage Size":
                                  - generic:
                                    - img
                                - generic [ref=f297e294]: "--"
                                - button "Increase Garage Size" [ref=f297e295] [cursor=pointer]:
                                  - img [ref=f297e297]
                            - generic [ref=f297e298]:
                              - generic [ref=f297e299]:
                                - img [ref=f297e301]
                                - text: Square Feet
                              - generic [ref=f297e302]: From
                              - combobox "Select Minimum Square Foot Filter" [ref=f297e303]:
                                - generic [ref=f297e304] [cursor=pointer]:
                                  - generic [ref=f297e306]: "--"
                                  - img [ref=f297e309]
                            - generic [ref=f297e310]:
                              - generic [ref=f297e312]: To
                              - combobox "Select Maximum Square Foot Filter" [ref=f297e313]:
                                - generic [ref=f297e314] [cursor=pointer]:
                                  - generic [ref=f297e316]: "--"
                                  - img [ref=f297e319]
                  - button "Close Side Menu" [ref=f297e321] [cursor=pointer]:
                    - img [ref=f297e323]
              - generic:
                - generic:
                  - generic:
                    - img
      - generic [ref=e911]:
        - img "View of Calgary by the water with high-rise buildings and a bridge" [ref=e916]
        - generic [ref=e919]:
          - heading "Mattamy Homes in Calgary" [level=2] [ref=e920]
          - generic [ref=e921]: Experience vibrancy, rich culture and inspiring landscapes at the foothills of Canada's Rocky Mountains.
          - link "Learn More About Living in Calgary" [ref=e923] [cursor=pointer]:
            - /url: /alberta/calgary
            - generic [ref=e924]: Learn More About Living in Calgary
      - generic [ref=e927]:
        - button [ref=e928] [cursor=pointer]:
          - img [ref=e929]
        - generic [ref=e933]:
          - generic [ref=e934]:
            - heading "Sign Up For Community Updates" [level=3] [ref=e935]
            - generic [ref=e937]: Required fields are marked with *
            - separator [ref=e938]
          - generic [ref=e939]:
            - textbox [ref=e940]
            - textbox "company" [ref=e941]:
              - /placeholder: ""
            - generic [ref=e942]:
              - generic [ref=e943]: First name *
              - textbox "First name" [ref=e945]:
                - /placeholder: ""
              - generic [ref=e946]:
                - img [ref=e947]
                - generic [ref=e949]: "Error: First name is Required"
            - generic [ref=e950]:
              - generic [ref=e951]: Last name *
              - textbox "Last name" [ref=e953]:
                - /placeholder: ""
              - generic [ref=e954]:
                - img [ref=e955]
                - generic [ref=e957]: "Error: Last name is Required"
            - generic [ref=e958]:
              - generic [ref=e959]: Email *
              - textbox "Email" [ref=e961]:
                - /placeholder: ""
              - generic [ref=e962]:
                - img [ref=e963]
                - generic [ref=e965]: "Error: Email is Required"
            - generic [ref=e966]:
              - generic [ref=e967]: Country of Residence *
              - generic [ref=e968]:
                - combobox "Country of Residence" [ref=e969] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Canada"
                  - option "United States"
                  - option "Other"
                - generic:
                  - img
              - generic [ref=e970]:
                - img [ref=e971]
                - generic [ref=e973]: "Error: Country of Residence is Required"
            - generic [ref=e974]:
              - generic [ref=e975]: Zip/Postal Code *
              - textbox "Zip/Postal Code" [ref=e977]:
                - /placeholder: ""
              - generic [ref=e978]:
                - img [ref=e979]
                - generic [ref=e981]: "Error: Zip/Postal Code is Required"
            - generic [ref=e982]:
              - generic [ref=e983]: Phone number
              - textbox "Phone number" [ref=e985]:
                - /placeholder: ""
            - generic [ref=e986]:
              - generic [ref=e987]:
                - text: When do you want to move into your home?
                - generic [ref=e988]: "*"
              - generic [ref=e989]:
                - combobox "When do you want to move into your home?" [ref=e990] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "0-3 Months"
                  - option "3-6 Months"
                  - option "6-12 Months"
                  - option "12+ Months"
                - generic:
                  - img
              - generic [ref=e991]:
                - img [ref=e992]
                - generic [ref=e994]: "Error: When do you want to move into your home? is Required"
            - generic [ref=e995]:
              - generic [ref=e996]:
                - text: Are you a first time homebuyer?
                - generic [ref=e997]: "*"
              - generic [ref=e998]:
                - combobox "Are you a first time homebuyer?" [ref=e999] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "No"
                  - option "Yes"
                - generic:
                  - img
              - generic [ref=e1000]:
                - img [ref=e1001]
                - generic [ref=e1003]: "Error: Are you a first time homebuyer? is Required"
            - generic [ref=e1004]:
              - generic [ref=e1005]:
                - text: How many bedrooms do you need?
                - generic [ref=e1006]: "*"
              - generic [ref=e1007]:
                - combobox "How many bedrooms do you need?" [ref=e1008] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "1"
                  - option "2"
                  - option "3"
                  - option "4"
                  - option "5+"
                - generic:
                  - img
              - generic [ref=e1009]:
                - img [ref=e1010]
                - generic [ref=e1012]: "Error: How many bedrooms do you need? is Required"
            - generic [ref=e1013]:
              - generic [ref=e1014]:
                - text: What is your budget?
                - generic [ref=e1015]: "*"
              - generic [ref=e1016]:
                - combobox "What is your budget?" [ref=e1017] [cursor=pointer]:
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
              - generic [ref=e1018]:
                - img [ref=e1019]
                - generic [ref=e1021]: "Error: What is your budget? is Required"
            - generic [ref=e1023] [cursor=pointer]:
              - checkbox "I am a Real Estate Agent" [ref=e1024]
              - generic [ref=e1025]: I am a Real Estate Agent
            - generic [ref=e1027] [cursor=pointer]:
              - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Notice ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Notice , SMS Privacy Notice , SMS Terms of Service , and/or Contact Us ." [ref=e1028]'
              - generic [ref=e1029]:
                - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                - link "SMS Privacy Notice" [ref=e1030]:
                  - /url: /sms-privacy-policy
                - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                - link "Privacy Notice" [ref=e1031]:
                  - /url: /privacy-policy
                - text: ","
                - link "SMS Privacy Notice" [ref=e1032]:
                  - /url: /sms-privacy-policy
                - text: ","
                - link "SMS Terms of Service" [ref=e1033]:
                  - /url: /sms-terms-of-service
                - text: ", and/or"
                - link "Contact Us" [ref=e1034]:
                  - /url: /contact-us
                - text: .
            - button "SUBMIT" [ref=e1036] [cursor=pointer]
      - button "View promotions" [ref=e1038] [cursor=pointer]:
        - generic [ref=e1039]: View promotions
        - img [ref=e1040]
      - generic [ref=e1044] [cursor=pointer]:
        - button "New home rebates available!" [ref=e1045]:
          - generic [ref=e1047]:
            - img "Click Here New home rebates available!" [ref=e1050]
            - generic [ref=e1053]: click here
        - generic [ref=e1054]: "1"
        - img [ref=e1056]
    - contentinfo "footer" [ref=e1058]:
      - generic [ref=e1060]:
        - generic [ref=e1061]:
          - generic [ref=e1062]:
            - heading "Explore" [level=2] [ref=e1063]
            - list [ref=e1065]:
              - listitem [ref=e1066]:
                - link "Mattamy Homes USA" [ref=e1067] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e1068]:
                - link "Mattamy Homes Canada" [ref=e1069] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e1070]:
                - link "Design Studio" [ref=e1071] [cursor=pointer]:
                  - /url: /design-studio
              - listitem [ref=e1072]:
                - link "Customer Care" [ref=e1073] [cursor=pointer]:
                  - /url: /customer-care
          - generic [ref=e1075]:
            - heading "About Mattamy" [level=2] [ref=e1076]
            - list [ref=e1078]:
              - listitem [ref=e1079]:
                - link "About Us" [ref=e1080] [cursor=pointer]:
                  - /url: /about/about-mattamy
              - listitem [ref=e1081]:
                - link "Contact Us" [ref=e1082] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e1083]:
                - link "Careers" [ref=e1084] [cursor=pointer]:
                  - /url: /about/careers
              - listitem [ref=e1085]:
                - link "Media and Investor Relations" [ref=e1086] [cursor=pointer]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e1088]:
            - heading "Connect With Us" [level=2] [ref=e1089]
            - generic [ref=e1091]:
              - link "Facebook (opens in a new tab)" [ref=e1092] [cursor=pointer]:
                - /url: https://www.facebook.com/MattamyHomes
                - img [ref=e1093]
              - link "Instagram (opens in a new tab)" [ref=e1095] [cursor=pointer]:
                - /url: https://www.instagram.com/mattamyhomes/
                - img [ref=e1096]
              - link "Youtube (opens in a new tab)" [ref=e1098] [cursor=pointer]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e1099]
              - link "Pinterest (opens in a new tab)" [ref=e1101] [cursor=pointer]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e1102]
              - link "Linkedin (opens in a new tab)" [ref=e1104] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e1105]
        - generic [ref=e1108]:
          - paragraph [ref=e1109]:
            - link "Accessibility" [ref=e1110] [cursor=pointer]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e1111]: "|"
            - button "Cookie Settings" [ref=e1112] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e1113]: "|"
            - link "Legal Disclaimers" [ref=e1114] [cursor=pointer]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e1115]: "|"
            - link "Privacy Notice" [ref=e1116] [cursor=pointer]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e1117]: "|"
            - link "Terms and Conditions" [ref=e1118] [cursor=pointer]:
              - /url: /terms-and-conditions
          - paragraph [ref=e1119]: ©2026 Mattamy Homes
```

# Test source

```ts
  449 |   isChoice: boolean;
  450 | };
  451 | 
  452 | /** Fields the form itself marks required. */
  453 | const REQUIRED_FIELD_SELECTOR = ['input', 'select', 'textarea']
  454 |   .flatMap((tag) => [
  455 |     `${tag}[required]:not([required="false"]):not([disabled]):visible`,
  456 |     `${tag}[aria-required="true"]:not([disabled]):visible`,
  457 |   ])
  458 |   .join(', ');
  459 | 
  460 | /** Returns the visible fields the form marks as required, with the label their error names. */
  461 | async function getVisibleRequiredFields(form: Locator): Promise<RequiredField[]> {
  462 |   const fields = form.locator(REQUIRED_FIELD_SELECTOR);
  463 |   const count = await fields.count();
  464 |   const requiredFields: RequiredField[] = [];
  465 | 
  466 |   for (let index = 0; index < count; index++) {
  467 |     const field = fields.nth(index);
  468 |     const { label, isChoice } = await field.evaluate((element) => {
  469 |       const input = element as HTMLInputElement;
  470 |       // <label> first: a failed field's aria-label is rewritten to the error text.
  471 |       const rawLabel =
  472 |         input.labels?.[0]?.innerText || input.getAttribute('aria-label') || input.name || '';
  473 | 
  474 |       return {
  475 |         label: rawLabel
  476 |           .replace(/^\s*Error:\s*/i, '')
  477 |           .replace(/\s+is\s+Required.*$/i, '')
  478 |           .replace(/\*/g, '')
  479 |           .replace(/\s+/g, ' ')
  480 |           .trim(),
  481 |         isChoice: input.type === 'checkbox' || input.type === 'radio',
  482 |       };
  483 |     });
  484 | 
  485 |     requiredFields.push({ field, label, isChoice });
  486 |   }
  487 | 
  488 |   return requiredFields;
  489 | }
  490 | 
  491 | /** Assert each empty required field shows its "is Required" error; prefilled ones are reported, not failed. */
  492 | export async function expectRequiredErrorsInForm(form: Locator, timeout = 10000): Promise<void> {
  493 |   const initialErrorCount = test.info().errors.length;
  494 |   const requiredFields = await getVisibleRequiredFields(form);
  495 | 
  496 |   await reportValue(
  497 |     'Required fields marked on the form',
  498 |     requiredFields.map(({ label }) => label).join(', ') || '(none)',
  499 |   );
  500 | 
  501 |   expect(
  502 |     requiredFields.length,
  503 |     'Lead form should mark at least one field as required',
  504 |   ).toBeGreaterThan(0);
  505 | 
  506 |   for (const { field, label, isChoice } of requiredFields) {
  507 |     const state = await field.evaluate((element) => {
  508 |       const input = element as HTMLInputElement;
  509 |       const isChoiceInput = input.type === 'checkbox' || input.type === 'radio';
  510 | 
  511 |       return {
  512 |         isEmpty: isChoiceInput ? !input.checked : !input.value,
  513 |         valueMissing: input.validity.valueMissing,
  514 |       };
  515 |     });
  516 | 
  517 |     if (!state.isEmpty) {
  518 |       await reportValue(`${label} is required but prefilled`, 'no required error expected');
  519 |       continue;
  520 |     }
  521 | 
  522 |     expect.soft(state.valueMissing, `${label} should report a missing required value`).toBe(true);
  523 | 
  524 |     if (isChoice) {
  525 |       continue;
  526 |     }
  527 | 
  528 |     const requiredError = form
  529 |       .getByText(new RegExp(`${escapeRegex(label)}\\s*(?:is\\s*)?Required`, 'i'))
  530 |       .first();
  531 |     let attempt = 0;
  532 | 
  533 |     // A focus/blur dropped under load leaves the field untouched, so leave it again before re-checking.
  534 |     await expect
  535 |       .soft(async () => {
  536 |         if (attempt++ > 0) {
  537 |           await field.focus({ timeout: 2000 });
  538 |           await field.blur({ timeout: 2000 });
  539 |         }
  540 | 
  541 |         await expect(requiredError).toBeVisible({ timeout: 3000 });
  542 |       }, `${label} required-field error should be visible`)
  543 |       .toPass({ timeout });
  544 |   }
  545 | 
  546 |   expect(
  547 |     test.info().errors.slice(initialErrorCount),
  548 |     'Required-field error audit should have no assertion failures',
> 549 |   ).toHaveLength(0);
      |     ^ Error: Required-field error audit should have no assertion failures
  550 | }
  551 | 
  552 | /** Assert invalid-email validation within a lead form. */
  553 | export async function expectInvalidEmailErrorInForm(form: Locator, timeout = 10000): Promise<void> {
  554 |   await expect(
  555 |     form
  556 |       .locator('text=/valid domain name|valid email|invalid email|Error:.*Email|Email.*Invalid/i')
  557 |       .first(),
  558 |   ).toBeVisible({ timeout });
  559 | }
  560 | 
  561 | // Composite fill (getByRole-based forms)
  562 | 
  563 | export type FillLeadOptions = {
  564 |   emailName?: RegExp;
  565 |   selectCountry?: boolean;
  566 |   selectCommunity?: boolean;
  567 |   selectPlan?: boolean;
  568 |   checkConsent?: boolean;
  569 | };
  570 | 
  571 | export type SideModalFormOptions = FillLeadOptions & {
  572 |   timeout?: number;
  573 |   formName?: string;
  574 |   location?: LocationKey;
  575 |   expectCommunity?: boolean;
  576 |   expectPlan?: boolean;
  577 | };
  578 | 
  579 | /** Fill a standard lead form from {@link LeadFieldData}, touching only the fields that are present. */
  580 | export async function fillLeadFormFields(
  581 |   form: Locator,
  582 |   data: LeadFieldData,
  583 |   options: FillLeadOptions = {},
  584 | ): Promise<void> {
  585 |   const emailName = options.emailName ?? /^email/i;
  586 | 
  587 |   await fillIfPresent(form.getByRole('textbox', { name: /first name/i }), data.firstName);
  588 |   await fillIfPresent(form.getByRole('textbox', { name: /last name/i }), data.lastName);
  589 |   await fillIfPresent(form.getByRole('textbox', { name: emailName }), data.email);
  590 |   await fillIfPresent(form.getByRole('textbox', { name: /phone/i }), data.phone);
  591 |   await fillIfPresent(form.getByRole('textbox', { name: /zip|postal/i }), data.zip);
  592 | 
  593 |   if (options.selectCountry !== false) {
  594 |     await selectCountryIfPresent(form, data.country);
  595 |   }
  596 | 
  597 |   if (options.selectCommunity) {
  598 |     await selectFirstOptionIfPresent(form.getByRole('combobox', { name: /community/i }).first());
  599 |   }
  600 | 
  601 |   if (options.selectPlan) {
  602 |     await selectFirstOptionIfPresent(
  603 |       form.getByRole('combobox', { name: /suite|floorplan|plan/i }).first(),
  604 |     );
  605 |   }
  606 | 
  607 |   if (options.checkConsent !== false) {
  608 |     await checkConsentIfPresent(form);
  609 |   }
  610 | }
  611 | 
  612 | /** Audit a side-modal lead form: core fields must render, others are checked if present, then required errors. */
  613 | export async function expectSideModalFormFields(
  614 |   form: Locator,
  615 |   options: SideModalFormOptions = {},
  616 | ): Promise<void> {
  617 |   const initialErrorCount = test.info().errors.length;
  618 |   const timeout = options.timeout ?? 10000;
  619 |   const location = options.location ?? (getLocationConfig().country as LocationKey);
  620 |   const formName = options.formName ?? 'side modal form';
  621 | 
  622 |   const optionalFields: Array<[Locator, string]> = [
  623 |     [form.getByRole('textbox', { name: /zip|postal/i }).first(), 'Zip/Postal Code'],
  624 |     [form.getByRole('textbox', { name: /phone/i }).first(), 'Phone number'],
  625 |     ...getExpectedLeadFormFields(location, formName).map((field): [Locator, string] => [
  626 |       getLeadFormFieldLocator(form, field).first(),
  627 |       getLeadFormFieldLabel(field),
  628 |     ]),
  629 |   ];
  630 | 
  631 |   if (options.expectCommunity) {
  632 |     optionalFields.push([form.getByRole('combobox', { name: /community/i }).first(), 'Community']);
  633 |   }
  634 | 
  635 |   if (options.expectPlan) {
  636 |     optionalFields.push([
  637 |       form.getByRole('combobox', { name: /suite|floorplan|plan/i }).first(),
  638 |       'Suite/Floorplan/Plan',
  639 |     ]);
  640 |   }
  641 | 
  642 |   // Core fields first, so a zero count on an optional field below means absent, not late.
  643 |   await Promise.all(
  644 |     getCoreSideModalFields(form).map(([field, label]) =>
  645 |       expectFieldVisible(field, label, timeout, { soft: true }),
  646 |     ),
  647 |   );
  648 | 
  649 |   const skippedFields: string[] = [];
```