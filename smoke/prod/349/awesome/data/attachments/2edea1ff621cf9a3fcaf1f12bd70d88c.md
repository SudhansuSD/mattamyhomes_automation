# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: communityPage.spec.ts >> Community Detail - Yorkville >> UI Validation >> @smoke @regression | CAN | Validate community core sections
- Location: tests/communityPage.spec.ts:36:9

# Error details

```
Error: Map section was not found on https://mattamyhomes.com/alberta/calgary/calgary/yorkville.

This is treated as a failure because "community.mapSection" is not declared optional for CAN.
If this feature genuinely does not exist there, add it to OPTIONAL_BY_LOCATION in
config/features/featureExpectations.ts under "CAN". Otherwise the locator or the
page itself is broken - which is exactly what this assertion exists to surface.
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
      - link "Learn More" [ref=e13]:
        - /url: http://mattamyhomes.com/promos/government-rebates
  - generic [ref=e16]:
    - banner [ref=e17]:
      - generic [ref=e18]:
        - link "Yorkville Mattamy logo in Calgary Alberta by Mattamy Homes. Go to HomePage" [ref=e19]:
          - /url: /
          - figure [ref=e20]:
            - img "Yorkville Mattamy logo in Calgary Alberta by Mattamy Homes" [ref=e21]
        - button "Navigation menu." [ref=e22] [cursor=pointer]:
          - img [ref=e23]
    - link "Navigate to Top." [ref=e25] [cursor=pointer]:
      - img [ref=e26]
    - main [ref=e28]:
      - generic [ref=e30]:
        - generic [ref=e32]: Yorkville
        - generic [ref=e33]:
          - link "Contact Us" [ref=e34] [cursor=pointer]:
            - generic [ref=e35]: Contact Us
          - link "STAY UPDATED" [ref=e36] [cursor=pointer]:
            - generic [ref=e37]: STAY UPDATED
      - generic [ref=e40]:
        - paragraph [ref=e41]: Now Selling
        - generic [ref=e42]:
          - heading "Yorkville" [level=1] [ref=e43]
          - button "Add to favorites" [ref=e45] [cursor=pointer]:
            - img [ref=e46]
        - generic [ref=e48]: Discover Yorkville, where timeless architecture, sustainable design, and a vibrant Central Park bring every season to life.
        - button "STAY UPDATED" [ref=e49] [cursor=pointer]:
          - generic [ref=e50]: STAY UPDATED
      - region "Sales center contact and quick links" [ref=e53]:
        - generic [ref=e54]:
          - heading "Mattamy Store" [level=2] [ref=e55]
          - generic [ref=e56]:
            - generic [ref=e57]: 19515 Sheriff King Street SW, Calgary, AB T2X 0T9
            - generic [ref=e58]: 403-471-1538
          - generic [ref=e59]:
            - link "Call 403-471-1538" [ref=e60] [cursor=pointer]:
              - /url: tel:4034711538
              - img "Call Icon" [ref=e61]
            - link "Email sls_yorkville@mattamycorp.com" [ref=e63] [cursor=pointer]:
              - /url: mailto:sls_yorkville@mattamycorp.com
              - img "Mail Icon" [ref=e64]
            - button "Hours" [ref=e67] [cursor=pointer]
            - link "Directions to sales center, opens in new tab" [ref=e68] [cursor=pointer]:
              - /url: https://www.google.com/maps/place/Mattamy+Homes+-+Yorkville/@50.8764291,-114.073834,17z/data=!3m1!4b1!4m6!3m5!1s0x537175ed93d2f151:0x403a433574372d94!8m2!3d50.8764257!4d-114.0712591!16s%2Fg%2F11gf31szvt?entry=ttu&g_ep=EgoyMDI1MDIyNC4wIKXMDSoASAFQAw%3D%3D
              - img "Map Location Icon" [ref=e69]
              - generic [ref=e71]: Directions
        - link "View 26 Floorplans" [ref=e74]:
          - /url: /search?productType=plan&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
      - generic [ref=e76]:
        - generic [ref=e78]:
          - img "Yorkville logo Circular icon containing a minimalist drawing of mountains and the sun above the text reading \"Yorkville\"" [ref=e80]
          - generic [ref=e81]:
            - heading "Welcome to Yorkville in Calgary." [level=2] [ref=e82]
            - generic [ref=e83]:
              - generic [ref=e84]:
                - paragraph [ref=e86]: Yorkville is a community designed around memorable moments, meaningful connections and year-round enjoyment. At its heart is Calgary's only all-season central park, creating a vibrant backdrop for play, recreation and everyday gathering. Surround...
                - button "Show more" [ref=e87] [cursor=pointer]: More+
              - paragraph
              - paragraph
        - generic [ref=e89]:
          - heading "Home Details" [level=2] [ref=e90]
          - generic [ref=e91]:
            - img [ref=e92]
            - generic [ref=e94]:
              - generic [ref=e95]: Home Types
              - generic [ref=e96]: Attached | Townhome | Detached
          - generic [ref=e97]:
            - generic [ref=e98]:
              - img [ref=e99]
              - generic [ref=e101]:
                - generic [ref=e102]: Bedrooms
                - generic [ref=e103]: 3 - 5
            - generic [ref=e104]:
              - img [ref=e105]
              - generic [ref=e107]:
                - generic [ref=e108]: Full Bathrooms
                - generic [ref=e109]: 2 - 3
            - generic [ref=e110]:
              - img [ref=e111]
              - generic [ref=e124]:
                - generic [ref=e125]: Half Bathrooms
                - generic [ref=e126]: "1"
            - generic [ref=e127]:
              - img [ref=e128]
              - generic [ref=e130]:
                - generic [ref=e131]: Sq. Ft.
                - generic [ref=e132]: 1342 - 2875
            - generic [ref=e133]:
              - img [ref=e134]
              - generic [ref=e144]:
                - generic [ref=e145]: Stories
                - generic [ref=e146]: "2"
            - generic [ref=e147]:
              - img [ref=e148]
              - generic [ref=e155]:
                - generic [ref=e156]: Garages
                - generic [ref=e157]: "2"
      - generic [ref=e163]:
        - generic [ref=e164]:
          - heading "Sign Up For Community Updates" [level=3] [ref=e165]
          - generic [ref=e167]: Required fields are marked with *
          - separator [ref=e168]
        - group [ref=e169]:
          - generic [ref=e170]:
            - textbox [ref=e171]
            - textbox "company" [ref=e172]:
              - /placeholder: ""
            - generic [ref=e173]:
              - generic [ref=e174]: First name *
              - textbox "First name" [ref=e176]:
                - /placeholder: ""
            - generic [ref=e177]:
              - generic [ref=e178]: Last name *
              - textbox "Last name" [ref=e180]:
                - /placeholder: ""
            - generic [ref=e181]:
              - generic [ref=e182]: Email *
              - textbox "Email" [ref=e184]:
                - /placeholder: ""
            - generic [ref=e185]:
              - generic [ref=e186]: Country of Residence *
              - generic [ref=e187]:
                - combobox "Country of Residence" [ref=e188] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "Canada"
                  - option "United States"
                  - option "Other"
                - generic:
                  - img
            - generic [ref=e189]:
              - generic [ref=e190]: Zip/Postal Code *
              - textbox "Zip/Postal Code" [ref=e192]:
                - /placeholder: ""
            - generic [ref=e193]:
              - generic [ref=e194]: Phone number
              - textbox "Phone number" [ref=e196]:
                - /placeholder: ""
            - generic [ref=e197]:
              - generic [ref=e198]:
                - text: When do you want to move into your home?
                - generic [ref=e199]: "*"
              - generic [ref=e200]:
                - combobox "When do you want to move into your home?" [ref=e201] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "0-3 Months"
                  - option "3-6 Months"
                  - option "6-12 Months"
                  - option "12+ Months"
                - generic:
                  - img
            - generic [ref=e202]:
              - generic [ref=e203]:
                - text: Are you a first time homebuyer?
                - generic [ref=e204]: "*"
              - generic [ref=e205]:
                - combobox "Are you a first time homebuyer?" [ref=e206] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "No"
                  - option "Yes"
                - generic:
                  - img
            - generic [ref=e207]:
              - generic [ref=e208]:
                - text: How many bedrooms do you need?
                - generic [ref=e209]: "*"
              - generic [ref=e210]:
                - combobox "How many bedrooms do you need?" [ref=e211] [cursor=pointer]:
                  - option [disabled] [selected]
                  - option "1"
                  - option "2"
                  - option "3"
                  - option "4"
                  - option "5+"
                - generic:
                  - img
            - generic [ref=e212]:
              - generic [ref=e213]:
                - text: What is your budget?
                - generic [ref=e214]: "*"
              - generic [ref=e215]:
                - combobox "What is your budget?" [ref=e216] [cursor=pointer]:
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
            - generic [ref=e218] [cursor=pointer]:
              - checkbox "I am a Real Estate Agent" [ref=e219]
              - generic [ref=e220]: I am a Real Estate Agent
            - generic [ref=e222] [cursor=pointer]:
              - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Notice ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Notice , SMS Privacy Notice , SMS Terms of Service , and/or Contact Us ." [ref=e223]'
              - generic [ref=e224]:
                - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                - link "SMS Privacy Notice" [ref=e225]:
                  - /url: /sms-privacy-policy
                - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                - link "Privacy Notice" [ref=e226]:
                  - /url: /privacy-policy
                - text: ","
                - link "SMS Privacy Notice" [ref=e227]:
                  - /url: /sms-privacy-policy
                - text: ","
                - link "SMS Terms of Service" [ref=e228]:
                  - /url: /sms-terms-of-service
                - text: ", and/or"
                - link "Contact Us" [ref=e229]:
                  - /url: /contact-us
                - text: .
            - button "SUBMIT" [ref=e231] [cursor=pointer]
      - generic [ref=e232]:
        - generic [ref=e236]:
          - heading "Explore available floorplans" [level=2] [ref=e237]
          - generic [ref=e238]: Take a look at the variety of plans this community offers.
        - generic [ref=e240]:
          - generic [ref=e241]:
            - paragraph [ref=e244]: Staged Home to Tour
            - generic [ref=e246]:
              - link "2 story Craftsman style townhomes with light yellow and light grey exterior, dark roof, many windows, white trim, front porches, blue outline of 3rd home from right" [ref=e249]:
                - /url: /alberta/calgary/calgary/yorkville/brooke
                - img "2 story Craftsman style townhomes with light yellow and light grey exterior, dark roof, many windows, white trim, front porches, blue outline of 3rd home from right" [ref=e252]
              - link "Brooke Attached 1,342 Sq. Ft.3 Beds2 Baths 1 Half Bath2 Car Garage Starting From $469,990" [ref=e254]:
                - /url: /alberta/calgary/calgary/yorkville/brooke
                - generic [ref=e255]: Brooke
                - generic [ref=e256]: Attached
                - generic [ref=e259]:
                  - paragraph [ref=e261]: 1,342 Sq. Ft.|3 Beds|2 Baths
                  - paragraph [ref=e263]: 1 Half Bath|2 Car Garage
                  - paragraph [ref=e265]: Starting From $469,990
              - button "Mark as favorite" [ref=e266] [cursor=pointer]:
                - img "Favorite Icon" [ref=e267]
          - generic [ref=e271]:
            - link "Fisher townhome model with prairie elevation. 1 large windows sits above porch with 4 medium sized window to the left side." [ref=e274]:
              - /url: /alberta/calgary/calgary/yorkville/fisher
              - img "Fisher townhome model with prairie elevation. 1 large windows sits above porch with 4 medium sized window to the left side." [ref=e277]
            - link "Fisher Attached 1,380 Sq. Ft.3 Beds2 Baths 1 Half Bath2 Car Garage Starting From $474,990" [ref=e279]:
              - /url: /alberta/calgary/calgary/yorkville/fisher
              - generic [ref=e280]: Fisher
              - generic [ref=e281]: Attached
              - generic [ref=e284]:
                - paragraph [ref=e286]: 1,380 Sq. Ft.|3 Beds|2 Baths
                - paragraph [ref=e288]: 1 Half Bath|2 Car Garage
                - paragraph [ref=e290]: Starting From $474,990
            - button "Mark as favorite" [ref=e291] [cursor=pointer]:
              - img "Favorite Icon" [ref=e292]
          - generic [ref=e296]:
            - link "Alberta Richmond RLT Render - End Unit" [ref=e299]:
              - /url: /alberta/calgary/calgary/yorkville/richmond
              - img "Alberta Richmond RLT Render - End Unit" [ref=e302]
            - link "Richmond Townhome 1,429 Sq. Ft.4 Beds2 Baths 1 Half Bath2 Car Garage Starting From $498,990" [ref=e304]:
              - /url: /alberta/calgary/calgary/yorkville/richmond
              - generic [ref=e305]: Richmond
              - generic [ref=e306]: Townhome
              - generic [ref=e309]:
                - paragraph [ref=e311]: 1,429 Sq. Ft.|4 Beds|2 Baths
                - paragraph [ref=e313]: 1 Half Bath|2 Car Garage
                - paragraph [ref=e315]: Starting From $498,990
            - button "Mark as favorite" [ref=e316] [cursor=pointer]:
              - img "Favorite Icon" [ref=e317]
          - generic [ref=e321]:
            - link "Hampton End Exterior Render" [ref=e324]:
              - /url: /alberta/calgary/calgary/yorkville/hampton-end
              - img "Hampton End Exterior Render" [ref=e327]
            - link "Hampton End Attached 1,373-1,374 Sq. Ft.3 Beds2 Baths 1 Half Bath2 Car Garage Starting From $499,990" [ref=e329]:
              - /url: /alberta/calgary/calgary/yorkville/hampton-end
              - generic [ref=e330]: Hampton End
              - generic [ref=e331]: Attached
              - generic [ref=e334]:
                - paragraph [ref=e336]: 1,373-1,374 Sq. Ft.|3 Beds|2 Baths
                - paragraph [ref=e338]: 1 Half Bath|2 Car Garage
                - paragraph [ref=e340]: Starting From $499,990
            - button "Mark as favorite" [ref=e341] [cursor=pointer]:
              - img "Favorite Icon" [ref=e342]
          - button "SHOW MORE" [ref=e344] [cursor=pointer]:
            - paragraph [ref=e346]: SHOW MORE
          - generic [ref=e347]:
            - link "View all" [ref=e348] [cursor=pointer]:
              - /url: /search?productType=plan&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
              - generic [ref=e349]: View all
            - paragraph [ref=e350]: Showing 4 of 26 floorplans
      - generic [ref=e353]:
        - article [ref=e354]:
          - heading "Golf" [level=3] [ref=e356]
          - paragraph [ref=e357]: Enjoy weekend downtime at Sirocco Golf Club.
        - article [ref=e358]:
          - heading "Transit" [level=3] [ref=e360]
          - paragraph [ref=e361]: Commutes are a breeze with multiple transit stops just outside the community.
        - article [ref=e362]:
          - heading "Nature" [level=3] [ref=e364]
          - paragraph [ref=e365]: Enjoy the outdoors at Fish Creek Provincial Park or along the Rotary/Mattamy Greenway.
        - article [ref=e366]:
          - heading "Parks" [level=3] [ref=e368]
          - paragraph [ref=e369]: Direct access to Central Park, Calgary’s only all-season, all-abilities park.
        - article [ref=e370]:
          - heading "Shopping" [level=3] [ref=e372]
          - paragraph [ref=e373]: Close to several shopping complexes with groceries and more across the street.
        - article [ref=e374]:
          - heading "Recreation" [level=3] [ref=e376]
          - paragraph [ref=e377]: Find family fun at recreation centres, Granary Road and Spruce Meadows.
      - generic [ref=e378]:
        - generic [ref=e381]:
          - img "Better Living headline, person sitting on chair in living room looking towards window with sunlight coming in" [ref=e387]
          - generic [ref=e391]:
            - heading "Solar Power Made Simple!" [level=2] [ref=e392]
            - paragraph [ref=e395]: Turn sunlight into savings with solar panels, now included on all newly built Calgary homes! Learn more about how generating your own solar power can help lower your energy bills and contribute to a healthier planet.
            - link "LEARN MORE" [ref=e397] [cursor=pointer]:
              - /url: https://mattamyhomes.com/alberta/calgary/promos/solar-initiative
              - generic [ref=e398]: LEARN MORE
        - generic [ref=e401]:
          - img "Aerial view of houses with solar panels on roof, trees in background" [ref=e407]
          - generic [ref=e411]:
            - heading "Where Value Grows" [level=2] [ref=e412]
            - paragraph [ref=e415]:
              - text: Find the home that perfectly suits your life in Yorkville. With the option of Hardie Board exteriors, your home is built to withstand all the elements. For those who need more room to grow, our
              - strong [ref=e416]: WideLot
              - text: ™ options offer larger, brighter rooms, better flow between spaces and inviting front porches to help you connect with neighbours. Plus, as part of our mission to make sustainable living easier and more accessible for all, solar panels are now included on all new homes in Calgary – this is where sunshine creates savings.
        - generic [ref=e419]:
          - img "Aerial image of Central Park with playground, pathways, grass and trees" [ref=e425]
          - generic [ref=e429]:
            - heading "Where Nature Is Nearby" [level=2] [ref=e430]
            - generic [ref=e431]: Nature is just steps away in Yorkville’s Central Park. This 4-acre green space is Calgary’s only all-season, all-abilities park. It offers something for everyone with a skate park, a playground, ping-pong tables, a puddle rink and more. When you want to venture further, Fish Creek Provincial Park is a short drive away and the Rotary/Mattamy Greenway connects you to the city on foot or bike. This is where nature is part of every day.
        - generic [ref=e434]:
          - img "Father and two children at grocery store with shopping cart" [ref=e440]
          - generic [ref=e444]:
            - heading "Where Errands Are Easy" [level=2] [ref=e445]
            - generic [ref=e446]: Just across the street from Yorkville, you’ll find groceries, a pharmacy, restaurants, fitness/yoga centres and local medical clinics. Multiple transit routes are within walking distance and a short drive will lead you to shopping centres, schools, libraries, recreation complexes and more. This is where everything you need is at your fingertips.
      - generic [ref=e448]:
        - heading "Thoughtfully designed with you in mind" [level=2] [ref=e449]
        - generic [ref=e450]: Explore the community or model homes by selecting from the options below.
        - generic [ref=e452]:
          - generic [ref=e454]:
            - generic [ref=e456] [cursor=pointer]:
              - text: Community Gallery
              - img [ref=e457]
            - paragraph [ref=e459]
          - generic:
            - button "Community Gallery" [ref=e460] [cursor=pointer]
            - button "Fullerton" [ref=e461] [cursor=pointer]
            - button "Monarch" [ref=e462] [cursor=pointer]
            - button "Smythe" [ref=e463] [cursor=pointer]
          - radiogroup "Content type" [ref=e464] [cursor=pointer]:
            - radio "Videos" [ref=e465]:
              - img [ref=e467]
              - generic [ref=e470]: Videos
            - radio "360 Tours" [ref=e471]:
              - img [ref=e473]
              - generic [ref=e476]: 360 Tours
            - radio "Photos" [ref=e477]:
              - img [ref=e479]
              - generic [ref=e482]: Photos
          - generic [ref=e483]:
            - generic [ref=e488]:
              - img [ref=e493]
              - iframe [ref=e498]:
                - img [ref=f131e1]
              - iframe [ref=e503]:
                - img [ref=f132e1]
              - iframe [ref=e508]:
                - img [ref=f133e1]
              - img [ref=e513]
              - img [ref=e518]
              - img [ref=e523]
              - img [ref=e528]
              - img [ref=e533]
              - img [ref=e538]
              - img [ref=e543]
              - img [ref=e548]
              - img [ref=e553]
              - img [ref=e558]
              - img [ref=e563]
              - img [ref=e568]
              - img [ref=e573]
              - img [ref=e578]
              - iframe [ref=e583]:
                - generic [active] [ref=f134e1]:
                  - main [ref=f134e2]:
                    - generic [ref=f134e3]:
                      - generic [ref=f134e4]:
                        - img "Icon for my.matterport.com" [ref=f134e5]
                        - heading "my.matterport.com" [level=1] [ref=f134e6]
                      - heading "Performing security verification" [level=2] [ref=f134e7]
                      - paragraph [ref=f134e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                      - alert [ref=f134e15]:
                        - generic [ref=f134e16]:
                          - heading "Why is this verification taking longer?" [level=2] [ref=f134e17]
                          - paragraph [ref=f134e18]: This verification can take longer due to an older computer or a slow internet connection.
                          - paragraph [ref=f134e19]: "What to do next:"
                          - list [ref=f134e20]:
                            - listitem [ref=f134e21]: Wait briefly. Refreshing the page will restart the security verification and may take longer.
                            - listitem [ref=f134e22]:
                              - text: If the verification still does not complete,
                              - generic [ref=f134e23] [cursor=pointer]: refresh this page
                              - text: .
                            - listitem [ref=f134e24]:
                              - text: If you are still stuck on this page after a page refresh, refer to Cloudflare’s
                              - generic [ref=f134e25] [cursor=pointer]: troubleshooting documentation
                              - text: for more help.
                          - paragraph [ref=f134e26]:
                            - text: If the problem persists, please submit a
                            - link "feedback report" [ref=f134e27] [cursor=pointer]:
                              - /url: "#"
                            - text: .
                  - contentinfo [ref=f134e28]:
                    - generic [ref=f134e30]:
                      - generic [ref=f134e32]:
                        - text: "Ray ID:"
                        - code [ref=f134e33]: a6c5ef398f6acd01
                      - generic [ref=f134e34]:
                        - generic [ref=f134e35]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f134e36] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f134e38] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e588]
              - iframe [ref=e593]:
                - generic [active] [ref=f136e1]:
                  - main [ref=f136e2]:
                    - generic [ref=f136e3]:
                      - generic [ref=f136e4]:
                        - img "Icon for my.matterport.com" [ref=f136e5]
                        - heading "my.matterport.com" [level=1] [ref=f136e6]
                      - heading "Performing security verification" [level=2] [ref=f136e7]
                      - paragraph [ref=f136e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                      - alert [ref=f136e15]:
                        - generic [ref=f136e16]:
                          - heading "Why is this verification taking longer?" [level=2] [ref=f136e17]
                          - paragraph [ref=f136e18]: This verification can take longer due to an older computer or a slow internet connection.
                          - paragraph [ref=f136e19]: "What to do next:"
                          - list [ref=f136e20]:
                            - listitem [ref=f136e21]: Wait briefly. Refreshing the page will restart the security verification and may take longer.
                            - listitem [ref=f136e22]:
                              - text: If the verification still does not complete,
                              - generic [ref=f136e23] [cursor=pointer]: refresh this page
                              - text: .
                            - listitem [ref=f136e24]:
                              - text: If you are still stuck on this page after a page refresh, refer to Cloudflare’s
                              - generic [ref=f136e25] [cursor=pointer]: troubleshooting documentation
                              - text: for more help.
                          - paragraph [ref=f136e26]:
                            - text: If the problem persists, please submit a
                            - link "feedback report" [ref=f136e27] [cursor=pointer]:
                              - /url: "#"
                            - text: .
                  - contentinfo [ref=f136e28]:
                    - generic [ref=f136e30]:
                      - generic [ref=f136e32]:
                        - text: "Ray ID:"
                        - code [ref=f136e33]: a6c5ef399f90cd01
                      - generic [ref=f136e34]:
                        - generic [ref=f136e35]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f136e36] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f136e38] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e598]:
                - main "35 Cityscape Common NE" [ref=f137e3]:
                  - generic [ref=f137e5]:
                    - heading "35 Cityscape Common NE" [level=1] [ref=f137e8]
                    - img [ref=f137e11]
                    - generic [ref=f137e15]:
                      - generic [ref=f137e16]: Powered by
                      - img "Matterport logo" [ref=f137e17]
              - iframe [ref=e603]
              - iframe [ref=e608]:
                - generic [active] [ref=f139e1]:
                  - main [ref=f139e2]:
                    - generic [ref=f139e3]:
                      - generic [ref=f139e4]:
                        - img "Icon for my.matterport.com" [ref=f139e5]
                        - heading "my.matterport.com" [level=1] [ref=f139e6]
                      - heading "Performing security verification" [level=2] [ref=f139e7]
                      - paragraph [ref=f139e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                      - alert [ref=f139e15]:
                        - generic [ref=f139e16]:
                          - heading "Why is this verification taking longer?" [level=2] [ref=f139e17]
                          - paragraph [ref=f139e18]: This verification can take longer due to an older computer or a slow internet connection.
                          - paragraph [ref=f139e19]: "What to do next:"
                          - list [ref=f139e20]:
                            - listitem [ref=f139e21]: Wait briefly. Refreshing the page will restart the security verification and may take longer.
                            - listitem [ref=f139e22]:
                              - text: If the verification still does not complete,
                              - generic [ref=f139e23] [cursor=pointer]: refresh this page
                              - text: .
                            - listitem [ref=f139e24]:
                              - text: If you are still stuck on this page after a page refresh, refer to Cloudflare’s
                              - generic [ref=f139e25] [cursor=pointer]: troubleshooting documentation
                              - text: for more help.
                          - paragraph [ref=f139e26]:
                            - text: If the problem persists, please submit a
                            - link "feedback report" [ref=f139e27] [cursor=pointer]:
                              - /url: "#"
                            - text: .
                  - contentinfo [ref=f139e28]:
                    - generic [ref=f139e30]:
                      - generic [ref=f139e32]:
                        - text: "Ray ID:"
                        - code [ref=f139e33]: a6c5ef399f97cd01
                      - generic [ref=f139e34]:
                        - generic [ref=f139e35]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f139e36] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f139e38] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e613]:
                - generic [active] [ref=f140e1]:
                  - main [ref=f140e2]:
                    - generic [ref=f140e3]:
                      - generic [ref=f140e4]:
                        - img "Icon for my.matterport.com" [ref=f140e5]
                        - heading "my.matterport.com" [level=1] [ref=f140e6]
                      - heading "Performing security verification" [level=2] [ref=f140e7]
                      - paragraph [ref=f140e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                      - alert [ref=f140e15]:
                        - generic [ref=f140e16]:
                          - heading "Why is this verification taking longer?" [level=2] [ref=f140e17]
                          - paragraph [ref=f140e18]: This verification can take longer due to an older computer or a slow internet connection.
                          - paragraph [ref=f140e19]: "What to do next:"
                          - list [ref=f140e20]:
                            - listitem [ref=f140e21]: Wait briefly. Refreshing the page will restart the security verification and may take longer.
                            - listitem [ref=f140e22]:
                              - text: If the verification still does not complete,
                              - generic [ref=f140e23] [cursor=pointer]: refresh this page
                              - text: .
                            - listitem [ref=f140e24]:
                              - text: If you are still stuck on this page after a page refresh, refer to Cloudflare’s
                              - generic [ref=f140e25] [cursor=pointer]: troubleshooting documentation
                              - text: for more help.
                          - paragraph [ref=f140e26]:
                            - text: If the problem persists, please submit a
                            - link "feedback report" [ref=f140e27] [cursor=pointer]:
                              - /url: "#"
                            - text: .
                  - contentinfo [ref=f140e28]:
                    - generic [ref=f140e30]:
                      - generic [ref=f140e32]:
                        - text: "Ray ID:"
                        - code [ref=f140e33]: a6c5ef399f9acd01
                      - generic [ref=f140e34]:
                        - generic [ref=f140e35]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f140e36] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f140e38] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e618]:
                - generic [active] [ref=f141e1]:
                  - main [ref=f141e2]:
                    - generic [ref=f141e3]:
                      - generic [ref=f141e4]:
                        - img "Icon for my.matterport.com" [ref=f141e5]
                        - heading "my.matterport.com" [level=1] [ref=f141e6]
                      - heading "Performing security verification" [level=2] [ref=f141e7]
                      - paragraph [ref=f141e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                      - alert [ref=f141e15]:
                        - generic [ref=f141e16]:
                          - heading "Why is this verification taking longer?" [level=2] [ref=f141e17]
                          - paragraph [ref=f141e18]: This verification can take longer due to an older computer or a slow internet connection.
                          - paragraph [ref=f141e19]: "What to do next:"
                          - list [ref=f141e20]:
                            - listitem [ref=f141e21]: Wait briefly. Refreshing the page will restart the security verification and may take longer.
                            - listitem [ref=f141e22]:
                              - text: If the verification still does not complete,
                              - generic [ref=f141e23] [cursor=pointer]: refresh this page
                              - text: .
                            - listitem [ref=f141e24]:
                              - text: If you are still stuck on this page after a page refresh, refer to Cloudflare’s
                              - generic [ref=f141e25] [cursor=pointer]: troubleshooting documentation
                              - text: for more help.
                          - paragraph [ref=f141e26]:
                            - text: If the problem persists, please submit a
                            - link "feedback report" [ref=f141e27] [cursor=pointer]:
                              - /url: "#"
                            - text: .
                  - contentinfo [ref=f141e28]:
                    - generic [ref=f141e30]:
                      - generic [ref=f141e32]:
                        - text: "Ray ID:"
                        - code [ref=f141e33]: a6c5ef399f9ccd01
                      - generic [ref=f141e34]:
                        - generic [ref=f141e35]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f141e36] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f141e38] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e623]
              - iframe [ref=e628]:
                - generic [active] [ref=f143e1]:
                  - main [ref=f143e2]:
                    - generic [ref=f143e3]:
                      - generic [ref=f143e4]:
                        - img "Icon for my.matterport.com" [ref=f143e5]
                        - heading "my.matterport.com" [level=1] [ref=f143e6]
                      - heading "Performing security verification" [level=2] [ref=f143e7]
                      - paragraph [ref=f143e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                      - alert [ref=f143e15]:
                        - generic [ref=f143e16]:
                          - heading "Why is this verification taking longer?" [level=2] [ref=f143e17]
                          - paragraph [ref=f143e18]: This verification can take longer due to an older computer or a slow internet connection.
                          - paragraph [ref=f143e19]: "What to do next:"
                          - list [ref=f143e20]:
                            - listitem [ref=f143e21]: Wait briefly. Refreshing the page will restart the security verification and may take longer.
                            - listitem [ref=f143e22]:
                              - text: If the verification still does not complete,
                              - generic [ref=f143e23] [cursor=pointer]: refresh this page
                              - text: .
                            - listitem [ref=f143e24]:
                              - text: If you are still stuck on this page after a page refresh, refer to Cloudflare’s
                              - generic [ref=f143e25] [cursor=pointer]: troubleshooting documentation
                              - text: for more help.
                          - paragraph [ref=f143e26]:
                            - text: If the problem persists, please submit a
                            - link "feedback report" [ref=f143e27] [cursor=pointer]:
                              - /url: "#"
                            - text: .
                  - contentinfo [ref=f143e28]:
                    - generic [ref=f143e30]:
                      - generic [ref=f143e32]:
                        - text: "Ray ID:"
                        - code [ref=f143e33]: a6c5ef399f9ecd01
                      - generic [ref=f143e34]:
                        - generic [ref=f143e35]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f143e36] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f143e38] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e633]
              - iframe [ref=e638]:
                - generic [ref=f145e3]:
                  - generic:
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - generic [ref=f145e7]: Norquay
                            - button [ref=f145e8] [cursor=pointer]:
                              - img [ref=f145e9]
                          - link [ref=f145e13] [cursor=pointer]:
                            - /url: https://goiguide.com/discover
                        - generic: 🕼
                      - generic:
                        - generic:
                          - generic:
                            - generic:
                              - generic:
                                - generic:
                                  - generic:
                                    - img
                            - generic:
                              - text: 🕼
                              - generic [ref=f145e16]:
                                - generic [ref=f145e18]:
                                  - generic [ref=f145e19]: Floor Plan
                                  - button "Download" [ref=f145e21] [cursor=pointer]:
                                    - img [ref=f145e23]
                                    - generic [ref=f145e26]: Download
                                    - img [ref=f145e28]
                                  - button "Close" [ref=f145e30] [cursor=pointer]:
                                    - img [ref=f145e32]
                                - button "1st Floor" [ref=f145e37] [cursor=pointer]:
                                  - generic [ref=f145e38]: 1st Floor
                                  - img [ref=f145e40]
              - iframe [ref=e643]:
                
              - iframe [ref=e648]
              - iframe [ref=e653]:
                - generic [ref=f148e3]:
                  - generic:
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - button [ref=f148e4] [cursor=pointer]:
                              - img [ref=f148e6]
                            - generic [ref=f148e11]: 637 Osborne Drive, Airdrie, AB
                            - button [ref=f148e12] [cursor=pointer]:
                              - img [ref=f148e13]
                          - link [ref=f148e17] [cursor=pointer]:
                            - /url: https://goiguide.com/discover
                        - generic: 🕼
                      - generic:
                        - generic:
                          - generic:
                            - generic:
                              - generic:
                                - generic:
                                  - generic:
                                    - img
                            - generic:
                              - text: 🕼
                              - generic [ref=f148e25]:
                                - generic [ref=f148e26]: Floor Plan
                                - button "Download" [ref=f148e28] [cursor=pointer]:
                                  - img [ref=f148e30]
                                  - generic [ref=f148e33]: Download
                                  - img [ref=f148e35]
                                - button "Close" [ref=f148e37] [cursor=pointer]:
                                  - img [ref=f148e39]
                    - text: 🕼 🕼 🖭 🖭
              - iframe [ref=e658]
              - iframe [ref=e663]:
                - generic [ref=f150e3]:
                  - generic:
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - button [ref=f150e4] [cursor=pointer]:
                              - img [ref=f150e6]
                            - generic [ref=f150e11]: Windsor Corner
                            - button [ref=f150e12] [cursor=pointer]:
                              - img [ref=f150e13]
                          - link [ref=f150e17] [cursor=pointer]:
                            - /url: https://goiguide.com/discover
                        - generic: 🕼
                      - generic:
                        - generic:
                          - generic:
                            - generic:
                              - generic:
                                - generic:
                                  - generic:
                                    - img
                            - generic:
                              - text: 🕼
                              - generic [ref=f150e25]:
                                - generic [ref=f150e26]: Floor Plan
                                - button "Download" [ref=f150e28] [cursor=pointer]:
                                  - img [ref=f150e30]
                                  - generic [ref=f150e33]: Download
                                  - img [ref=f150e35]
                                - button "Close" [ref=f150e37] [cursor=pointer]:
                                  - img [ref=f150e39]
                    - text: 🕼 🕼 🖭 🖭
              - iframe [ref=e668]
              - img [ref=e673]
              - img [ref=e678]
              - img [ref=e683]
              - img [ref=e688]
              - img [ref=e693]
              - img [ref=e698]
              - img [ref=e703]
              - img [ref=e708]
              - img [ref=e713]
              - img [ref=e718]
              - img [ref=e723]
              - img [ref=e728]
              - img [ref=e733]
              - iframe [ref=e738]:
                - img [ref=f152e1]
            - generic [ref=e740]: Yorkville Central Park Promotion Video
            - paragraph [ref=e742]:
              - generic [ref=e743]: Slide number
              - text: 1/48
        - generic [ref=e744]:
          - generic [ref=e745]:
            - text: "Transcript:"
            - 'link "Yorkville Central Park: Grand Opening Event (.txt file) Download transcript" [ref=e746]':
              - /url: blob:https://mattamyhomes.com/514523ff-44ef-464f-b01b-5a5124995950
              - text: "Yorkville Central Park: Grand Opening Event (.txt file)"
          - generic [ref=e747]:
            - text: "Transcript:"
            - link "Yorkville in Calgary Alberta (.txt file) Download transcript" [ref=e748]:
              - /url: blob:https://mattamyhomes.com/cc18141a-4cfb-4da4-aacb-bda0dea08968
              - text: Yorkville in Calgary Alberta (.txt file)
          - generic [ref=e749]:
            - text: "Transcript:"
            - link "The Mattamy/Rotary Greenway (.txt file) Download transcript" [ref=e750]:
              - /url: blob:https://mattamyhomes.com/90839e05-d3b2-4c01-be51-4494647be9ca
              - text: The Mattamy/Rotary Greenway (.txt file)
      - generic [ref=e753]:
        - heading "Conveniently located to fit your needs" [level=2] [ref=e754]
        - button "What's Nearby dropdown list" [ref=e759] [cursor=pointer]:
          - generic [ref=e761]: What's Nearby
          - img [ref=e763]
        - generic [ref=e767]:
          - generic [ref=e772]:
            - button "+" [ref=e773] [cursor=pointer]
            - button "-" [ref=e774] [cursor=pointer]
          - generic [ref=e775]:
            - button "Move map up" [ref=e777] [cursor=pointer]:
              - img [ref=e778]
            - button "Move map left" [ref=e781] [cursor=pointer]:
              - img [ref=e782]
            - button "Reset map" [ref=e784] [cursor=pointer]:
              - img [ref=e785]
            - button "Move map right" [ref=e788] [cursor=pointer]:
              - img [ref=e789]
            - button "Move map down" [ref=e792] [cursor=pointer]:
              - img [ref=e793]
      - generic [ref=e797]:
        - heading "Explore the community" [level=2] [ref=e798]
        - generic [ref=e799]: Take a closer look at the community sitemap and get familiar with our available offerings.
        - button "VIEW SITEMAP" [ref=e800] [cursor=pointer]:
          - generic [ref=e801]: VIEW SITEMAP
      - generic [ref=e805]:
        - img "View of Calgary by the water with high-rise buildings and a bridge" [ref=e811]
        - generic [ref=e816]:
          - heading "Mattamy Homes in Calgary" [level=2] [ref=e817]
          - generic [ref=e818]: Experience vibrancy, rich culture and inspiring landscapes at the foothills of Canada's Rocky Mountains.
          - link "Learn More About Living in Calgary" [ref=e820] [cursor=pointer]:
            - /url: /alberta/calgary
            - generic [ref=e821]: Learn More About Living in Calgary
      - button "View promotions" [ref=e823] [cursor=pointer]:
        - generic [ref=e824]: View promotions
        - img [ref=e825]
      - generic [ref=e829] [cursor=pointer]:
        - button "New home rebates available!" [ref=e830]:
          - generic [ref=e832]:
            - img "Click Here New home rebates available!" [ref=e835]
            - generic [ref=e838]: click here
        - generic [ref=e839]: "1"
        - img [ref=e841]
    - contentinfo "footer" [ref=e843]:
      - generic [ref=e845]:
        - generic [ref=e846]:
          - generic [ref=e847]:
            - heading "Explore" [level=2] [ref=e848]
            - list [ref=e850]:
              - listitem [ref=e851]:
                - link "Mattamy Homes USA" [ref=e852]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e853]:
                - link "Mattamy Homes Canada" [ref=e854]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e855]:
                - link "Design Studio" [ref=e856]:
                  - /url: /design-studio
              - listitem [ref=e857]:
                - link "Customer Care" [ref=e858]:
                  - /url: /customer-care
          - generic [ref=e860]:
            - heading "About Mattamy" [level=2] [ref=e861]
            - list [ref=e863]:
              - listitem [ref=e864]:
                - link "About Us" [ref=e865]:
                  - /url: /about/about-mattamy
              - listitem [ref=e866]:
                - link "Contact Us" [ref=e867]:
                  - /url: /contact
              - listitem [ref=e868]:
                - link "Careers" [ref=e869]:
                  - /url: /about/careers
              - listitem [ref=e870]:
                - link "Media and Investor Relations" [ref=e871]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e873]:
            - heading "Connect With Us" [level=2] [ref=e874]
            - generic [ref=e876]:
              - link "Facebook (opens in a new tab)" [ref=e877]:
                - /url: fb://profile/MattamyHomes
                - img [ref=e878]
              - link "Instagram (opens in a new tab)" [ref=e880]:
                - /url: instagram://user?username=mattamyhomes
                - img [ref=e881]
              - link "Youtube (opens in a new tab)" [ref=e883]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e884]
              - link "Pinterest (opens in a new tab)" [ref=e886]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e887]
              - link "Linkedin (opens in a new tab)" [ref=e889]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e890]
        - generic [ref=e893]:
          - paragraph [ref=e894]:
            - link "Accessibility" [ref=e895]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e896]: "|"
            - button "Cookie Settings" [ref=e897] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e898]: "|"
            - link "Legal Disclaimers" [ref=e899]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e900]: "|"
            - link "Privacy Notice" [ref=e901]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e902]: "|"
            - link "Terms and Conditions" [ref=e903]:
              - /url: /terms-and-conditions
          - paragraph [ref=e904]: ©2026 Mattamy Homes
  - generic:
    - iframe
```

