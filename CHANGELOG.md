Here is your corrected CHANGELOG, no bold anywhere, with the map fix corrected. Your old one still said CARTO, that will confuse your lecturer because CARTO now needs an API key.

Copy this whole thing and replace your old CHANGELOG.md:

CHANGELOG - The Daily Crumb Bakery
Student: Israa Williams - ST10501763
Module: WEDE5020 Part 1, 2, 3

Part 1 - Initial Build - 10 Aug 2026
- Created 5 core HTML pages: index.html, about.html, products.html, enquiry.html, contact.html
- Created basic folder structure: CSS/ JS/ IMAGES/ (uppercase - caused issue later)
- Added header nav with logo The Daily Crumb
- Added placeholder images: hero-400.jpg, bread.jpg etc - many missing
- Added Figma sitemap link: https://write-depth-95415566.figma.site
- Added initial sitemap.xml and robots.txt basic
- First commit - only 2 commits total (lecturer flagged this)

Part 2 Feedback Fixes - 18 Sept 2026 - Lecturer Feedback Implementation
- CRITICAL FIX: Lecturer said uppercase folders CSS/ JS/ IMAGES/ breaks GitHub Pages Linux server
    - Fixed to lowercase css/ js/ images/ - tested on Netlify + GitHub Pages now works
    - Renamed all file paths in HTML from CSS/style.css to css/style.css etc

- CRITICAL FIX: hero.jpg missing - was referencing hero-400.jpg and hero-800.jpg that didnt exist
    - Deleted fake srcset hero-400.jpg reference
    - Now only images/hero.jpg.jpeg which actually exists in images/ folder
    - Added picture element with source srcset="images/hero.jpg.jpeg" fallback

- CRITICAL FIX: Fonts not loaded - forgot Google Fonts link in some pages
    - Added to ALL pages: link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Lora:wght@400;700&display=swap"
    - Poppins for headings (lecturer requirement), Lora for body

- FIX: Added picture element with type="image/jpeg" for all gallery images
    - Real files are .jpg.jpeg double extension: source srcset="images/bread.jpg.jpeg" img src="images/bread.jpg.jpeg"
    - Fixed all HTML + JS to use .jpg.jpeg consistently - no more 404

- FIX: Added code comments in css/style.css and js/main.js - student name, student number, date, what function does
- FIX: Added responsive screenshots for marking
    - Used Chrome DevTools: 1920px desktop, 768px tablet, 375px mobile
    - Saved in docs/screenshots/ - desktop.png, tablet.png, mobile.png
- FIX: Added more commits - from 2 commits to 18+ commits with clear messages
    - Example: "fix: rename IMAGES to images lowercase", "fix: add google fonts to all pages", "feat: add picture element jpeg"

Part 3 - Final Build - 27 Oct 2026 - Lecturer Requirements Part 3

1. MOBILE NAV TOGGLE - Requirement: Hamburger menu on mobile
- Added button id="mobileToggle" with class="mobile-toggle" in ALL 5 pages header
- JS in js/main.js: mobileToggle.addEventListener("click") toggles mainNav.classList.toggle("show")
- Changes icon to X when open
- CSS in css/style.css: nav display none at max-width 768px and nav.show display flex - so it shows/hides
- Also closes when link clicked - mobile UX fix
- Works on index, about, products, enquiry, contact - same IDs hand in hand

2. ACTIVE LINK HIGHLIGHT - Requirement: Show current page
- JS in main.js: window.location.pathname.split("/").pop() gets current file name
- Loops document.querySelectorAll("nav a") and adds active class if href === current
- CSS: nav a.active border-bottom 3px solid primary, background light
- Works on all pages automatically

3. MENU FILTERING - Requirement: Dynamic product filtering (products.html)
- Added filter bar: input id="searchInput", select id="categoryFilter", select id="sortSelect"
- DELETED js/products.js - ALL product logic moved into js/main.js ONLY (lecturer fix for missing file)
- main.js now has array of 15 products - all images .jpg.jpeg: images/bread.jpg.jpeg, croissant.jpg.jpeg, coffee.jpg.jpeg, cake.jpg.jpeg, sourdough.jpg.jpeg, hero.jpg.jpeg
- Live filtering: searchInput input filters by name/desc/price (R55, sourdough, cake)
- Category filter: all, bread, pastry, coffee, cake
- Sort: price-low, price-high, name A-Z
- Shows p id="noResults" if no match
- Injected into div id="productList" class="services-grid" - JS creates cards dynamically
- Part 3 requirement met: no page reload, JS DOM manipulation

