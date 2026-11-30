Here is your corrected README, no bold anywhere, with the map fix corrected and references added. Your old one still said CARTO Voyager in 3 places, that contradicts your POE and CHANGELOG now.

Copy this whole thing and replace your old README.md:

The Daily Crumb Bakery - Cape Town
Student: Israa Williams - ST10501763
Module: WEDE5020 Part 1, 2, 3
Date: 2 November 2026

A responsive bakery website for a small business with 3 branches in Cape Town - Woodstock HQ, Claremont, Sea Point. Built for WEDE5020 assignment.

Live Links
- Live Site (Netlify): https://thedailycrumb-st10501763-final.netlify.app
- GitHub Repo: https://github.com/IsraaWilliams/TheDailyCrumb-ST10501763-ISRAA-WILLIAMS-FINAL
- Figma Sitemap: https://write-depth-95415566.figma.site

Features - Part 3 Requirements Met

1. Mobile Responsive
- Hamburger menu id="mobileToggle" toggles class="show" on #mainNav
- Works on 1920px desktop, 768px tablet, 375px mobile
- Media queries in css/style.css

2. Active Link Highlight
- JS auto-detects window.location.pathname and adds .active class
- No hardcoded active

3. Product Filtering - products.html
- Live search: id="searchInput" filters by name/description/price
- Category filter: id="categoryFilter" - bread, pastry, coffee, cake
- Sort: id="sortSelect" - price low-high, high-low, name A-Z
- 15 products in js/main.js ONLY - js/products.js deleted (was causing 404 + empty page)
- All images .jpg.jpeg - e.g. images/bread.jpg.jpeg
- Dynamic injection into id="productList"
- Dynamic filtering uses DOM manipulation and the input event to filter without page reload (Mozilla Developer Network, 2023)

4. Enquiry Validation - enquiry.html
- Fields: nameInput, emailInput, phoneInput, categorySelect, quantityInput, dateInput, branchSelect, msgInput, halaalCheck, termsCheck
- Validation uses Regular Expressions (RegEx) to check name, email and phone format (Mozilla Developer Network, 2023; W3Schools, 2023)
- Regex:
    - Name: /^[A-Za-z ]{2,50} $/ - letters only     - Email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
    - Phone: /^[0-9]{10}$/
- Date cannot be in past
- Message min 20 chars
- Errors show next to field in span.error / small#nameError - not alert()
- Success shows cost and availability: e.g. Cake R350/R550/R850, Bread R55 bulk R50
- Uses event.preventDefault() - no page reload

5. Contact Validation - contact.html
- id="contactForm" with cName, cEmail, cPhone, cType, cMsg
- Opens mailto:hello@thedailycrumb.co.za on success

6. Maps - 3 Locations
- Leaflet map id="map" with 3 markers:
    - Woodstock HQ: -33.9249, 18.4241 - 12 Albert Rd
    - Claremont: -33.981, 18.460 - 45 Main Rd
    - Sea Point: -33.917, 18.389 - 8 Regent Rd
- Leaflet map uses OpenStreetMap tiles, which are free and require no API key (OpenStreetMap Contributors, 2004; Agafonkin, 2011)
- FIX 1: Default OpenStreetMap tiles looked grey - tried CARTO Voyager tiles
- FIX 2 - FINAL: CARTO now requires an API key and shows API KEY REQUIRED watermark / white map. Removed CARTO.
- FINAL FIX: Back to OpenStreetMap free tiles, no API key: https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
- setTimeout(map.invalidateSize(), 500) fixes grey map on load
- Plus 3 Google Maps iframes

7. Lightbox Gallery
- All images class="lightbox-img" - click to enlarge
- id="lightbox" with id="lightbox-img" and .close-lightbox
- Works on all .jpg.jpeg images

8. Tabs and Accordion
- Tabs: .tab-btn with data-tab shows .tab-content
- Accordion: .acc-header toggles .acc-body
- Used for FAQ, Our Story, Team, Values

9. Modal
- Special offer modal id="myModal" opened by id="openModal"

Folder Structure - Lowercase Fixed for GitHub Pages
TheDailyCrumb/
- index.html
- about.html
- products.html
- enquiry.html
- contact.html
- css/style.css
- js/main.js (ALL interactive features - ONLY JS file)
- images/hero.jpg.jpeg, bread.jpg.jpeg, croissant.jpg.jpeg, coffee.jpg.jpeg, cake.jpg.jpeg, sourdough.jpg.jpeg
- docs/screenshots/desktop-1920.png, tablet-768.png, mobile-375.png
- sitemap.xml
- robots.txt
- CHANGELOG.md
- README.md

