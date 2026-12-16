# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QMIPage.spec.ts >> QMI Detail Page Tests - CAN >> Hero & Overview >> @smoke @regression | CAN | Validate QMI hero content and URL
- Location: tests/QMIPage.spec.ts:37:9

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('//div[@id=\'detailsBlockBar\']/following-sibling::div[1]').getByRole('heading', { level: 1 })
Expected pattern: /14 Yorkville Drive SW/i
Received string:  "Brinkley II"
Timeout: 15000ms

Call log:
  - Expect "toContainText" with timeout 15000ms
  - waiting for locator('//div[@id=\'detailsBlockBar\']/following-sibling::div[1]').getByRole('heading', { level: 1 })
    2 × locator resolved to <h1 class="TitleDetailsBlock__Heading-sc-1rr2dxz-1 cZsLzR flex text-3xl font-bold font-trade-gothic-20 leading-tiny mt-1 text-mattamy-blue ">…</h1>
      - unexpected value "Brinkley II"
    - found locator('#iAtlasChat:visible').first(), intercepting action to run the handler
    - locator handler has finished
    - interception handler has finished, continuing
    16 × locator resolved to <h1 class="TitleDetailsBlock__Heading-sc-1rr2dxz-1 cZsLzR flex text-3xl font-bold font-trade-gothic-20 leading-tiny mt-1 text-mattamy-blue ">…</h1>
       - unexpected value "Brinkley II"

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
    - banner [ref=e17]:
      - generic [ref=e18]:
        - link "Brinkley II Plan Mattamy logo at Yorkville in Calgary Alberta by Mattamy Homes. Go to HomePage" [ref=e19] [cursor=pointer]:
          - /url: /
          - figure [ref=e20]:
            - img "Brinkley II Plan Mattamy logo at Yorkville in Calgary Alberta by Mattamy Homes" [ref=e21]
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
        - generic [ref=e68]:
          - generic [ref=e69]:
            - text: Alberta
            - img [ref=e70]
          - generic [ref=e72]:
            - link "Calgary" [ref=e73] [cursor=pointer]:
              - /url: /alberta/calgary
            - img [ref=e74]
          - generic [ref=e76]:
            - text: Calgary
            - img [ref=e77]
          - generic [ref=e79]:
            - link "Yorkville" [ref=e80] [cursor=pointer]:
              - /url: /alberta/calgary/calgary/yorkville
            - img [ref=e81]
          - generic [ref=e83]: Brinkley II
        - link "STAY UPDATED" [ref=e85] [cursor=pointer]:
          - generic [ref=e86]: STAY UPDATED
      - generic [ref=e88]:
        - generic [ref=e89]:
          - heading "Brinkley II" [level=1] [ref=e92]:
            - generic [ref=e93]: Brinkley II
          - paragraph [ref=e94]:
            - generic [ref=e95]: 3 Beds|
            - generic [ref=e96]: 2 Baths|
            - generic [ref=e97]: 1 Half Bath|
            - generic [ref=e98]: 1,465 Sq. Ft.|
            - generic [ref=e99]: 2 Car Garage
            - generic [ref=e100]: "|"
            - generic [ref=e101]: Urban Townhome
        - generic [ref=e102]:
          - paragraph [ref=e103]: Starting from
          - paragraph [ref=e104]:
            - generic [ref=e105]: $506,990
          - generic [ref=e106]:
            - img "Calculator Icon" [ref=e107]
            - button "Estimated Monthly Mortgage $2,265" [ref=e115] [cursor=pointer]
            - img [ref=e116]
            - button [ref=e118] [cursor=pointer]:
              - img [ref=e119]
      - 'region "Images and videos of: Brinkley II" [ref=e125]':
        - generic [ref=e126]:
          - button "Previous slide on Multiblock" [ref=e128] [cursor=pointer]:
            - img [ref=e129]
          - generic [ref=e132]:
            - img [ref=e137]
            - iframe [ref=e142]:
              - generic [ref=f28e3] [cursor=pointer]:
                - img [ref=f28e4]
                - generic [ref=f28e5]:
                  - generic [ref=f28e6]: CLICK TO EXPLORE
                  - generic [ref=f28e7]:
                    - img [ref=f28e8]
                    - img [ref=f28e9]
            - img [ref=e147]
            - iframe [ref=e152]:
              - generic [ref=f29e3] [cursor=pointer]:
                - img [ref=f29e4]
                - generic [ref=f29e5]:
                  - generic [ref=f29e6]: CLICK TO EXPLORE
                  - generic [ref=f29e7]:
                    - img [ref=f29e8]
                    - img [ref=f29e9]
          - button "Next slide of Multiblock" [ref=e154] [cursor=pointer]:
            - img [ref=e155]
        - radiogroup "Content type" [ref=e157] [cursor=pointer]:
          - radio "Select 360 Tours filter" [ref=e158]:
            - img [ref=e160]
            - generic [ref=e163]: 360 Tours
          - radio "Select Photos filter" [ref=e164]:
            - img [ref=e166]
            - generic [ref=e169]: Photos
        - paragraph [ref=e171]: 1/2
      - generic [ref=e173]:
        - heading "Interactive Floorplan" [level=2] [ref=e174]
        - generic [ref=e176]: The floorplan below is keyboard accessible with consideration for colour contrast and button sizes. A text alternative document, complete with full floorplan dimensions, features and details, to be used with a screen reader, is available upon request for any floorplan. Please contact accessibility@mattamycorp.com to request a text alternative document of this floorplan. Please note, this is not a sales email. For information regarding purchasing, please visit our Contact Us Page. Any emails requesting sales information sent to accessibility@mattamycorp.com, will be disregarded.
        - generic [ref=e177]:
          - button "Resize Iframe" [ref=e178] [cursor=pointer]:
            - img "Resize Icon" [ref=e179]
          - iframe [ref=e184]:
            - generic [ref=f31e2]:
              - generic [ref=f31e3]:
                - generic:
                  - generic:
                    - generic:
                      - generic:
                        - generic "Floor Plan":
                          - img
                  - generic "Floor Plan" [ref=f31e6]:
                    - img [ref=f31e7]
                  - generic:
                    - generic:
                      - generic:
                        - generic "Floor Plan":
                          - img
              - generic:
                - text: "| | | |"
                - generic [ref=f31e8]:
                  - generic [ref=f31e9]:
                    - generic [ref=f31e10]:
                      - button "Architect's Choice Options" [ref=f31e11] [cursor=pointer]:
                        - generic [ref=f31e12]: Architect's Choice Options
                        - generic [ref=f31e14]:
                          - generic:
                            - generic:
                              - img
                      - generic [ref=f31e18]:
                        - generic [ref=f31e19]: Elevation Craftsman
                        - button "Change" [ref=f31e20] [cursor=pointer]:
                          - generic [ref=f31e21]:
                            - generic:
                              - generic:
                                - img
                          - generic [ref=f31e22]: Change
                      - generic [ref=f31e25]:
                        - button "Reset Options" [ref=f31e27] [cursor=pointer]:
                          - generic [ref=f31e29]:
                            - generic:
                              - generic:
                                - img
                          - generic [ref=f31e30]: Reset Options
                        - button "Main Floor" [ref=f31e33] [cursor=pointer]:
                          - generic [ref=f31e34]:
                            - generic:
                              - generic:
                                - img
                          - heading "Main Floor" [level=3] [ref=f31e35]
                        - button "Second Floor" [ref=f31e39] [cursor=pointer]:
                          - generic [ref=f31e40]:
                            - generic:
                              - generic:
                                - img
                          - heading "Second Floor" [level=3] [ref=f31e41]
                        - button "Basement" [ref=f31e45] [cursor=pointer]:
                          - generic [ref=f31e46]:
                            - generic:
                              - generic:
                                - img
                          - heading "Basement" [level=3] [ref=f31e47]
                    - button "Suggested Layouts" [ref=f31e50] [cursor=pointer]:
                      - generic [ref=f31e51]: Suggested Layouts
                      - generic [ref=f31e53]:
                        - generic:
                          - generic:
                            - img
                    - button "Furniture Planner" [ref=f31e55] [cursor=pointer]:
                      - generic [ref=f31e56]: Furniture Planner
                      - generic [ref=f31e58]:
                        - generic:
                          - generic:
                            - img
                    - button "Compare Plans" [ref=f31e60] [cursor=pointer]:
                      - generic [ref=f31e61]: Compare Plans
                      - generic [ref=f31e63]:
                        - generic:
                          - generic:
                            - img
                  - generic [ref=f31e65] [cursor=pointer]:
                    - generic:
                      - generic:
                        - img
              - generic [ref=f31e68]:
                - generic [ref=f31e69]:
                  - generic [ref=f31e70]:
                    - generic [ref=f31e71] [cursor=pointer]:
                      - generic:
                        - generic:
                          - img
                    - heading "Brinkley II" [level=1] [ref=f31e72]
                  - generic [ref=f31e74] [cursor=pointer]:
                    - generic "Selected Floor Main Floor" [ref=f31e75]:
                      - generic [ref=f31e76]: Main Floor
                      - generic [ref=f31e78]:
                        - generic:
                          - generic:
                            - img
                    - generic:
                      - generic "Select floor Second Floor":
                        - generic: Second Floor
                      - generic "Select floor Basement":
                        - generic: Basement
                - generic [ref=f31e80]:
                  - generic [ref=f31e82]:
                    - button "Download" [ref=f31e83] [cursor=pointer]:
                      - generic [ref=f31e84]:
                        - generic:
                          - generic:
                            - img
                      - generic [ref=f31e85]: Download
                    - button "Print" [ref=f31e86] [cursor=pointer]:
                      - generic [ref=f31e87]:
                        - generic:
                          - generic:
                            - img
                      - generic [ref=f31e88]: Print
                    - button "Share" [ref=f31e89] [cursor=pointer]:
                      - generic [ref=f31e90]:
                        - generic:
                          - generic:
                            - img
                      - generic [ref=f31e91]: Share
                  - generic [ref=f31e93]:
                    - generic [ref=f31e94]:
                      - generic [ref=f31e95]: "3"
                      - generic [ref=f31e96]: Floors
                      - text: "|"
                    - generic [ref=f31e97]:
                      - generic [ref=f31e98]: 2-3
                      - generic [ref=f31e99]: Bedrooms
                      - text: "|"
                    - generic [ref=f31e100]:
                      - generic [ref=f31e101]: "2.5"
                      - generic [ref=f31e102]: Bathrooms
                      - text: "|"
                    - generic [ref=f31e103]:
                      - generic [ref=f31e104]: "2"
                      - generic [ref=f31e105]: Car Garage
                      - text: "|"
                    - generic [ref=f31e106]:
                      - generic [ref=f31e107]: 1,465
                      - generic [ref=f31e108]: Sq. Ft.
              - generic [ref=f31e109]:
                - generic [ref=f31e110]:
                  - button "Hide Interface" [ref=f31e111] [cursor=pointer]:
                    - generic [ref=f31e112]:
                      - generic:
                        - generic:
                          - img
                  - button "Flip Floorplan" [ref=f31e113] [cursor=pointer]:
                    - generic [ref=f31e114]:
                      - generic:
                        - generic:
                          - img
                  - button "Measure Tool" [ref=f31e115] [cursor=pointer]:
                    - generic [ref=f31e116]:
                      - generic:
                        - generic:
                          - img
                  - button "Text Tool" [ref=f31e117] [cursor=pointer]:
                    - generic [ref=f31e118]:
                      - generic:
                        - generic:
                          - img
                  - button "Reset All Changes" [ref=f31e119] [cursor=pointer]:
                    - generic [ref=f31e120]:
                      - generic:
                        - generic:
                          - img
                - generic [ref=f31e124]:
                  - slider [ref=f31e127] [cursor=pointer]:
                    - generic [ref=f31e128]:
                      - generic:
                        - generic:
                          - img
                  - generic [ref=f31e130]: 100%
      - generic [ref=e186]:
        - heading "Exterior Styles" [level=2] [ref=e187]
        - generic [ref=e188]: Exterior styles to suit your personal taste.
        - figure [ref=e190]:
          - img "Brinkley II Corner townhome model with prairie elevation. 3 large windows sits above porch with a large window to the left side of door." [ref=e192]
          - generic [ref=e193]: prairie
      - generic [ref=e196]:
        - generic [ref=e197]:
          - heading "Home Design Details" [level=2] [ref=e198]
          - button "Collapse Information" [expanded] [ref=e199] [cursor=pointer]
        - generic [ref=e204]:
          - generic [ref=e205]: The Brinkley’s open and spacious living area is thoughtfully designed with mudroom and powder rooms tucked to the side. The unique, U-shaped kitchen includes a breakfast and conversation bar that seats 4. The light-filled great room is ideal for both entertaining and quiet nights at home. Upstairs, enjoy your primary bedroom with a w...
          - button "Show more" [ref=e206] [cursor=pointer]: More+
      - generic [ref=e209]:
        - generic [ref=e210]:
          - heading "Home Features" [level=2] [ref=e211]
          - button "Collapse Information" [expanded] [ref=e212] [cursor=pointer]
        - generic [ref=e217]:
          - generic [ref=e219]: ecobee
          - generic [ref=e221]: Double Attached Oversized Garage
          - generic [ref=e223]: Private Upper Floor Balcony
          - generic [ref=e225]: Upper Floor Nook
          - generic [ref=e227]: Front Porch
          - generic [ref=e229]: Window filled bedrooms
      - generic [ref=e233]:
        - paragraph [ref=e235]: Mortgage Calculator
        - button "Get Started Expand calculator" [ref=e238] [cursor=pointer]:
          - generic [ref=e239]: Get Started
      - generic [ref=e243]:
        - generic [ref=e244]:
          - heading "We're with you all the way to the front door" [level=2] [ref=e245]
          - button "Collapse Information" [expanded] [ref=e246] [cursor=pointer]
        - generic [ref=e250]:
          - generic [ref=e251]: Mattamy Homes focuses every part of the homebuying experience around you, and obtaining financing is no exception. Mattamy financing partners work closely with you throughout the process — ensuring coordination, communication and peace of mind.
          - link "Learn More" [ref=e252] [cursor=pointer]:
            - /url: /homebuying/financing
            - button "Learn More" [ref=e253]:
              - generic [ref=e254]: Learn More
      - generic [ref=e257]:
        - generic [ref=e259]:
          - heading "Quick Move-In Homes ready when you are" [level=2] [ref=e260]
          - generic [ref=e261]: If time is of the essence, then our Quick Move-In Homes are for you.
          - link "View all" [ref=e263] [cursor=pointer]:
            - /url: /search?productType=qmi&metro=Calgary&country=CAN&community=Yorkville&hideMap=true
            - generic [ref=e264]: View all
        - generic [ref=e265]:
          - paragraph [ref=e266]: Showing 1 of 1 quick move-in homes
          - generic [ref=e270] [cursor=pointer]:
            - generic [ref=e272]:
              - paragraph [ref=e275]: Ready Now
              - paragraph [ref=e277]: $472,990
              - img "Ripley End townhome model with prairie elevation. 4 large windows sits above porch with 1 large window to the right side of door." [ref=e278]
              - button "Mark as favorite" [ref=e279]:
                - img "Favorite Icon" [ref=e280]
            - link "Ripley End Floorplan | Attached 38 Yorkville Drive SW 1,469 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e282]:
              - /url: /alberta/calgary/calgary/yorkville/ripley-end/38-yorkville-drive-sw
              - generic [ref=e283]: Ripley End Floorplan | Attached
              - generic [ref=e284]: 38 Yorkville Drive SW
              - generic [ref=e285]:
                - paragraph [ref=e288]: 1,469 Sq. Ft.
                - generic [ref=e289]:
                  - paragraph [ref=e290]: 3 Beds
                  - generic [ref=e291]: "|"
                  - paragraph [ref=e292]: 2 Baths
                - generic [ref=e293]:
                  - paragraph [ref=e294]: 1 Half Bath
                  - generic [ref=e295]: "|"
                  - paragraph [ref=e297]: 2 Car Garage
      - generic [ref=e301]:
        - generic [ref=e303]:
          - generic [ref=e305]:
            - heading "Mattamy Store" [level=3] [ref=e306]
            - generic [ref=e307]:
              - generic [ref=e308]:
                - img [ref=e310]
                - link "19515 Sheriff King Street SW Calgary, AB T2X 0T9. Opens in google maps." [ref=e313] [cursor=pointer]:
                  - /url: https://www.google.com/maps/place/Mattamy+Homes+-+Yorkville/@50.8764291,-114.073834,17z/data=!3m1!4b1!4m6!3m5!1s0x537175ed93d2f151:0x403a433574372d94!8m2!3d50.8764257!4d-114.0712591!16s%2Fg%2F11gf31szvt?entry=ttu&g_ep=EgoyMDI1MDIyNC4wIKXMDSoASAFQAw%3D%3D
                  - paragraph [ref=e314]: 19515 Sheriff King Street SW
                  - paragraph [ref=e315]:
                    - text: Calgary, AB T2X 0T9
                    - img "OpenNewTab Icon" [ref=e316]
              - generic [ref=e319]:
                - img [ref=e321]
                - link "Call to 403-471-1538" [ref=e323] [cursor=pointer]:
                  - /url: tel:403-471-1538
                  - text: 403-471-1538
          - generic [ref=e324]:
            - heading "Hours" [level=3] [ref=e325]
            - generic [ref=e326]:
              - img [ref=e328]
              - generic [ref=e331]:
                - paragraph [ref=e332] [cursor=pointer]: Open Now - Closes at 8:00pm
                - button "Show Schedule" [ref=e333] [cursor=pointer]:
                  - img [ref=e334]
        - generic [ref=e337]:
          - generic [ref=e338]:
            - heading "Sign Up For Community Updates" [level=3] [ref=e339]
            - generic [ref=e341]: Required fields are marked with *
            - separator [ref=e342]
          - group [ref=e343]:
            - generic [ref=e344]:
              - textbox [ref=e345]
              - textbox "company" [ref=e346]:
                - /placeholder: ""
              - generic [ref=e347]:
                - generic [ref=e348]: First name *
                - textbox "First name" [ref=e350]:
                  - /placeholder: ""
              - generic [ref=e351]:
                - generic [ref=e352]: Last name *
                - textbox "Last name" [ref=e354]:
                  - /placeholder: ""
              - generic [ref=e355]:
                - generic [ref=e356]: Email *
                - textbox "Email" [ref=e358]:
                  - /placeholder: ""
              - generic [ref=e359]:
                - generic [ref=e360]: Country of Residence *
                - generic [ref=e361]:
                  - combobox "Country of Residence" [ref=e362] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "Canada"
                    - option "United States"
                    - option "Other"
                  - generic:
                    - img
              - generic [ref=e363]:
                - generic [ref=e364]: Zip/Postal Code *
                - textbox "Zip/Postal Code" [ref=e366]:
                  - /placeholder: ""
              - generic [ref=e367]:
                - generic [ref=e368]: Phone number
                - textbox "Phone number" [ref=e370]:
                  - /placeholder: ""
              - generic [ref=e371]:
                - generic [ref=e372]: When do you want to move into your home?
                - generic [ref=e373]:
                  - combobox "When do you want to move into your home?" [ref=e374] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "0-3 Months"
                    - option "3-6 Months"
                    - option "6-12 Months"
                    - option "12+ Months"
                  - generic:
                    - img
              - generic [ref=e375]:
                - generic [ref=e376]: How many bedrooms do you need?
                - generic [ref=e377]:
                  - combobox "How many bedrooms do you need?" [ref=e378] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "1"
                    - option "2"
                    - option "3"
                    - option "4"
                    - option "5+"
                  - generic:
                    - img
              - generic [ref=e379]:
                - generic [ref=e380]: What is your budget?
                - generic [ref=e381]:
                  - combobox "What is your budget?" [ref=e382] [cursor=pointer]:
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
              - generic [ref=e384] [cursor=pointer]:
                - checkbox "I am a Real Estate Agent" [ref=e385]
                - generic [ref=e386]: I am a Real Estate Agent
              - generic [ref=e388] [cursor=pointer]:
                - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Policy ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Policy , SMS Privacy Policy , SMS Terms of Service , and/or Contact Us ." [ref=e389]'
                - generic [ref=e390]:
                  - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                  - link "SMS Privacy Policy" [ref=e391]:
                    - /url: /sms-privacy-policy
                  - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                  - link "Privacy Policy" [ref=e392]:
                    - /url: /privacy-policy
                  - text: ","
                  - link "SMS Privacy Policy" [ref=e393]:
                    - /url: /sms-privacy-policy
                  - text: ","
                  - link "SMS Terms of Service" [ref=e394]:
                    - /url: /sms-terms-of-service
                  - text: ", and/or"
                  - link "Contact Us" [ref=e395]:
                    - /url: /contact-us
                  - text: .
              - button "SUBMIT" [ref=e397] [cursor=pointer]
      - generic [ref=e400]:
        - generic [ref=e401] [cursor=pointer]:
          - generic [ref=e402]:
            - generic [ref=e403]: New home rebates available!
            - img "Click Here New home rebates available!" [ref=e405]
          - button "Get Rebate Estimate" [ref=e406]:
            - generic [ref=e407]: Get Rebate Estimate
        - button "x" [ref=e408] [cursor=pointer]
      - button "View promotions" [ref=e410] [cursor=pointer]:
        - generic [ref=e411]: View promotions
        - img [ref=e412]
    - contentinfo "footer" [ref=e414]:
      - generic [ref=e416]:
        - generic [ref=e417]:
          - generic [ref=e418]:
            - heading "Explore" [level=2] [ref=e419]
            - list [ref=e421]:
              - listitem [ref=e422]:
                - link "Mattamy Homes USA" [ref=e423] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e424]:
                - link "Mattamy Homes Canada" [ref=e425] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e426]:
                - link "Design Studio" [ref=e427] [cursor=pointer]:
                  - /url: /design-studio
              - listitem [ref=e428]:
                - link "Customer Care" [ref=e429] [cursor=pointer]:
                  - /url: /customer-care
          - generic [ref=e431]:
            - heading "About Mattamy" [level=2] [ref=e432]
            - list [ref=e434]:
              - listitem [ref=e435]:
                - link "About Us" [ref=e436] [cursor=pointer]:
                  - /url: /about/about-mattamy
              - listitem [ref=e437]:
                - link "Contact Us" [ref=e438] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e439]:
                - link "Careers" [ref=e440] [cursor=pointer]:
                  - /url: /about/careers
              - listitem [ref=e441]:
                - link "Media and Investor Relations" [ref=e442] [cursor=pointer]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e444]:
            - heading "Connect With Us" [level=2] [ref=e445]
            - generic [ref=e447]:
              - link "Facebook (opens in a new tab)" [ref=e448] [cursor=pointer]:
                - /url: https://www.facebook.com/MattamyHomes
                - img [ref=e449]
              - link "Instagram (opens in a new tab)" [ref=e451] [cursor=pointer]:
                - /url: https://www.instagram.com/mattamyhomes/
                - img [ref=e452]
              - link "Youtube (opens in a new tab)" [ref=e454] [cursor=pointer]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e455]
              - link "Pinterest (opens in a new tab)" [ref=e457] [cursor=pointer]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e458]
              - link "Linkedin (opens in a new tab)" [ref=e460] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e461]
        - generic [ref=e464]:
          - paragraph [ref=e465]:
            - link "Accessibility" [ref=e466] [cursor=pointer]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e467]: "|"
            - button "Cookie Settings" [ref=e468] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e469]: "|"
            - link "Legal Disclaimers" [ref=e470] [cursor=pointer]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e471]: "|"
            - link "Privacy Notice" [ref=e472] [cursor=pointer]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e473]: "|"
            - link "Terms and Conditions" [ref=e474] [cursor=pointer]:
              - /url: /terms-and-conditions
          - paragraph [ref=e475]: ©2026 Mattamy Homes