# Test source

```ts
  8   |   // Community page
  9   |   | 'community.availableHomesSection'
  10  |   | 'community.mapSection'
  11  |   | 'community.contactSection'
  12  |   | 'community.hoursCta'
  13  |   | 'community.directionsCta'
  14  |   | 'community.scheduleAppointmentCta'
  15  |   // Market page
  16  |   | 'market.communitySection'
  17  |   | 'market.discoverOurHomesSection'
  18  |   // QMI page
  19  |   | 'qmi.salesOfficeSection'
  20  |   | 'qmi.salesOfficeMapLink'
  21  |   | 'qmi.relatedQmiSection'
  22  |   // Plan / condo plan
  23  |   | 'plan.mediaGallery'
  24  |   | 'condoPlan.showMoreFloorplans'
  25  |   // Condo community
  26  |   | 'condoCommunity.availableFloorplansSection'
  27  |   | 'condoCommunity.galleryModal'
  28  |   | 'condoCommunity.galleryModalMedia'
  29  |   | 'condoCommunity.inPageGalleryMedia'
  30  |   // MPC
  31  |   | 'mpc.imageGallery'
  32  |   | 'mpc.galleryModalMedia'
  33  |   // About Us
  34  |   | 'about.showMore'
  35  |   | 'about.investorForm'
  36  |   // Promo page
  37  |   | 'promo.leadForm';
  38  | 
  39  | type OptionalFeatureRules = Partial<Record<LocationKey, readonly FeatureKey[]>>;
  40  | 
  41  | /** Features that genuinely do not exist for a country, in every environment. */
  42  | const OPTIONAL_BY_LOCATION: OptionalFeatureRules = {
  43  |   // Not every promotion has a lead form; the related QMI section only renders
  44  |   // when nearby inventory exists.
  45  |   USA: ['promo.leadForm', 'qmi.relatedQmiSection'],
  46  |   CAN: [
  47  |     'promo.leadForm',
  48  |     'qmi.relatedQmiSection',
  49  |     // Canadian community pages have no appointment scheduling at all.
  50  |     'community.scheduleAppointmentCta',
  51  |     // Condo plan pages link to search via "View all" instead of expanding.
  52  |     'condoPlan.showMoreFloorplans',
  53  |   ],
  54  | };
  55  | 
  56  | /** Per-environment exceptions, for content that only exists on one environment. */
  57  | const OPTIONAL_BY_ENVIRONMENT: Partial<Record<string, OptionalFeatureRules>> = {
  58  |   // PROD: { USA: ['market.discoverOurHomesSection'] },
  59  | };
  60  | 
  61  | /** True when this feature is allowed to be missing for the location being run. */
  62  | export function isFeatureOptional(feature: FeatureKey, location: LocationKey): boolean {
  63  |   const { envName } = getEnvConfig();
  64  | 
  65  |   if (OPTIONAL_BY_ENVIRONMENT[envName]?.[location]?.includes(feature)) {
  66  |     return true;
  67  |   }
  68  | 
  69  |   return OPTIONAL_BY_LOCATION[location]?.includes(feature) ?? false;
  70  | }
  71  | 
  72  | /** Failure text naming the key and file to edit if the absence is real. */
  73  | export function buildMissingFeatureMessage(
  74  |   feature: FeatureKey,
  75  |   description: string,
  76  |   location: LocationKey,
  77  |   pageUrl: string,
  78  | ): string {
  79  |   return [
  80  |     `${description} was not found on ${pageUrl}.`,
  81  |     '',
  82  |     `This is treated as a failure because "${feature}" is not declared optional for ${location}.`,
  83  |     'If this feature genuinely does not exist there, add it to OPTIONAL_BY_LOCATION in',
  84  |     `config/features/featureExpectations.ts under "${location}". Otherwise the locator or the`,
  85  |     'page itself is broken - which is exactly what this assertion exists to surface.',
  86  |   ].join('\n');
  87  | }
  88  | 
  89  | /** Returns the value if present, null if declared optional, and throws if required and missing. */
  90  | export function resolveFeature<T>(
  91  |   value: T | null | undefined,
  92  |   feature: FeatureKey,
  93  |   description: string,
  94  |   location: LocationKey,
  95  |   pageUrl: string,
  96  | ): { value: T; skipMessage?: undefined } | { value: null; skipMessage: string } {
  97  |   if (value) {
  98  |     return { value };
  99  |   }
  100 | 
  101 |   if (isFeatureOptional(feature, location)) {
  102 |     return {
  103 |       value: null,
  104 |       skipMessage: `${description} not present (declared optional for ${location})`,
  105 |     };
  106 |   }
  107 | 
> 108 |   throw new Error(buildMissingFeatureMessage(feature, description, location, pageUrl));
      |         ^ Error: Map section was not found on https://mattamyhomes.com/alberta/calgary/calgary/yorkville.
  109 | }
  110 | 
```