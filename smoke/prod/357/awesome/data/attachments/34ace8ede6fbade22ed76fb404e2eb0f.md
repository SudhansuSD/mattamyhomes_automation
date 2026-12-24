# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QMIPage.spec.ts >> QMI Detail Page Tests - CAN >> Lead Form >> @smoke @regression @qmi-form-fields | CAN | Validate QMI side modal form fields
- Location: tests/QMIPage.spec.ts:107:9

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('//div[@id=\'detailsBlockBar\']/following-sibling::div[1]').getByRole('heading', { level: 1 })
Expected pattern: /33 Cityline Crescent NE/i
Received string:  "Lawson"
Timeout: 15000ms

Call log:
  - Expect "toContainText" with timeout 15000ms
  - waiting for locator('//div[@id=\'detailsBlockBar\']/following-sibling::div[1]').getByRole('heading', { level: 1 })
    18 × locator resolved to <h1 class="TitleDetailsBlock__Heading-sc-1rr2dxz-1 cZsLzR flex text-3xl font-bold font-trade-gothic-20 leading-tiny mt-1 text-mattamy-blue ">…</h1>
       - unexpected value "Lawson"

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
        - link "Lawson Plan Mattamy logo at Cityscape in Calgary Alberta by Mattamy Homes. Go to HomePage" [ref=e19] [cursor=pointer]:
          - /url: /
          - figure [ref=e20]:
            - img "Lawson Plan Mattamy logo at Cityscape in Calgary Alberta by Mattamy Homes" [ref=e21]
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
            - link "Cityscape" [ref=e80] [cursor=pointer]:
              - /url: /alberta/calgary/calgary/cityscape
            - img [ref=e81]
          - generic [ref=e83]: Lawson
        - link "STAY UPDATED" [ref=e85] [cursor=pointer]:
          - generic [ref=e86]: STAY UPDATED
      - generic [ref=e88]:
        - generic [ref=e89]:
          - heading "Lawson" [level=1] [ref=e92]:
            - generic [ref=e93]: Lawson
          - paragraph [ref=e94]:
            - generic [ref=e95]: 4 Beds|
            - generic [ref=e96]: 2 Baths|
            - generic [ref=e97]: 1 Half Bath|
            - generic [ref=e98]: 2,312-2,331 Sq. Ft.|
            - generic [ref=e99]: 2 Car Garage
            - generic [ref=e100]: "|"
            - generic [ref=e101]: 44' Single Family Home
        - generic [ref=e102]:
          - paragraph [ref=e103]: Starting from
          - paragraph [ref=e104]:
            - generic [ref=e105]: $721,990
          - generic [ref=e106]:
            - img "Calculator Icon" [ref=e107]
            - button "Estimated Monthly Mortgage $3,226" [ref=e115] [cursor=pointer]
            - img [ref=e116]
            - button [ref=e118] [cursor=pointer]:
              - img [ref=e119]
      - 'region "Images and videos of: Lawson" [ref=e125]':
        - generic [ref=e126]:
          - button "Previous slide on Multiblock" [ref=e128] [cursor=pointer]:
            - img [ref=e129]
          - generic [ref=e132]:
            - img [ref=e137]
            - img "Lawson Exterior Render" [ref=e142]
            - img [ref=e147]
            - img [ref=e152]
            - img [ref=e157]
          - button "Next slide of Multiblock" [ref=e159] [cursor=pointer]:
            - img [ref=e160]
        - paragraph [ref=e163]: 1/3
      - generic [ref=e165]:
        - heading "Interactive Floorplan" [level=2] [ref=e166]
        - generic [ref=e168]: The floorplan below is keyboard accessible with consideration for colour contrast and button sizes. A text alternative document, complete with full floorplan dimensions, features and details, to be used with a screen reader, is available upon request for any floorplan. Please contact accessibility@mattamycorp.com to request a text alternative document of this floorplan. Please note, this is not a sales email. For information regarding purchasing, please visit our Contact Us Page. Any emails requesting sales information sent to accessibility@mattamycorp.com, will be disregarded.
        - generic [ref=e169]:
          - button "Resize Iframe" [ref=e170] [cursor=pointer]:
            - img "Resize Icon" [ref=e171]
          - iframe [ref=e176]:
            - generic [ref=f16e2]:
              - generic [ref=f16e3]:
                - generic:
                  - generic:
                    - generic:
                      - generic:
                        - generic "Floor Plan":
                          - img
                  - generic "Floor Plan" [ref=f16e6]:
                    - img [ref=f16e7]
                  - generic:
                    - generic:
                      - generic:
                        - generic "Floor Plan":
                          - img
              - generic:
                - text: "| | | |"
                - generic [ref=f16e8]:
                  - generic [ref=f16e9]:
                    - generic [ref=f16e10]:
                      - button "Architect's Choice Options" [ref=f16e11] [cursor=pointer]:
                        - generic [ref=f16e12]: Architect's Choice Options
                        - generic [ref=f16e14]:
                          - generic:
                            - generic:
                              - img
                      - generic [ref=f16e18]:
                        - generic [ref=f16e19]: Elevation Prairie
                        - button "Change" [ref=f16e20] [cursor=pointer]:
                          - generic [ref=f16e21]:
                            - generic:
                              - generic:
                                - img
                          - generic [ref=f16e22]: Change
                      - generic [ref=f16e25]:
                        - button "Reset Options" [ref=f16e27] [cursor=pointer]:
                          - generic [ref=f16e29]:
                            - generic:
                              - generic:
                                - img
                          - generic [ref=f16e30]: Reset Options
                        - generic [ref=f16e32]:
                          - button "Ground Floor" [ref=f16e33] [cursor=pointer]:
                            - generic [ref=f16e34]:
                              - generic:
                                - generic:
                                  - img
                            - heading "Ground Floor" [level=3] [ref=f16e35]
                          - generic [ref=f16e38]:
                            - button "Main Floor Bedroom in Lieu of Den" [ref=f16e40] [cursor=pointer]:
                              - generic [ref=f16e41]: Main Floor Bedroom in Lieu of Den
                            - button "Prep Kitchen" [ref=f16e43] [cursor=pointer]:
                              - generic [ref=f16e44]: Prep Kitchen
                            - button "Side Entry" [ref=f16e46] [cursor=pointer]:
                              - generic [ref=f16e47]: Side Entry
                        - generic [ref=f16e50]:
                          - button "Second Floor" [ref=f16e51] [cursor=pointer]:
                            - generic [ref=f16e52]:
                              - generic:
                                - generic:
                                  - img
                            - heading "Second Floor" [level=3] [ref=f16e53]
                          - generic [ref=f16e56]:
                            - button "Dual Primary in Lieu of Loft" [ref=f16e58] [cursor=pointer]:
                              - generic [ref=f16e59]: Dual Primary in Lieu of Loft
                            - button "Super Shower" [ref=f16e61] [cursor=pointer]:
                              - generic [ref=f16e62]: Super Shower
                        - generic [ref=f16e65]:
                          - button "Basement" [ref=f16e66] [cursor=pointer]:
                            - generic [ref=f16e67]:
                              - generic:
                                - generic:
                                  - img
                            - heading "Basement" [level=3] [ref=f16e68]
                          - generic [ref=f16e71]:
                            - button "Finished Basement" [ref=f16e73] [cursor=pointer]:
                              - generic [ref=f16e74]: Finished Basement
                            - button "Secondary Suite in Basement" [ref=f16e76] [cursor=pointer]:
                              - generic [ref=f16e77]: Secondary Suite in Basement
                    - button "Suggested Layouts" [ref=f16e80] [cursor=pointer]:
                      - generic [ref=f16e81]: Suggested Layouts
                      - generic [ref=f16e83]:
                        - generic:
                          - generic:
                            - img
                    - button "Furniture Planner" [ref=f16e85] [cursor=pointer]:
                      - generic [ref=f16e86]: Furniture Planner
                      - generic [ref=f16e88]:
                        - generic:
                          - generic:
                            - img
                    - button "Compare Plans" [ref=f16e90] [cursor=pointer]:
                      - generic [ref=f16e91]: Compare Plans
                      - generic [ref=f16e93]:
                        - generic:
                          - generic:
                            - img
                  - generic [ref=f16e95] [cursor=pointer]:
                    - generic:
                      - generic:
                        - img
              - generic [ref=f16e98]:
                - generic [ref=f16e99]:
                  - generic [ref=f16e100]:
                    - generic [ref=f16e101] [cursor=pointer]:
                      - generic:
                        - generic:
                          - img
                    - heading "Lawson" [level=1] [ref=f16e102]
                  - generic [ref=f16e104] [cursor=pointer]:
                    - generic "Selected Floor Ground Floor" [ref=f16e105]:
                      - generic [ref=f16e106]: Ground Floor
                      - generic [ref=f16e108]:
                        - generic:
                          - generic:
                            - img
                    - generic:
                      - generic "Select floor Second Floor":
                        - generic: Second Floor
                      - generic "Select floor Basement":
                        - generic: Basement
                - generic [ref=f16e110]:
                  - generic [ref=f16e112]:
                    - button "Download" [ref=f16e113] [cursor=pointer]:
                      - generic [ref=f16e114]:
                        - generic:
                          - generic:
                            - img
                      - generic [ref=f16e115]: Download
                    - button "Print" [ref=f16e116] [cursor=pointer]:
                      - generic [ref=f16e117]:
                        - generic:
                          - generic:
                            - img
                      - generic [ref=f16e118]: Print
                    - button "Share" [ref=f16e119] [cursor=pointer]:
                      - generic [ref=f16e120]:
                        - generic:
                          - generic:
                            - img
                      - generic [ref=f16e121]: Share
                  - generic [ref=f16e123]:
                    - generic [ref=f16e124]:
                      - generic [ref=f16e125]: "3"
                      - generic [ref=f16e126]: Floors
                      - text: "|"
                    - generic [ref=f16e127]:
                      - generic [ref=f16e128]: "4"
                      - generic [ref=f16e129]: Bedrooms
                      - text: "|"
                    - generic [ref=f16e130]:
                      - generic [ref=f16e131]: "2.5"
                      - generic [ref=f16e132]: Bathrooms
                      - text: "|"
                    - generic [ref=f16e133]:
                      - generic [ref=f16e134]: "2"
                      - generic [ref=f16e135]: Car Garage
                      - text: "|"
                    - generic [ref=f16e136]:
                      - generic [ref=f16e137]: 2,312
                      - generic [ref=f16e138]: Sq. Ft.
              - generic [ref=f16e139]:
                - generic [ref=f16e140]:
                  - button "Hide Interface" [ref=f16e141] [cursor=pointer]:
                    - generic [ref=f16e142]:
                      - generic:
                        - generic:
                          - img
                  - button "Flip Floorplan" [ref=f16e143] [cursor=pointer]:
                    - generic [ref=f16e144]:
                      - generic:
                        - generic:
                          - img
                  - button "Measure Tool" [ref=f16e145] [cursor=pointer]:
                    - generic [ref=f16e146]:
                      - generic:
                        - generic:
                          - img
                  - button "Text Tool" [ref=f16e147] [cursor=pointer]:
                    - generic [ref=f16e148]:
                      - generic:
                        - generic:
                          - img
                  - button "Reset All Changes" [ref=f16e149] [cursor=pointer]:
                    - generic [ref=f16e150]:
                      - generic:
                        - generic:
                          - img
                - generic [ref=f16e154]:
                  - slider [ref=f16e157] [cursor=pointer]:
                    - generic [ref=f16e158]:
                      - generic:
                        - generic:
                          - img
                  - generic [ref=f16e160]: 100%
      - generic [ref=e179]:
        - heading "Design Your Dream Home" [level=2] [ref=e180]
        - link "Design Your Dream Home Get Started. Opens in new tab" [ref=e183] [cursor=pointer]:
          - /url: https://gdn2.resvr.com/mattamy
          - generic [ref=e184]:
            - text: Get Started
            - img [ref=e185]
      - generic [ref=e189]:
        - heading "Exterior Styles" [level=2] [ref=e190]
        - generic [ref=e191]: Exterior styles to suit your personal taste.
        - generic [ref=e192]:
          - figure [ref=e193]:
            - img "Lawson Exterior Render" [ref=e195]
            - generic [ref=e196]: craftsman
          - figure [ref=e197]:
            - img "Lawson Exterior Render" [ref=e199]
            - generic [ref=e200]: farmhouse
          - figure [ref=e201]:
            - img "Lawson Exterior Render" [ref=e203]
            - generic [ref=e204]: prairie
      - generic [ref=e207]:
        - generic [ref=e208]:
          - heading "Home Design Details" [level=2] [ref=e209]
          - button "Collapse Information" [expanded] [ref=e210] [cursor=pointer]
        - generic [ref=e215]:
          - generic [ref=e216]: The Lawson welcomes you with a spacious front porch and a thoughtful entryway that sets the tone for this inviting home. The open-concept main floor is perfect for every occasion—whether it’s casual mornings at the breakfast bar, memorable family dinners, or cozy evenings in the great room, complete with an optional gas fireplace. A wa...
          - button "Show more" [ref=e217] [cursor=pointer]: More+
      - generic [ref=e220]:
        - generic [ref=e221]:
          - heading "Home Features" [level=2] [ref=e222]
          - button "Collapse Information" [expanded] [ref=e223] [cursor=pointer]
        - generic [ref=e228]:
          - paragraph [ref=e232]: ecobee
          - paragraph [ref=e236]: Stop & Drop in Mudroom
          - paragraph [ref=e240]: Front Porch
          - paragraph [ref=e244]: Option for Main Floor Bedroom
          - paragraph [ref=e248]: Oversized Walk-in Closet in Primary Bedroom
          - paragraph [ref=e252]: Solar Panels
      - generic [ref=e256]:
        - paragraph [ref=e258]: Mortgage Calculator
        - button "Get Started Expand calculator" [ref=e261] [cursor=pointer]:
          - generic [ref=e262]: Get Started
      - generic [ref=e267]:
        - heading "We're with you all the way to the front door" [level=2] [ref=e268]
        - button "Expand for more information" [ref=e269] [cursor=pointer]
      - generic [ref=e274]:
        - generic [ref=e276]:
          - heading "Quick Move-In Homes ready when you are" [level=2] [ref=e277]
          - generic [ref=e278]: If time is of the essence, then our Quick Move-In Homes are for you.
          - link "View all" [ref=e280] [cursor=pointer]:
            - /url: /search?productType=qmi&metro=Calgary&country=CAN&community=Cityscape&hideMap=true
            - generic [ref=e281]: View all
        - generic [ref=e282]:
          - paragraph [ref=e283]: Showing 4 of 4 quick move-in homes
          - generic [ref=e284]:
            - generic [ref=e287] [cursor=pointer]:
              - generic [ref=e289]:
                - paragraph [ref=e292]: Ready Now
                - paragraph [ref=e294]: $472,990
                - img "Fisher townhome model with colonial elevation. 1 large windows sits above porch with 4 medium sized window to the left side." [ref=e295]
                - button "Mark as favorite" [ref=e296]:
                  - img "Favorite Icon" [ref=e297]
              - link "Fisher Floorplan | Attached 9036 Cityscape Drive NE 1,380 Sq. Ft. 3 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e299]:
                - /url: /alberta/calgary/calgary/cityscape/fisher/9036-cityscape-drive-ne
                - generic [ref=e300]: Fisher Floorplan | Attached
                - generic [ref=e301]: 9036 Cityscape Drive NE
                - generic [ref=e302]:
                  - paragraph [ref=e305]: 1,380 Sq. Ft.
                  - generic [ref=e306]:
                    - paragraph [ref=e307]: 3 Beds
                    - generic [ref=e308]: "|"
                    - paragraph [ref=e309]: 2 Baths
                  - generic [ref=e310]:
                    - paragraph [ref=e311]: 1 Half Bath
                    - generic [ref=e312]: "|"
                    - paragraph [ref=e314]: 2 Car Garage
            - generic [ref=e317] [cursor=pointer]:
              - generic [ref=e319]:
                - paragraph [ref=e322]: Ready Now
                - paragraph [ref=e324]: $799,990
                - img "Armstrong Farmhouse Elevation Rendering" [ref=e325]
                - button "Mark as favorite" [ref=e326]:
                  - img "Favorite Icon" [ref=e327]
              - link "Armstrong Floorplan | Detached 77 Cityline Crescent NE 2,864 Sq. Ft. 4 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e329]:
                - /url: /alberta/calgary/calgary/cityscape/armstrong/77-cityline-crescent-ne
                - generic [ref=e330]: Armstrong Floorplan | Detached
                - generic [ref=e331]: 77 Cityline Crescent NE
                - generic [ref=e332]:
                  - paragraph [ref=e335]: 2,864 Sq. Ft.
                  - generic [ref=e336]:
                    - paragraph [ref=e337]: 4 Beds
                    - generic [ref=e338]: "|"
                    - paragraph [ref=e339]: 2 Baths
                  - generic [ref=e340]:
                    - paragraph [ref=e341]: 1 Half Bath
                    - generic [ref=e342]: "|"
                    - paragraph [ref=e344]: 2 Car Garage
            - generic [ref=e347] [cursor=pointer]:
              - generic [ref=e349]:
                - paragraph [ref=e352]: Ready January 2027
                - paragraph [ref=e354]: $877,484
                - img "A single family Colonial style home with a double car garage." [ref=e355]
                - button "Mark as favorite" [ref=e356]:
                  - img "Favorite Icon" [ref=e357]
              - link "Bishop 2 0 Floorplan | Detached 37 Cityline Crescent NE 2,762 Sq. Ft. 5 Beds 3 Baths 1 Half Bath 2 Car Garage" [ref=e359]:
                - /url: /alberta/calgary/calgary/cityscape/bishop-2-0/37-cityline-crescent-ne
                - generic [ref=e360]: Bishop 2 0 Floorplan | Detached
                - generic [ref=e361]: 37 Cityline Crescent NE
                - generic [ref=e362]:
                  - paragraph [ref=e365]: 2,762 Sq. Ft.
                  - generic [ref=e366]:
                    - paragraph [ref=e367]: 5 Beds
                    - generic [ref=e368]: "|"
                    - paragraph [ref=e369]: 3 Baths
                  - generic [ref=e370]:
                    - paragraph [ref=e371]: 1 Half Bath
                    - generic [ref=e372]: "|"
                    - paragraph [ref=e374]: 2 Car Garage
            - generic [ref=e377] [cursor=pointer]:
              - generic [ref=e379]:
                - paragraph [ref=e382]: Ready Now
                - paragraph [ref=e384]: $899,089
                - img "Armstrong Farmhouse Elevation Rendering" [ref=e385]
                - button "Mark as favorite" [ref=e386]:
                  - img "Favorite Icon" [ref=e387]
              - link "Armstrong Floorplan | Detached 69 Cityline Crescent NE 2,864 Sq. Ft. 4 Beds 2 Baths 1 Half Bath 2 Car Garage" [ref=e389]:
                - /url: /alberta/calgary/calgary/cityscape/armstrong/69-cityline-crescent-ne
                - generic [ref=e390]: Armstrong Floorplan | Detached
                - generic [ref=e391]: 69 Cityline Crescent NE
                - generic [ref=e392]:
                  - paragraph [ref=e395]: 2,864 Sq. Ft.
                  - generic [ref=e396]:
                    - paragraph [ref=e397]: 4 Beds
                    - generic [ref=e398]: "|"
                    - paragraph [ref=e399]: 2 Baths
                  - generic [ref=e400]:
                    - paragraph [ref=e401]: 1 Half Bath
                    - generic [ref=e402]: "|"
                    - paragraph [ref=e404]: 2 Car Garage
      - generic [ref=e408]:
        - generic [ref=e410]:
          - generic [ref=e412]:
            - heading "Mattamy Store" [level=3] [ref=e413]
            - generic [ref=e414]:
              - generic [ref=e415]:
                - img [ref=e417]
                - link "10520 Metis Trail NE Calgary, AB T3J 4G1. Opens in google maps." [ref=e420] [cursor=pointer]:
                  - /url: https://www.google.com/maps/place/Mattamy+Homes+-+Cityscape/@51.1476633,-113.970543,17z/data=!3m1!4b1!4m6!3m5!1s0x537163ed5a243c33:0xbd39a4502f1c1ea9!8m2!3d51.14766!4d-113.9679681!16s%2Fg%2F11c2pwm_27?entry=ttu&g_ep=EgoyMDI1MDIyNC4wIKXMDSoASAFQAw%3D%3D
                  - paragraph [ref=e421]: 10520 Metis Trail NE
                  - paragraph [ref=e422]:
                    - text: Calgary, AB T3J 4G1
                    - img "OpenNewTab Icon" [ref=e423]
              - generic [ref=e426]:
                - img [ref=e428]
                - link "Call to 587-755-1061" [ref=e430] [cursor=pointer]:
                  - /url: tel:587-755-1061
                  - text: 587-755-1061
          - generic [ref=e431]:
            - heading "Hours" [level=3] [ref=e432]
            - generic [ref=e433]:
              - img [ref=e435]
              - generic [ref=e438]:
                - paragraph [ref=e439] [cursor=pointer]: Closed Now
                - button "Show Schedule" [ref=e440] [cursor=pointer]:
                  - img [ref=e441]
        - generic [ref=e444]:
          - generic [ref=e445]:
            - heading "Sign Up For Community Updates" [level=3] [ref=e446]
            - generic [ref=e448]: Required fields are marked with *
            - separator [ref=e449]
          - group [ref=e450]:
            - generic [ref=e451]:
              - textbox [ref=e452]
              - textbox "company" [ref=e453]:
                - /placeholder: ""
              - generic [ref=e454]:
                - generic [ref=e455]: First name *
                - textbox "First name" [ref=e457]:
                  - /placeholder: ""
              - generic [ref=e458]:
                - generic [ref=e459]: Last name *
                - textbox "Last name" [ref=e461]:
                  - /placeholder: ""
              - generic [ref=e462]:
                - generic [ref=e463]: Email *
                - textbox "Email" [ref=e465]:
                  - /placeholder: ""
              - generic [ref=e466]:
                - generic [ref=e467]: Country of Residence *
                - generic [ref=e468]:
                  - combobox "Country of Residence" [ref=e469] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "Canada"
                    - option "United States"
                    - option "Other"
                  - generic:
                    - img
              - generic [ref=e470]:
                - generic [ref=e471]: Zip/Postal Code *
                - textbox "Zip/Postal Code" [ref=e473]:
                  - /placeholder: ""
              - generic [ref=e474]:
                - generic [ref=e475]: Phone number
                - textbox "Phone number" [ref=e477]:
                  - /placeholder: ""
              - generic [ref=e478]:
                - generic [ref=e479]: When do you want to move into your home?
                - generic [ref=e480]:
                  - combobox "When do you want to move into your home?" [ref=e481] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "0-3 Months"
                    - option "3-6 Months"
                    - option "6-12 Months"
                    - option "12+ Months"
                  - generic:
                    - img
              - generic [ref=e482]:
                - generic [ref=e483]: How many bedrooms do you need?
                - generic [ref=e484]:
                  - combobox "How many bedrooms do you need?" [ref=e485] [cursor=pointer]:
                    - option [disabled] [selected]
                    - option "1"
                    - option "2"
                    - option "3"
                    - option "4"
                    - option "5+"
                  - generic:
                    - img
              - generic [ref=e486]:
                - generic [ref=e487]: What is your budget?
                - generic [ref=e488]:
                  - combobox "What is your budget?" [ref=e489] [cursor=pointer]:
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
              - generic [ref=e491] [cursor=pointer]:
                - checkbox "I am a Real Estate Agent" [ref=e492]
                - generic [ref=e493]: I am a Real Estate Agent
              - generic [ref=e495] [cursor=pointer]:
                - 'checkbox "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our SMS Privacy Notice ; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our Privacy Notice , SMS Privacy Notice , SMS Terms of Service , and/or Contact Us ." [ref=e496]'
                - generic [ref=e497]:
                  - text: "By entering my phone number and/or email address and checking the box, I confirm I would like to receive promotional emails and/or text messages (SMS) from Mattamy Homes and its affiliates. Msg/data rates may apply. Consent is not a condition of purchase. I can opt out anytime (i.e. SMS: reply STOP or use any other method described in our"
                  - link "SMS Privacy Notice" [ref=e498]:
                    - /url: /sms-privacy-policy
                  - text: "; email: use unsubscribe link). Mattamy and our providers may collect campaign engagement data to improve our marketing efforts. For more information, see our"
                  - link "Privacy Notice" [ref=e499]:
                    - /url: /privacy-policy
                  - text: ","
                  - link "SMS Privacy Notice" [ref=e500]:
                    - /url: /sms-privacy-policy
                  - text: ","
                  - link "SMS Terms of Service" [ref=e501]:
                    - /url: /sms-terms-of-service
                  - text: ", and/or"
                  - link "Contact Us" [ref=e502]:
                    - /url: /contact-us
                  - text: .
              - button "SUBMIT" [ref=e504] [cursor=pointer]
      - generic [ref=e507]:
        - generic [ref=e508] [cursor=pointer]:
          - generic [ref=e509]:
            - generic [ref=e510]: New home rebates available!
            - img "Click Here New home rebates available!" [ref=e512]
          - button "Get Rebate Estimate" [ref=e513]:
            - generic [ref=e514]: Get Rebate Estimate
        - button "x" [ref=e515] [cursor=pointer]
      - button "View promotions" [ref=e517] [cursor=pointer]:
        - generic [ref=e518]: View promotions
        - img [ref=e519]
    - contentinfo "footer" [ref=e521]:
      - generic [ref=e523]:
        - generic [ref=e524]:
          - generic [ref=e525]:
            - heading "Explore" [level=2] [ref=e526]
            - list [ref=e528]:
              - listitem [ref=e529]:
                - link "Mattamy Homes USA" [ref=e530] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/us
              - listitem [ref=e531]:
                - link "Mattamy Homes Canada" [ref=e532] [cursor=pointer]:
                  - /url: https://mattamyhomes.com/ca
              - listitem [ref=e533]:
                - link "Design Studio" [ref=e534] [cursor=pointer]:
                  - /url: /design-studio
              - listitem [ref=e535]:
                - link "Customer Care" [ref=e536] [cursor=pointer]:
                  - /url: /customer-care
          - generic [ref=e538]:
            - heading "About Mattamy" [level=2] [ref=e539]
            - list [ref=e541]:
              - listitem [ref=e542]:
                - link "About Us" [ref=e543] [cursor=pointer]:
                  - /url: /about/about-mattamy
              - listitem [ref=e544]:
                - link "Contact Us" [ref=e545] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e546]:
                - link "Careers" [ref=e547] [cursor=pointer]:
                  - /url: /about/careers
              - listitem [ref=e548]:
                - link "Media and Investor Relations" [ref=e549] [cursor=pointer]:
                  - /url: /about/media-and-investor-relations
          - generic [ref=e551]:
            - heading "Connect With Us" [level=2] [ref=e552]
            - generic [ref=e554]:
              - link "Facebook (opens in a new tab)" [ref=e555] [cursor=pointer]:
                - /url: https://www.facebook.com/MattamyHomes
                - img [ref=e556]
              - link "Instagram (opens in a new tab)" [ref=e558] [cursor=pointer]:
                - /url: https://www.instagram.com/mattamyhomes/
                - img [ref=e559]
              - link "Youtube (opens in a new tab)" [ref=e561] [cursor=pointer]:
                - /url: https://www.youtube.com/user/MattamyHomesOnline
                - img [ref=e562]
              - link "Pinterest (opens in a new tab)" [ref=e564] [cursor=pointer]:
                - /url: https://www.pinterest.com/mattamyhomes/
                - img [ref=e565]
              - link "Linkedin (opens in a new tab)" [ref=e567] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/mattamy-homes
                - img [ref=e568]
        - generic [ref=e571]:
          - paragraph [ref=e572]:
            - link "Accessibility" [ref=e573] [cursor=pointer]:
              - /url: /accessibility
              - text: Accessibility
              - generic [ref=e574]: "|"
            - button "Cookie Settings" [ref=e575] [cursor=pointer]:
              - text: Cookie Settings
              - generic [ref=e576]: "|"
            - link "Legal Disclaimers" [ref=e577] [cursor=pointer]:
              - /url: /legal-disclaimers
              - text: Legal Disclaimers
              - generic [ref=e578]: "|"
            - link "Privacy Notice" [ref=e579] [cursor=pointer]:
              - /url: /privacy-policies
              - text: Privacy Notice
              - generic [ref=e580]: "|"
            - link "Terms and Conditions" [ref=e581] [cursor=pointer]:
              - /url: /terms-and-conditions
          - paragraph [ref=e582]: ©2026 Mattamy Homes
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