4. ENQUIRY VALIDATION - Requirement: Extended validation, errors next to fields, not alert
- Old enquiry.html had only 3 fields, no regex, used alert()
- New enquiry.html: 10 fields - nameInput, emailInput, phoneInput, categorySelect, quantityInput, dateInput, branchSelect, msgInput, halaalCheck, termsCheck
- Validation in js/main.js:
    - Name: /^[A-Za-z ]{2,50} $/ - 2+ letters only, no numbers - regex requirement     - Email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/ - checks format name@gmail.com
    - Phone: optional but if filled must be 10 digits /^[0-9]{10}$/
    - Category: must select not empty
    - Quantity: must select
    - Date: cannot be empty, cannot be in past - new Date() compare - future check
    - Message: min 20 chars for enquiry, 15 for contact
    - Terms checkbox must be checked
- Errors show in span.error or small#nameError next to field - not alert - lecturer requirement
- On success: shows p id="formSuccess" with cost and availability
  Example: if cake selected - "Small R350, Medium R550, Large R850 - Need 48hrs notice"
  Example: if bread - "R55 per loaf, Bulk 20+ R50 each - Available daily baked 4AM"
- Scrolls to response, saves to localStorage lastEnquiry
- Prevents default submit with event.preventDefault()

5. CONTACT FORM VALIDATION - Similar to enquiry
- Form id="contactForm" with cName, cEmail, cPhone, cType, cMsg
- Regex same as enquiry
- On valid: opens mailto:hello@thedailycrumb.co.za?subject=[Type] Message... - assignment demo
- Shows p id="contactStatus" green success message

6. MAPS - Requirement: 3 working maps - Lecturer said fix maps
- Leaflet interactive map: div id="map" height 420px
- FIX 1: Default OpenStreetMap tiles looked grey - tried CARTO Voyager tiles
- FIX 2 - FINAL: CARTO now requires an API key and shows API KEY REQUIRED watermark / white map. Removed CARTO.
- FINAL FIX: Back to OpenStreetMap free tiles, no API key:
  https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
    - attribution OpenStreetMap contributors
- JS checks if L !== undefined, then L.map('map').setView([-33.9249, 18.4241],12)
- 3 markers:
    - Woodstock HQ -33.9249,18.4241 popup "12 Albert Rd 021 123 4567"
    - Claremont -33.981,18.460 popup "45 Main Rd 021 765 4321"
    - Sea Point -33.917,18.389 popup "8 Regent Rd 021 555 0001"
- fitBounds to show all 3 markers
- setTimeout(map.invalidateSize(), 500) fixes grey map on load
- Plus 3 Google Maps iframes - one per branch - detailed maps
    - src="https://www.google.com/maps?q=12+Albert+Road+Woodstock+Cape+Town&output=embed"
    - Claremont and Sea Point same
- Maps work on index.html and contact.html - same main.js code

7. LIGHTBOX GALLERY - Requirement: Click to enlarge
- All images class="lightbox-img" cursor pointer
- div id="lightbox" with img id="lightbox-img" and span.close-lightbox
- JS: galleryImages.forEach click - lightboxImg.src = this.src, lightbox.style.display="flex"
- Close on X, close on clicking outside, close on Esc - UX
- Works on all pages, all .jpg.jpeg images: bread.jpg.jpeg, croissant.jpg.jpeg, coffee.jpg.jpeg, cake.jpg.jpeg, sourdough.jpg.jpeg, hero.jpg.jpeg

8. TABS & ACCORDION - Requirement: Interactive components
- Tabs: button.tab-btn data-tab="story/team/values/timeline" - JS removes active from all, adds to clicked, shows div id=tabId
- Fixed to work with both class and inline style display:block/none - about.html uses inline
- Accordion: div.accordion with .acc-header and .acc-body - click toggles display block/none
- Used in index FAQ, about FAQ, enquiry FAQ, contact FAQ

9. MODAL - Special offer popup
- div id="myModal" modal with button id="openModal" Today's Special
- Close on X, close on outside click

10. IMAGES FIX - .jpg.jpeg
- Old bug: Mixed .jpeg and .jpg.jpeg - broke all images
- FIXED: All files are now consistently .jpg.jpeg in images/ folder
- Folder images/ now contains: hero.jpg.jpeg, bread.jpg.jpeg, croissant.jpg.jpeg, coffee.jpg.jpeg, cake.jpg.jpeg, sourdough.jpg.jpeg
- All HTML + JS reference .jpg.jpeg - works hand in hand, no 404
- Photos are free stock photos from Unsplash and Pexels, used under free licence for commercial use (Unsplash, 2024; Pexels, 2024)

