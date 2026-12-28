# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: communityPage.spec.ts >> Community Detail - Yorkville >> Navigation Validation >> @smoke @regression | CAN | Validate plans navigation
- Location: tests/communityPage.spec.ts:76:9

# Error details

```
TimeoutError: locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('#availablehomes').locator('a[href="/alberta/calgary/calgary/yorkville/brooke"]').filter({ visible: true }).first()
    - locator resolved to <a class="flex flex-col w-auto" href="/alberta/calgary/calgary/yorkville/brooke">…</a>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">…</div> from <div aria-hidden="false" id="detailsBlockBar" class="fixed w-screen top-0 z-30 bg-white shadow-md px-5 pt-5 pb-3 lg:px-15 lg:py-4 lg:px-16">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <button role="link" tabindex="-1" aria-label="Navigate to Top." id="ScrollToTopNavigationButton" class="IconButton__Button-sc-9hv72t-0 bOTdW rounded-full flex justify-center items-center bg-white text-action-blue absolute left-0 bottom-0 mx-4 h-14-mattamy w-14-mattamy mb-4">…</button> from <div tabindex="-1" class="ScrollToTopButton__StyledTopButton-sc-1rwwthi-0 fAbixT w-full h-auto flex flex-col bottom-0 fixed px-4">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">…</div> from <div aria-hidden="false" id="detailsBlockBar" class="fixed w-screen top-0 z-30 bg-white shadow-md px-5 pt-5 pb-3 lg:px-15 lg:py-4 lg:px-16">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 100ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <span class="richtext">…</span> from <div id="national-notification-banner">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 100ms
    - found locator('#iAtlasChat:visible').first(), intercepting action to run the handler
    - locator handler has finished
    - interception handler has finished, continuing
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <span class="richtext">…</span> from <div id="national-notification-banner">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <button role="link" tabindex="-1" aria-label="Navigate to Top." id="ScrollToTopNavigationButton" class="IconButton__Button-sc-9hv72t-0 bOTdW rounded-full flex justify-center items-center bg-white text-action-blue absolute left-0 bottom-0 mx-4 h-14-mattamy w-14-mattamy mb-4">…</button> from <div tabindex="-1" class="ScrollToTopButton__StyledTopButton-sc-1rwwthi-0 fAbixT w-full h-auto flex flex-col bottom-0 fixed px-4">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">…</div> from <div aria-hidden="false" id="detailsBlockBar" class="fixed w-screen top-0 z-30 bg-white shadow-md px-5 pt-5 pb-3 lg:px-15 lg:py-4 lg:px-16">…</div> subtree intercepts pointer events
  2 × retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="richtext">…</span> from <div id="national-notification-banner">…</div> subtree intercepts pointer events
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
                - main "145 Carrington Circle NW" [ref=f134e3]:
                  - generic "145 Carrington Circle NW" [ref=f134e5]
                  - generic [ref=f134e6] [cursor=pointer]:
                    - heading "145 Carrington Circle NW" [level=1] [ref=f134e9]
                    - generic [ref=f134e11]:
                      - img [ref=f134e12]
                      - button "Play" [ref=f134e15]:
                        - img [ref=f134e16]
                    - generic [ref=f134e18]:
                      - generic [ref=f134e19]: Powered by
                      - img "Matterport logo." [ref=f134e20]
              - iframe [ref=e588]:
                - generic [ref=f135e3] [cursor=pointer]:
                  - img [ref=f135e4]
                  - generic [ref=f135e5]:
                    - generic [ref=f135e6]: CLICK TO EXPLORE
                    - generic [ref=f135e7]:
                      - img [ref=f135e8]
                      - img [ref=f135e9]
              - iframe [ref=e593]:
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
                        - code [ref=f136e18]: a71125d9ba58b12d
                      - generic [ref=f136e19]:
                        - generic [ref=f136e20]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f136e21] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f136e23] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e598]:
                - generic [active] [ref=f137e1]:
                  - main [ref=f137e2]:
                    - generic [ref=f137e3]:
                      - generic [ref=f137e4]:
                        - img "Icon for my.matterport.com" [ref=f137e5]
                        - heading "my.matterport.com" [level=1] [ref=f137e6]
                      - heading "Performing security verification" [level=2] [ref=f137e7]
                      - paragraph [ref=f137e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                  - contentinfo [ref=f137e13]:
                    - generic [ref=f137e15]:
                      - generic [ref=f137e17]:
                        - text: "Ray ID:"
                        - code [ref=f137e18]: a71125d9ba5eb12d
                      - generic [ref=f137e19]:
                        - generic [ref=f137e20]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f137e21] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f137e23] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e603]:
                - generic [ref=f138e3] [cursor=pointer]:
                  - img [ref=f138e4]
                  - generic [ref=f138e5]:
                    - generic [ref=f138e6]: CLICK TO EXPLORE
                    - generic [ref=f138e7]:
                      - img [ref=f138e8]
                      - img [ref=f138e9]
              - iframe [ref=e608]:
                - generic [active] [ref=f139e1]:
                  - main [ref=f139e2]:
                    - generic [ref=f139e3]:
                      - generic [ref=f139e4]:
                        - img "Icon for my.matterport.com" [ref=f139e5]
                        - heading "my.matterport.com" [level=1] [ref=f139e6]
                      - heading "Performing security verification" [level=2] [ref=f139e7]
                      - paragraph [ref=f139e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                  - contentinfo [ref=f139e13]:
                    - generic [ref=f139e15]:
                      - generic [ref=f139e17]:
                        - text: "Ray ID:"
                        - code [ref=f139e18]: a71125d9ba61b12d
                      - generic [ref=f139e19]:
                        - generic [ref=f139e20]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f139e21] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f139e23] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e613]:
                - main "135 Carrington Circle NW" [ref=f140e3]:
                  - generic "135 Carrington Circle NW" [ref=f140e5]
                  - generic [ref=f140e6] [cursor=pointer]:
                    - heading "135 Carrington Circle NW" [level=1] [ref=f140e9]
                    - generic [ref=f140e11]:
                      - img [ref=f140e12]
                      - button "Play" [ref=f140e15]:
                        - img [ref=f140e16]
                    - generic [ref=f140e18]:
                      - generic [ref=f140e19]: Powered by
                      - img "Matterport logo." [ref=f140e20]
              - iframe [ref=e618]:
                - generic [active] [ref=f141e1]:
                  - main [ref=f141e2]:
                    - generic [ref=f141e3]:
                      - generic [ref=f141e4]:
                        - img "Icon for my.matterport.com" [ref=f141e5]
                        - heading "my.matterport.com" [level=1] [ref=f141e6]
                      - heading "Performing security verification" [level=2] [ref=f141e7]
                      - paragraph [ref=f141e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                  - contentinfo [ref=f141e13]:
                    - generic [ref=f141e15]:
                      - generic [ref=f141e17]:
                        - text: "Ray ID:"
                        - code [ref=f141e18]: a71125d9ba66b12d
                      - generic [ref=f141e19]:
                        - generic [ref=f141e20]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f141e21] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f141e23] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e623]:
                - generic [ref=f142e3] [cursor=pointer]:
                  - img [ref=f142e4]
                  - generic [ref=f142e5]:
                    - generic [ref=f142e6]: CLICK TO EXPLORE
                    - generic [ref=f142e7]:
                      - img [ref=f142e8]
                      - img [ref=f142e9]
              - iframe [ref=e628]:
                - generic [active] [ref=f143e1]:
                  - main [ref=f143e2]:
                    - generic [ref=f143e3]:
                      - generic [ref=f143e4]:
                        - img "Icon for my.matterport.com" [ref=f143e5]
                        - heading "my.matterport.com" [level=1] [ref=f143e6]
                      - heading "Performing security verification" [level=2] [ref=f143e7]
                      - paragraph [ref=f143e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
                  - contentinfo [ref=f143e13]:
                    - generic [ref=f143e15]:
                      - generic [ref=f143e17]:
                        - text: "Ray ID:"
                        - code [ref=f143e18]: a71125d9ba6bb12d
                      - generic [ref=f143e19]:
                        - generic [ref=f143e20]:
                          - text: Performance and Security by
                          - link "Cloudflare, opens in a new tab" [ref=f143e21] [cursor=pointer]:
                            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
                            - text: Cloudflare
                        - link "Privacy, opens in a new tab" [ref=f143e23] [cursor=pointer]:
                          - /url: https://www.cloudflare.com/privacypolicy/
                          - text: Privacy
              - iframe [ref=e633]:
                - generic [ref=f144e3] [cursor=pointer]:
                  - img [ref=f144e4]
                  - generic [ref=f144e5]:
                    - generic [ref=f144e6]: CLICK TO EXPLORE
                    - generic [ref=f144e7]:
                      - img [ref=f144e8]
                      - img [ref=f144e9]
              - iframe [ref=e638]:
                - generic [ref=f145e3] [cursor=pointer]:
                  - img [ref=f145e4]
                  - generic [ref=f145e5]:
                    - generic [ref=f145e6]: CLICK TO EXPLORE
                    - generic [ref=f145e7]:
                      - img [ref=f145e8]
                      - img [ref=f145e9]
              - iframe [ref=e643]:
                - generic [ref=f146e14]:
                  - generic [ref=f146e43]: LIVING ROOM
                  - generic [ref=f146e51]: Finch
                  - generic [ref=f146e56]:
                    - generic [ref=f146e61]:
                      - img
                    - generic [ref=f146e66]:
                      - img
                    - generic [ref=f146e71]:
                      - img
                  - generic [ref=f146e89]:
                    - generic [ref=f146e92]: Disclaimer
                    - paragraph [ref=f146e93]
                    - generic [ref=f146e95]: All illustrations are artist’s concept. Specifications, terms, and conditions are subject to change without notice.
              - iframe [ref=e648]:
                - generic [ref=f147e3] [cursor=pointer]:
                  - img [ref=f147e4]
                  - generic [ref=f147e5]:
                    - generic [ref=f147e6]: CLICK TO EXPLORE
                    - generic [ref=f147e7]:
                      - img [ref=f147e8]
                      - img [ref=f147e9]
              - iframe [ref=e653]:
                - generic [ref=f148e3] [cursor=pointer]:
                  - img [ref=f148e4]
                  - generic [ref=f148e5]:
                    - generic [ref=f148e6]: CLICK TO EXPLORE
                    - generic [ref=f148e7]:
                      - img [ref=f148e8]
                      - img [ref=f148e9]
              - iframe [ref=e658]:
                - generic [ref=f149e3] [cursor=pointer]:
                  - img [ref=f149e4]
                  - generic [ref=f149e5]:
                    - generic [ref=f149e6]: CLICK TO EXPLORE
                    - generic [ref=f149e7]:
                      - img [ref=f149e8]
                      - img [ref=f149e9]
              - iframe [ref=e663]:
                - generic [ref=f150e3] [cursor=pointer]:
                  - img [ref=f150e4]
                  - generic [ref=f150e5]:
                    - generic [ref=f150e6]: CLICK TO EXPLORE
                    - generic [ref=f150e7]:
                      - img [ref=f150e8]
                      - img [ref=f150e9]
              - iframe [ref=e668]:
                - generic [ref=f151e3] [cursor=pointer]:
                  - img [ref=f151e4]
                  - generic [ref=f151e5]:
                    - generic [ref=f151e6]: CLICK TO EXPLORE
                    - generic [ref=f151e7]:
                      - img [ref=f151e8]
                      - img [ref=f151e9]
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
              - /url: blob:https://mattamyhomes.com/8468a4dc-128a-453e-9dc3-e9db19fed889
              - text: "Yorkville Central Park: Grand Opening Event (.txt file)"
          - generic [ref=e747]:
            - text: "Transcript:"
            - link "Yorkville in Calgary Alberta (.txt file) Download transcript" [ref=e748]:
              - /url: blob:https://mattamyhomes.com/e702b35e-4120-4d3d-add6-55ed9f11caef
              - text: Yorkville in Calgary Alberta (.txt file)
          - generic [ref=e749]:
            - text: "Transcript:"
            - link "The Mattamy/Rotary Greenway (.txt file) Download transcript" [ref=e750]:
              - /url: blob:https://mattamyhomes.com/7d3973fa-3412-4010-90a2-28742de9243e
              - text: The Mattamy/Rotary Greenway (.txt file)
      - generic [ref=e753]:
        - heading "Conveniently located to fit your needs" [level=2] [ref=e754]
        - button "What's Nearby dropdown list" [ref=e759] [cursor=pointer]:
          - generic [ref=e761]: What's Nearby
          - img [ref=e763]
        - generic [ref=e767]:
          - generic [ref=e773]:
            - button "+" [ref=e774] [cursor=pointer]
            - button "-" [ref=e775] [cursor=pointer]
          - generic [ref=e776]:
            - button "Move map up" [ref=e778] [cursor=pointer]:
              - img [ref=e779]
            - button "Move map left" [ref=e782] [cursor=pointer]:
              - img [ref=e783]
            - button "Reset map" [ref=e785] [cursor=pointer]:
              - img [ref=e786]
            - button "Move map right" [ref=e789] [cursor=pointer]:
              - img [ref=e790]
            - button "Move map down" [ref=e793] [cursor=pointer]:
              - img [ref=e794]
      - generic [ref=e798]:
        - heading "Explore the community" [level=2] [ref=e799]
        - generic [ref=e800]: Take a closer look at the community sitemap and get familiar with our available offerings.
        - button "VIEW SITEMAP" [ref=e801] [cursor=pointer]:
          - generic [ref=e802]: VIEW SITEMAP
      - generic [ref=e806]:
        - img "View of Calgary by the water with high-rise buildings and a bridge" [ref=e812]
        - generic [ref=e817]:
          - heading "Mattamy Homes in Calgary" [level=2] [ref=e818]
          - generic [ref=e819]: Experience vibrancy, rich culture and inspiring landscapes at the foothills of Canada's Rocky Mountains.
          - link "Learn More About Living in Calgary" [ref=e821] [cursor=pointer]:
            - /url: /alberta/calgary
            - generic [ref=e822]: Learn More About Living in Calgary
      - button "View promotions" [ref=e824] [cursor=pointer]:
        - generic [ref=e825]: View promotions
        - img [ref=e826]
      - generic [ref=e830] [cursor=pointer]:
        - button "New home rebates available!" [ref=e831]:
          - generic [ref=e833]:
            - img "Click Here New home rebates available!" [ref=e836]
            - generic [ref=e839]: click here
        - generic [ref=e840]: "1"
        - img [ref=e842]
    - contentinfo "footer" [ref=e844]:
      - generic [ref=e846]:
        - generic [ref=e847]:
          - generic [ref=e848]:
            - heading "Explore" [level=2] [ref=e849]
            - list [ref=e851]:
              - listitem [ref=e852]:
                - link "Mattamy Homes USA" [ref=e853]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e854]:
                - link "Mattamy Homes Canada" [ref=e855]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e856]:
                - link "Design Studio" [ref=e857]:
                  - /url: /design-studio
              - listitem [ref=e858]:
                - link "Customer Care" [ref=e859]:
                  - /url: /customer-care
          - generic [ref=e861]:
            - heading "About Mattamy" [level=2] [ref=e862]
            - list [ref=e864]:
              - listitem [ref=e865]:
                - link "About Us" [ref=e866]:
                  - /url: /about/about-mattamy
              - listitem [ref=e867]:
                - link "Contact Us" [ref=e868]:
                  - /url: /contact
              - listitem [ref=e869]:
                - link "Careers" [ref=e870]:
                  - /url: /about/careers
              - listitem [ref=e871]:
                - link "Media and Investor Relations" [ref=e872]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e874]:
            - heading "Connect With Us" [level=2] [ref=e875]
            - generic [ref=e877]:
              - link "Facebook (opens in a new tab)" [ref=e878]:
                - /url: fb://profile/MattamyHomes
                - img [ref=e879]
              - link "Instagram (opens in a new tab)" [ref=e881]:
                - /url: instagram://user?username=mattamyhomes
                - img [ref=e882]
              - link "Youtube (opens in a new tab)" [ref=e884]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e885]
              - link "Pinterest (opens in a new tab)" [ref=e887]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e888]
              - link "Linkedin (opens in a new tab)" [ref=e890]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e891]
        - generic [ref=e894]:
          - paragraph [ref=e895]:
            - link "Accessibility" [ref=e896]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e897]: "|"
            - button "Cookie Settings" [ref=e898] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e899]: "|"
            - link "Legal Disclaimers" [ref=e900]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e901]: "|"
            - link "Privacy Notice" [ref=e902]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e903]: "|"
            - link "Terms and Conditions" [ref=e904]:
              - /url: /terms-and-conditions
          - paragraph [ref=e905]: ©2026 Mattamy Homes
```