```

# Test source

```ts
  97  |       .first();
  98  |     this.closeModalBtn = page
  99  |       .locator('.ReactModal__Content, [role="dialog"]')
  100 |       .locator('button[aria-label="Close"], button:has-text("Close"), button:has-text("CLOSE")')
  101 |       .first();
  102 |     this.uTourTitle = page.getByRole('heading', { name: /Self-guided tours available/i });
  103 |     this.uTourSection = page
  104 |       .locator('section')
  105 |       .filter({
  106 |         has: this.uTourTitle,
  107 |       })
  108 |       .first();
  109 |     this.uTourCta = this.uTourSection
  110 |       .locator('a[href*="utourhomes.com/visitor"]')
  111 |       .filter({ hasText: /Schedule a Self-Guided Tour/i })
  112 |       .first();
  113 |     this.interactiveFloorPlanSection = this.getSectionByHeading(
  114 |       /Interactive Floorplan|Floor Plan/i,
  115 |     );
  116 |     this.communitySitemapSection = this.getSectionByHeading(/Explore the community/i);
  117 |     this.homeDesignDetailsSection = this.getSectionByHeading(/Home Design Details/i);
  118 |     this.homeFeaturesSection = this.getSectionByHeading(/Home Features/i);
  119 |     // The heading varies by page (e.g. USA uses "New Home Gallery", Calgary "Mattamy Store"), so match every variant.
  120 |     this.salesOfficeSection = page
  121 |       .locator('section')
  122 |       .filter({
  123 |         has: page.getByRole('heading', {
  124 |           name: SALES_OFFICE_HEADING,
  125 |         }),
  126 |       })
  127 |       .first();
  128 |     this.relatedQmiSection = this.getSectionByHeading(/Quick Move-In Homes ready when you are/i);
  129 |     this.relatedQmiCards = this.relatedQmiSection.locator('a[href*="/"][href*="-"]').filter({
  130 |       hasText: /Beds|Baths|Garage|Sq\.?\s*Ft\./i,
  131 |     });
  132 |     this.successDialogModal = page.locator('.ReactModal__Content');
  133 |   }
  134 | 
  135 |   /** The visible quick move-in lead forms that have a submit button. */
  136 |   private get leadFormDialogOrSidebar(): Locator {
  137 |     return (
  138 |       this.page
  139 |         .locator(
  140 |           '#ModalForm:visible, [id*="ModalForm"]:visible, .ReactModal__Content:visible, [role="dialog"]:visible, aside:visible, [class*="drawer" i]:visible, [class*="sidebar" i]:visible',
  141 |         )
  142 |         // A submit button marks a lead form; matched by CSS, not role, since the promotion popup
  143 |         // aria-hides the page. and() excludes that overlay (hasNot only checks descendants).
  144 |         .filter({ has: this.page.locator(SUBMIT_BUTTON_SELECTOR) })
  145 |         .and(
  146 |           this.page.locator(
  147 |             ':not([aria-label*="promotion" i]):not([aria-label*="notification" i])',
  148 |           ),
  149 |         )
  150 |     );
  151 |   }
  152 | 
  153 |   /** The thank-you message shown after the form is submitted. */
  154 |   private get formSuccessMessage(): Locator {
  155 |     return this.page.getByText(/Thank you for your interest in Mattamy Homes/i).last();
  156 |   }
  157 | 
  158 |   // Navigation and Page Load
  159 | 
  160 |   /** Checks the quick move-in page loaded with its heading and breadcrumb. */
  161 |   async verifyPageLoaded(): Promise<void> {
  162 |     await this.step('Verify QMI detail page loaded', async () => {
  163 |       await expect(this.heading).toBeVisible({
  164 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  165 |       });
  166 |       await expect(this.breadcrumb).toBeVisible();
  167 |     });
  168 |   }
  169 | 
  170 |   // Search Result Validation
  171 | 
  172 |   /** Checks a search from the home page lands on the right quick move-in home. */
  173 |   async verifySearchByQMI(expectedAddress: string): Promise<void> {
  174 |     await this.step(`Verify QMI search redirects to '${expectedAddress}'`, async () => {
  175 |       await this.waitForPageReady();
  176 |       await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
  177 |       const reachedQmiUrl = await this.page
  178 |         .waitForURL(QMIPage.QMI_URL_PATTERN, { timeout: 60_000 })
  179 |         .then(() => true)
  180 |         .catch(() => QMIPage.QMI_URL_PATTERN.test(this.page.url()));
  181 | 
  182 |       if (!reachedQmiUrl) {
  183 |         await this.reportValue(
  184 |           'QMI URL did not stabilize after search; navigating directly to configured QMI path',
  185 |         );
  186 |         await this.page.goto(this.buildFullUrl(location.qmiPath), {
  187 |           waitUntil: 'domcontentloaded',
  188 |           timeout: 90_000,
  189 |         });
  190 |         await this.waitForPageReady();
  191 |         await this.dismissPromoPopupIfPresent({ appearTimeout: 2000 });
  192 |       }
  193 | 
  194 |       await expect(this.heading).toBeVisible({
  195 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  196 |       });
> 197 |       await expect(this.heading).toContainText(new RegExp(escapeRegex(expectedAddress), 'i'));
      |                                  ^ Error: expect(locator).toContainText(expected) failed
  198 |     });
  199 |   }
  200 | 
  201 |   /** Checks the URL path matches the configured quick move-in home exactly. */
  202 |   async verifyExactQmiUrl(): Promise<void> {
  203 |     await this.step('Verify QMI URL path matches configured path', async () => {
  204 |       const currentPath = new URL(this.page.url()).pathname;
  205 |       expect(currentPath).toBe(location.qmiPath);
  206 |     });
  207 |   }
  208 | 
  209 |   // Hero and Summary
  210 | 
  211 |   /** Checks the hero shows the heading, address and summary stats. */
  212 |   async verifyHeroSection(): Promise<void> {
  213 |     await this.step('Verify QMI hero section, heading & stats', async () => {
  214 |       await expect(this.heroSection).toBeVisible({
  215 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  216 |       });
  217 |       await expect(this.heading).toBeVisible({
  218 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  219 |       });
  220 |       await expect(this.heading).toContainText(new RegExp(escapeRegex(location.qmiAddress), 'i'), {
  221 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  222 |       });
  223 |       await expect(this.propertyStats).toBeVisible();
  224 |     });
  225 |   }
  226 | 
  227 |   /** Checks the breadcrumb is visible. */
  228 |   async verifyBreadcrumb(): Promise<void> {
  229 |     await this.step('Verify breadcrumb is visible', async () => {
  230 |       await expect(this.breadcrumb).toBeVisible();
  231 |     });
  232 |   }
  233 | 
  234 |   /** Checks the hero lists beds, baths, garage or half bath, square footage and price. */
  235 |   async verifyHeroHomeFacts(): Promise<void> {
  236 |     await this.step('Verify hero home facts (beds, baths, sq.ft., price)', async () => {
  237 |       await expect(this.heroDetails).toBeVisible({
  238 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  239 |       });
  240 |       await expect(this.heroDetails).toContainText(/\d+\s+Beds?/i);
  241 |       await expect(this.heroDetails).toContainText(/\d+\s+Baths?/i);
  242 |       await expect(this.heroDetails).toContainText(/Half Bath|Garage/i);
  243 |       await expect(this.heroDetails).toContainText(/[\d,]+\s+Sq\.?\s*Ft\.?/i);
  244 |       await expect(this.heroDetails).toContainText(/\$[\d,]+/);
  245 |     });
  246 |   }
  247 | 
  248 |   // Price and CTA
  249 | 
  250 |   /** Checks the price and the Get Information CTA are visible. */
  251 |   async verifyPriceOrCTA(): Promise<void> {
  252 |     await this.step('Verify price section & Get Information CTA', async () => {
  253 |       await expect(this.priceSection.first()).toBeVisible();
  254 |       await expect(this.getInformationCta).toBeVisible();
  255 |     });
  256 |   }
  257 | 
  258 |   /** Checks the Get Information CTA opens the side modal form. */
  259 |   async verifyGetInformationCtaOpensLeadForm(): Promise<void> {
  260 |     await this.step('Verify Get Information CTA opens lead form', async () => {
  261 |       const form = await this.openGetInformationLeadForm('QMI Get Information side modal form');
  262 | 
  263 |       if (!form) {
  264 |         return;
  265 |       }
  266 | 
  267 |       await expect(form, 'QMI Get Information side modal form should be visible').toBeVisible({
  268 |         timeout: QMIPage.PAGE_LOAD_TIMEOUT,
  269 |       });
  270 |     });
  271 |   }
  272 | 
  273 |   // Gallery
  274 | 
  275 |   /** Checks the gallery shows an image and its navigation buttons work. */
  276 |   async verifyGallery(): Promise<void> {
  277 |     await this.step('Verify gallery & navigation buttons', async () => {
  278 |       await expect(this.gallerySection.first()).toBeVisible();
  279 |       await clickIfVisible(this.nextGalleryBtn);
  280 |       await clickIfVisible(this.prevGalleryBtn);
  281 |     });
  282 |   }
  283 | 
  284 |   // Floor Plan and Community Map
  285 | 
  286 |   /** Checks the floor plan section is visible. */
  287 |   async verifyFloorPlan(): Promise<void> {
  288 |     await this.step('Verify floor plan section when available', async () => {
  289 |       const floorPlanSection = (await isLocatorVisible(this.interactiveFloorPlanSection))
  290 |         ? this.interactiveFloorPlanSection
  291 |         : this.floorPlanSection;
  292 | 
  293 |       if (await isLocatorVisible(floorPlanSection)) {
  294 |         await floorPlanSection.scrollIntoViewIfNeeded();
  295 |         await expect(floorPlanSection).toBeVisible();
  296 |       }
  297 |     });
```