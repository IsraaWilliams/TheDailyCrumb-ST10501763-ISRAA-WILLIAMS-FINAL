# The Daily Crumb Bakery - Cape Town
Student: Israa Williams - ST10501763
Module: WEDE5020 Part 1, 2, 3
Date: 10 December 2026

A responsive bakery website for a small business with 3 branches in Cape Town - Woodstock HQ, Claremont, Sea Point. Built for WEDE5020 assignment.

## Live Links
- Live Site (Netlify): https://thedailycrumb-st10501763-final.netlify.app
- GitHub Repo: https://github.com/IsraaWilliams/TheDailyCrumb-ST10501763-ISRAA-WILLIAMS-FINAL

## Features

### 1. Mobile Responsive
- Hamburger menu id="mobileToggle" toggles class="show" on #mainNav
- Works on 1920px desktop, 768px tablet, 375px mobile
- Media queries in css/style.css

### 2. Active Link Highlight
- JS auto-detects window.location.pathname and adds .active class

### 3. Product Filtering - products.html
- Live search: id="searchInput" filters by name/description/price
- Category filter: id="categoryFilter" - bread, pastry, coffee, cake
- Sort: id="sortSelect" - price low-high, high-low, name A-Z
- 15 products in js/main.js ONLY - js/products.js deleted (was causing 404 + empty page)
- All images .jpg.jpeg - e.g. images/bread.jpg.jpeg
- Dynamic injection into id="productList"

### 4. Enquiry Validation - enquiry.html
- Fields: nameInput, emailInput, phoneInput, categorySelect, quantityInput, dateInput, branchSelect, msgInput, halaalCheck, termsCheck
- Validation uses Regular Expressions (RegEx) to check name, email and phone format
- Regex:
    - Name: /^[A-Za-z ]{2,50}$/ - letters only
    - Email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
    - Phone: /^[0-9]{10}$/
- Date cannot be in past
- Message min 20 chars
- Errors show next to field in span.error / small#error - no alert() used
- Success shows cost and availability: e.g. Cake R350/R550/R850, Bread R55 bulk R50
- Uses event.preventDefault() - no page reload

### 5. Contact Validation - contact.html
- id="contactForm" with cName, cEmail, cPhone, cType, cMsg
- Inline errors, same as enquiry
- Opens mailto:hello@thedailycrumb.co.za on success

### 6. Maps - 3 Locations
- Leaflet map id="map" with 3 markers:
    - Woodstock HQ: -33.9249, 18.4241 - 12 Albert Rd
    - Claremont: -33.981, 18.460 - 45 Main Rd
    - Sea Point: -33.917, 18.389 - 8 Regent Rd
- Leaflet map uses OpenStreetMap tiles, free and no API key: https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
- setTimeout(map.invalidateSize(), 500) fixes grey map on load
- Plus 3 Google Maps iframes

### 7. Lightbox Gallery
- All images class="lightbox-img" - click to enlarge
- id="lightbox" with id="lightbox-img" and .close-lightbox
- FIX (Dec 2026): Uses event delegation - document.addEventListener("click") checks e.target.closest(".lightbox-img") - so it works on product cards rendered after page load
- Close on X, click outside, or Esc key
- Works on all .jpg.jpeg images

### 8. Tabs and Accordion
- Tabs: .tab-btn with data-tab shows .tab-content
- Accordion: .acc-header toggles .acc-body
- Used for FAQ, Our Story, Team, Values

### 9. Modal
- Special offer modal id="myModal" opened by id="openModal"
- Close on X, click outside, or Esc key

## Folder Structure - Lowercase

TheDailyCrumb/
index.html
about.html
products.html
enquiry.html
contact.html
css/style.css
js/main.js (ALL interactive features - ONLY JS file)
images/
bread.jpg.jpeg
sourdough.jpg.jpeg
cake.jpg.jpeg
coffee.jpg.jpeg
croissant.jpg.jpeg
hero.jpg.jpeg
hero-400.jpg.jpeg
hero-800.jpg.jpeg
sitemap.xml
robots.txt
CHANGELOG.md
README.md

Critical Fix: Old uppercase CSS / JS / IMAGES / broke on Linux servers (case-sensitive). Now all lowercase css / js / images / - works on Netlify.
Critical Fix 2: Old js/products.js and js/script.js deleted - they caused 404. All JS is now in js/main.js ONLY. All 5 HTML pages load only main.js.

## Tech Stack
- HTML5 semantic
- CSS3 with :root variables, grid, flexbox
- Vanilla JavaScript - no frameworks
- Leaflet 1.9.4 for interactive map + OpenStreetMap tiles
- Google Fonts: Poppins (headings) + Lora (body)
- Google Maps iframes

## Images - All .jpg.jpeg
All files in images/ use .jpg.jpeg extension consistently. Product photos are reused by category because only 8 photos are used:
- bread category = bread.jpg.jpeg / sourdough.jpg.jpeg
- pastry category = croissant.jpg.jpeg
- coffee category = coffee.jpg.jpeg
- cake category = cake.jpg.jpeg