# Test source

```ts
  338 |     });
  339 |   }
  340 |   /** Checks one core section. A missing section fails unless it is declared optional. */
  341 |   private async verifySection(locator: Locator, name: string, feature: FeatureKey): Promise<void> {
  342 |     if (
  343 |       !(await this.isFeaturePresent(locator, feature, `${name} section`, { state: 'attached' }))
  344 |     ) {
  345 |       return;
  346 |     }
  347 | 
  348 |     const section = locator.first();
  349 |     await section.scrollIntoViewIfNeeded();
  350 | 
  351 |     await this.waitForPageReady();
  352 | 
  353 |     await expect(section, `${name} section not visible`).toBeVisible({ timeout: 5000 });
  354 |   }
  355 | 
  356 |   // ALL NAV LINK VALIDATION
  357 | 
  358 |   /** Checks every in-page navigation link points somewhere real. */
  359 |   async verifyAllNavigationLinks(): Promise<void> {
  360 |     await this.step('Verify all navigation links have href', async () => {
  361 |       const linkCount = await this.navLinks.count();
  362 |       let validatedLinks = 0;
  363 | 
  364 |       for (let i = 0; i < linkCount; i++) {
  365 |         const link = this.navLinks.nth(i);
  366 |         const href = await link.getAttribute('href');
  367 | 
  368 |         if (!href || href.startsWith('#') || href.includes('mailto')) {
  369 |           continue;
  370 |         }
  371 | 
  372 |         expect(href).toBeTruthy();
  373 |         validatedLinks++;
  374 | 
  375 |         await this.reportValue(`Nav link ${validatedLinks}`, this.buildFullUrl(href));
  376 |       }
  377 | 
  378 |       await this.reportValue(`Validated ${validatedLinks} navigation link(s)`);
  379 |     });
  380 |   }
  381 | 
  382 |   // HOME TYPE TABS
  383 | 
  384 |   /** Checks the Quick Move-In Homes / Floorplans tabs match what the community has for sale. */
  385 |   async verifyHomeTypeTabsMatchInventory(): Promise<void> {
  386 |     await this.step('Verify Quick Move-In Homes / Floorplans tabs match inventory', async () => {
  387 |       await this.homeTypeTabs.verifyTabsMatchInventory();
  388 |     });
  389 |   }
  390 | 
  391 |   // AVAILABLE HOMES NAVIGATION
  392 | 
  393 |   /** Checks the first visible quick move-in card opens its home page. */
  394 |   async verifyAvailableHomesNavigation(): Promise<void> {
  395 |     await this.step('Verify available homes navigation', async () => {
  396 |       // No quick move-in homes is checked by verifyHomeTypeTabsMatchInventory.
  397 |       if (!(await this.homeTypeTabs.showQuickMoveIns())) {
  398 |         return;
  399 |       }
  400 | 
  401 |       await this.openFirstVisibleCard('qmi', 'QMI link');
  402 |     });
  403 |   }
  404 | 
  405 |   // PLAN NAVIGATION
  406 | 
  407 |   /** Checks the first visible floorplan card opens its plan page. */
  408 |   async verifyPlansNavigation(): Promise<void> {
  409 |     await this.step('Verify plans navigation', async () => {
  410 |       // No inventory at all is checked by verifyHomeTypeTabsMatchInventory.
  411 |       if (!(await this.homeTypeTabs.showFloorplans())) {
  412 |         return;
  413 |       }
  414 | 
  415 |       await this.openFirstVisibleCard('floorplans', 'Plan link');
  416 |     });
  417 |   }
  418 | 
  419 |   /** Opens the first visible card of one home type, checks where it lands, then comes back. */
  420 |   private async openFirstVisibleCard(type: 'qmi' | 'floorplans', label: string): Promise<void> {
  421 |     // Hidden tabs and carousel slides keep their cards in the DOM, so pick a visible one.
  422 |     let href: string | undefined;
  423 |     await expect
  424 |       .poll(async () => (href = (await this.homeTypeTabs.visibleCardHrefs(type))[0]), {
  425 |         message: `No visible ${type === 'qmi' ? 'quick move-in' : 'floorplan'} card on the community page`,
  426 |         timeout: 10000,
  427 |       })
  428 |       .toBeTruthy();
  429 | 
  430 |     const cardLink = this.availableHomesSection
  431 |       .locator(`a[href="${href}"]`)
  432 |       .filter({ visible: true })
  433 |       .first();
  434 |     await this.reportValue(label, this.buildFullUrl(href!));
  435 | 
  436 |     // On a phone the card otherwise ends up under the pinned banners or sticky bars.
  437 |     await scrollToUncoveredSpot(cardLink);
> 438 |     await cardLink.click();
      |                    ^ TimeoutError: locator.click: Timeout 30000ms exceeded.
  439 | 
  440 |     // The client-side route change only commits the URL once the next page's data has loaded,
  441 |     // which on a busy mobile run can take longer than the default assertion timeout.
  442 |     await expect(this.page).toHaveURL(new RegExp(`${escapeRegex(href!)}/?$`, 'i'), {
  443 |       timeout: 60_000,
  444 |     });
  445 | 
  446 |     await this.page.goBack();
  447 |     await this.waitForPageReady();
  448 |   }
  449 | 
  450 |   // INTERACTIVE FEATURES
  451 | 
  452 |   /** The In-Person / Virtual buttons under the "Schedule an appointment" heading. */
  453 |   private get appointmentModeButtons(): Locator {
  454 |     return this.page
  455 |       .getByRole('heading', { name: /^Schedule an appointment$/i })
  456 |       .locator('xpath=ancestor::*[.//button[@aria-haspopup="dialog"]][1]')
  457 |       .getByRole('button', { name: /^(?:In-Person|Virtual)$/i });
  458 |   }
  459 | 
  460 |   /** The Calendly booking dialog the appointment buttons open. */
  461 |   private get bookingCalendarDialog(): Locator {
  462 |     return this.page.getByRole('dialog', { name: /Calendly scheduling page/i });
  463 |   }
  464 | 
  465 |   /** Opens each appointment mode's booking calendar and closes it again, without booking. */
  466 |   async verifyAppointmentScheduler(): Promise<void> {
  467 |     await this.step('Verify appointment scheduler opens the booking calendar', async () => {
  468 |       const modes = this.appointmentModeButtons;
  469 | 
  470 |       if (
  471 |         !(await this.isFeaturePresent(
  472 |           modes,
  473 |           'community.appointmentScheduler',
  474 |           'Appointment scheduler (In-Person / Virtual)',
  475 |         ))
  476 |       ) {
  477 |         return;
  478 |       }
  479 | 
  480 |       const count = await modes.count();
  481 | 
  482 |       for (let index = 0; index < count; index++) {
  483 |         const mode = modes.nth(index);
  484 |         const label = (await mode.innerText()).trim();
  485 |         const dialog = this.bookingCalendarDialog;
  486 |         const calendar = dialog.locator('iframe');
  487 | 
  488 |         // A lingering cookie banner trips the consent handler, whose Escape fights the popup's Close.
  489 |         await this.acceptCookiesIfPresent();
  490 |         await this.scrollIntoCenter(mode);
  491 |         await mode.click();
  492 | 
  493 |         await expect(dialog, `${label} should open the booking calendar`).toBeVisible({
  494 |           timeout: 15_000,
  495 |         });
  496 |         await expect(calendar, `${label} calendar should come from Calendly`).toHaveAttribute(
  497 |           'src',
  498 |           /^https:\/\/calendly\.com\//i,
  499 |         );
  500 |         // By heading role: Calendly also renders the phrase in a hidden alternate layout.
  501 |         await expect(
  502 |           calendar
  503 |             .contentFrame()
  504 |             .getByRole('heading', { name: /^Select a Date/i })
  505 |             .filter({ visible: true }),
  506 |           `${label} calendar should offer dates to pick`,
  507 |         ).toBeVisible({ timeout: 30_000 });
  508 |         await this.reportValue(`${label} booking calendar`, await calendar.getAttribute('src'));
  509 | 
  510 |         // Opened and closed only: choosing a slot would book a real appointment.
  511 |         await dialog.getByRole('button', { name: 'Close' }).click();
  512 |         await expect(dialog, `${label} booking calendar should close`).toBeHidden({
  513 |           timeout: 10_000,
  514 |         });
  515 |       }
  516 |     });
  517 |   }
  518 | 
  519 |   /** Checks each Community Gallery / plan tab shows photos and the carousel steps forward. */
  520 |   async verifyGalleryTabs(): Promise<void> {
  521 |     await this.step('Verify community gallery tabs', async () => {
  522 |       if (
  523 |         await this.isFeaturePresent(
  524 |           this.mediaGallery.galleryTabs,
  525 |           'community.galleryTabs',
  526 |           'Community gallery tabs',
  527 |         )
  528 |       ) {
  529 |         await this.mediaGallery.verifyGalleryTabs();
  530 |       }
  531 |     });
  532 |   }
  533 | 
  534 |   /** Checks the Videos / 360 Tours / Photos tabs each show their kind of media. */
  535 |   async verifyMediaTypeTabs(): Promise<void> {
  536 |     await this.step('Verify community media type tabs', async () => {
  537 |       if (
  538 |         await this.isFeaturePresent(
```