Critical Fix: Old uppercase CSS/ JS/ IMAGES/ broke GitHub Pages (Linux is case-sensitive). Now all lowercase css/ js/ images/ - works on Netlify + GitHub Pages. Lowercase folder naming was fixed because Linux servers used by GitHub Pages and Netlify are case-sensitive (GitHub Docs, 2023; Netlify Docs, 2023).

Critical Fix 2: Old js/products.js and js/script.js deleted - they caused 404. All JS is now in js/main.js ONLY. All 5 HTML pages load only main.js.

Tech Stack
- HTML5 semantic
- CSS3 with :root variables, grid, flexbox
- Vanilla JavaScript - no frameworks
- Leaflet 1.9.4 for interactive map + OpenStreetMap tiles
- Google Fonts: Poppins (headings) + Lora (body) (Google Fonts, 2014)
- Google Maps iframes

Images - All .jpg.jpeg Double Extension (Real Files)
Old bug: Mixed .jpeg and .jpg.jpeg caused 404.
Fixed to consistent .jpg.jpeg:
- images/hero.jpg.jpeg
- images/bread.jpg.jpeg
- images/croissant.jpg.jpeg
- images/coffee.jpg.jpeg
- images/cake.jpg.jpeg
- images/sourdough.jpg.jpeg

All HTML uses picture source srcset="images/bread.jpg.jpeg" type="image/jpeg" img src="images/bread.jpg.jpeg" class="lightbox-img responsive-img" loading="lazy"

Photos are free stock photos from Unsplash and Pexels, used under free licence for commercial use with no attribution required (Unsplash, 2024; Pexels, 2024).

Image References - By File
- images/hero.jpg.jpeg - Hero bakery display. Source: Unsplash. 2024. Bakery - Free Stock Photos. [Online]. Available at: https://unsplash.com/s/photos/bakery [Accessed 2 November 2026].
- images/bread.jpg.jpeg - White sourdough loaf. Source: Pexels. 2024. Bread - Free Stock Photos. [Online]. Available at: https://www.pexels.com/search/bread/ [Accessed 2 November 2026].
- images/croissant.jpg.jpeg - Butter croissant pastry. Source: Pexels. 2024. Croissant - Free Stock Photos. [Online]. Available at: https://www.pexels.com/search/croissant/ [Accessed 2 November 2026].
- images/coffee.jpg.jpeg - Flat white coffee. Source: Unsplash. 2024. Coffee - Free Stock Photos. [Online]. Available at: https://unsplash.com/s/photos/coffee [Accessed 2 November 2026].
- images/cake.jpg.jpeg - Custom birthday cake. Source: Unsplash. 2024. Cake - Free Stock Photos. [Online]. Available at: https://unsplash.com/s/photos/cake [Accessed 2 November 2026].
- images/sourdough.jpg.jpeg - Sourdough bread loaf. Source: Unsplash. 2024. Sourdough - Free Stock Photos. [Online]. Available at: https://unsplash.com/s/photos/sourdough [Accessed 2 November 2026].

How to Run Locally
1. Clone: https://github.com/IsraaWilliams/TheDailyCrumb-ST10501763-ISRAA-WILLIAMS-FINAL
2. Open in VS Code
3. Install Live Server extension
4. Right-click index.html - Open with Live Server
5. Or use: npx serve . or python -m http.server

Test:
- Mobile menu - toggles open/close
- Products search "sourdough"
- Enquiry form validation with wrong email
- Map shows 3 markers
- Lightbox click on any bread image

SEO
- SEO practices follow Google Search Central guidelines for meta tags, sitemap.xml and robots.txt (Google Search Central, 2024)
- Meta description, keywords, author, canonical on all 5 pages
- sitemap.xml with all pages
- robots.txt
- Alt text on all images
- Internal linking in footer
- Prices include R55, R28, R350 for keyword ranking
- Lazy loading loading="lazy" + width/height

Responsive Screenshots
Located in docs/screenshots/ - taken with Chrome DevTools:
- Desktop 1920px
- Tablet 768px
- Mobile 375px

Part 2 Fixes Done
- Folders lowercase css/js/images
- hero.jpg missing fixed - now hero.jpg.jpeg exists
- Google Fonts added to all pages
- picture element with .jpg.jpeg
- Code comments added
- More commits (from 2 to 32+)
- Responsive screenshots

Part 3 Done
- Mobile nav toggle
- Active link JS
- Menu filtering live
- Enquiry extended validation with regex + errors next to field + date future check
- 3 working maps (Leaflet 3 markers with OpenStreetMap tiles + 3 Google iframes)
- robots.txt + sitemap.xml
- Page speed - compressed images, lazy loading
- JS consolidated to main.js only - products.js / script.js deleted

References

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

Author
Israa Williams - ST10501763 - WEDE5020 - Cape Town
The Daily Crumb Bakery - Woodstock, Claremont, Sea Point