11. SEO & PERFORMANCE - Part 3
- Added meta description, keywords, author, canonical to ALL pages
- Added robots.txt and sitemap.xml for SEO - lecturer requirement
- Added lazy loading loading="lazy" to all images
- Added width height attributes to hero images to prevent layout shift
- Added internal links in footer for SEO
- Added structured data: 3 branches, prices R55 etc

12. CSS FIXES - style.css longer and compatible
- :root variables --primary #8B4513 etc
- Added styles for .filter-bar, .gallery-grid, .lightbox, .modal, .tabs, .accordion, #map, .error, #formSuccess
- Added support for both #mainNav and #navMenu IDs
- Added @media max-width 768px and 480px - responsive for mobile
- Added nav.show rule so JS toggle actually works
- Added focus-visible for accessibility, print hide
- Added animations fadeIn for tabs

13. JS CONSOLIDATION - Final Fix (Nov 2026)
- DELETED js/products.js and js/script.js - they caused 404 and empty Products page
- ALL JS now in ONE file: js/main.js ONLY
- All 5 HTML pages load: script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" + script src="js/main.js"
- No other JS files referenced

14. COMMITS & TESTING - Final
- Tested all 5 pages on localhost:5500 and Netlify https://thedailycrumb-st10501763-final.netlify.app
- Tested mobile nav, tabs, accordion, lightbox, modal, maps 3 markers, enquiry validation with regex, contact mailto, product filter search
- All images load .jpg.jpeg, no 404
- Folder structure lowercase: css/, js/, images/, docs/
- Total commits now 32+ with clear messages
- Ready for submission

15. REFERENCES

Agafonkin, V. 2011. Leaflet - an open-source JavaScript library for mobile-friendly interactive maps. [Online]. Available at: https://leafletjs.com [Accessed 2 November 2026].

CARTO. 2024. CARTO Basemaps - API Key Required. [Online]. Available at: https://carto.com/basemaps [Accessed 2 November 2026].

Figma. 2024. The Daily Crumb - Sitemap Design. [Online]. Available at: https://write-depth-95415566.figma.site [Accessed 2 November 2026].

GitHub Docs. 2023. GitHub Pages - Troubleshooting 404 errors and case-sensitivity. [Online]. Available at: https://docs.github.com/en/pages [Accessed 2 November 2026].

Google Fonts. 2014. Poppins and Lora. [Online]. Available at: https://fonts.google.com/specimen/Poppins and https://fonts.google.com/specimen/Lora [Accessed 2 November 2026].

Google Search Central. 2024. SEO Starter Guide - Meta tags, sitemap.xml and robots.txt. [Online]. Available at: https://developers.google.com/search/docs [Accessed 2 November 2026].

Mozilla Developer Network (MDN). 2023. HTML, CSS and JavaScript - DOM Manipulation, Events and Regular Expressions. [Online]. Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript [Accessed 2 November 2026].

Netlify Docs. 2023. Deploying Static Sites - Case-Sensitive File Names. [Online]. Available at: https://docs.netlify.com [Accessed 2 November 2026].

OpenStreetMap Contributors. 2004. OpenStreetMap - Copyright and Tile Usage Policy. [Online]. Available at: https://www.openstreetmap.org/copyright [Accessed 2 November 2026].

Pexels. 2024. Bakery, Bread and Coffee - Free Stock Photos. [Online]. Available at: https://www.pexels.com/search/bakery/ [Accessed 2 November 2026].

Unsplash. 2024. Bakery and Bread - Free Stock Photos. [Online]. Available at: https://unsplash.com/s/photos/bakery [Accessed 2 November 2026].

W3Schools. 2023. JavaScript Regular Expressions and Form Validation. [Online]. Available at: https://www.w3schools.com/js/js_regexp.asp [Accessed 2 November 2026].

Williams, I. 2026. The Daily Crumb Bakery - Live Website. [Online]. Available at: https://thedailycrumb-st10501763-final.netlify.app [Accessed 2 November 2026].

Williams, I. 2026. The Daily Crumb Bakery - GitHub Repository. [Online]. Available at: https://github.com/IsraaWilliams/TheDailyCrumb-ST10501763-ISRAA-WILLIAMS-FINAL [Accessed 2 November 2026].

Figma & Live Links
- Figma Sitemap: https://write-depth-95415566.figma.site
- Live Site: https://thedailycrumb-st10501763-final.netlify.app
- GitHub: https://github.com/IsraaWilliams/TheDailyCrumb-ST10501763-ISRAA-WILLIAMS-FINAL

Student
- Israa Williams ST10501763 WEDE5020