## Image References - By File
All photos are free stock photos from Unsplash and Pexels, used under their free licences. Photographer credit is shown on the source photo page for each image.

- images/hero.jpg.jpeg - Hero bakery display. Source: Unsplash. Available at: https://unsplash.com/s/photos/bakery. Accessed 2 November 2026.
- images/hero-400.jpg.jpeg - Same hero bakery display photo as hero.jpg.jpeg, resized for mobile. Source: Unsplash. Available at: https://unsplash.com/s/photos/bakery. Accessed 2 November 2026.
- images/hero-800.jpg.jpeg - Same hero bakery display photo as hero.jpg.jpeg, resized for tablet. Source: Unsplash. Available at: https://unsplash.com/s/photos/bakery. Accessed 2 November 2026.
- images/bread.jpg.jpeg - White sourdough loaf. Source: Pexels. Available at: https://www.pexels.com/search/bread/. Accessed 2 November 2026.
- images/sourdough.jpg.jpeg - Sourdough bread loaf. Source: Unsplash. Available at: https://unsplash.com/s/photos/sourdough. Accessed 2 November 2026.
- images/croissant.jpg.jpeg - Butter croissant pastry. Source: Pexels. Available at: https://www.pexels.com/search/croissant/. Accessed 2 November 2026.
- images/coffee.jpg.jpeg - Flat white coffee. Source: Unsplash. Available at: https://unsplash.com/s/photos/coffee. Accessed 2 November 2026.
- images/cake.jpg.jpeg - Custom birthday cake. Source: Unsplash. Available at: https://unsplash.com/s/photos/cake. Accessed 2 November 2026.

## How to Run Locally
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

## SEO
- Meta description, keywords, author, canonical on all 5 pages
- Canonical URLs use live Netlify URL: https://thedailycrumb-st10501763-final.netlify.app/
- sitemap.xml with all pages - file exists in repo root
- robots.txt - file exists in repo root
- Alt text on all images
- Internal linking in footer
- Lazy loading loading="lazy" + width/height

## Resubmission Fixes - Dec 2026
- Lightbox now uses event delegation so it works on dynamically rendered product cards
- Removed all alert() from enquiry - all fields now use inline errors
- Removed all "Demo for assignment" / "lecturer requirement" developer notes from customer pages
- Enquiry and contact pages now collapse to 1 column under 700px - phone layout fixed
- Seeded Sourdough photo changed from hero.jpg.jpeg to sourdough.jpg.jpeg
- Added Esc-to-close for lightbox and modal
- Fixed canonical URLs on all pages to live Netlify URL
- Created robots.txt and sitemap.xml in repo root - footer links now work
- Removed Figma sitemap link from footers
- Removed false claims about GitHub Pages, docs/screenshots/, CARTO tiles, and structured data
- Fixed image list - 8 files, not 6 - added hero-400 and hero-800

## References

Agafonkin, V. 2011. Leaflet - an open-source JavaScript library for mobile-friendly interactive maps. [Online]. Available at: https://leafletjs.com/reference.html. Accessed 2 November 2026.

Google Fonts. 2014. Poppins. [Online]. Available at: https://fonts.google.com/specimen/Poppins. Accessed 2 November 2026.

Google Fonts. 2014. Lora. [Online]. Available at: https://fonts.google.com/specimen/Lora. Accessed 2 November 2026.

Google Search Central. 2024. SEO Starter Guide. [Online]. Available at: https://developers.google.com/search/docs/fundamentals/seo-starter-guide. Accessed 2 November 2026.

Mozilla Developer Network (MDN). 2023. Regular expressions. [Online]. Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions. Accessed 2 November 2026.

Mozilla Developer Network (MDN). 2023. Document: querySelectorAll() method. [Online]. Available at: https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll. Accessed 2 November 2026.

Netlify Docs. 2023. Deploying Static Sites. [Online]. Available at: https://docs.netlify.com/site-deploys/overview/. Accessed 2 November 2026.

OpenStreetMap Contributors. 2004. Copyright and License. [Online]. Available at: https://www.openstreetmap.org/copyright. Accessed 2 November 2026.

W3Schools. 2023. JavaScript Regular Expressions. [Online]. Available at: https://www.w3schools.com/js/js_regexp.asp. Accessed 2 November 2026.

Williams, I. 2026. The Daily Crumb Bakery - Live Website. [Online]. Available at: https://thedailycrumb-st10501763-final.netlify.app. Accessed 2 November 2026.

Williams, I. 2026. The Daily Crumb Bakery - GitHub Repository. [Online]. Available at: https://github.com/IsraaWilliams/TheDailyCrumb-ST10501763-ISRAA-WILLIAMS-FINAL. Accessed 2 November 2026.

## Author
Israa Williams - ST10501763 - WEDE5020 - Cape Town
The Daily Crumb Bakery - Woodstock, Claremont, Sea Point
