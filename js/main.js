// The Daily Crumb - Part 3 JS - FINAL FIXED
// Student: Israa Williams - ST10501763 - WEDE5020
// ONLY JS FILE - all pages use this file only

console.log("main.js loaded - ST10501763 - all pages");

// ===================== MOBILE NAV =====================
var mobileBtn = document.getElementById("mobileToggle") || document.getElementById("navToggle");
var navBar = document.getElementById("mainNav") || document.getElementById("navMenu");

if(mobileBtn && navBar){
    mobileBtn.addEventListener("click", function(){
        if(navBar.classList.contains("show")){
            navBar.classList.remove("show");
            mobileBtn.innerHTML = "☰";
        } else {
            navBar.classList.add("show");
            mobileBtn.innerHTML = "✕";
        }
    });
}

var navLinks = document.querySelectorAll("#mainNav a, #navMenu a");
navLinks.forEach(function(link){
    link.addEventListener("click", function(){
        if(navBar && navBar.classList.contains("show")){
            navBar.classList.remove("show");
            if(mobileBtn) mobileBtn.innerHTML = "☰";
        }
    });
});

// ===================== ACTIVE LINK =====================
var current = window.location.pathname.split("/").pop();
if(current === "" || current === undefined){
    current = "index.html";
}
var allNavLinks = document.querySelectorAll("nav a, #mainNav a, #navMenu a");
for(var i=0; i<allNavLinks.length; i++){
    var href = allNavLinks[i].getAttribute("href");
    if(href === current){
        allNavLinks[i].classList.add("active");
    }
}

// ===================== TABS =====================
var tabButtons = document.querySelectorAll(".tab-btn");
for(let j=0; j<tabButtons.length; j++){
    tabButtons[j].addEventListener("click", function(){
        for(let k=0;k<tabButtons.length;k++){
            tabButtons[k].classList.remove("active");
        }
        var allContents = document.querySelectorAll(".tab-content");
        for(let l=0;l<allContents.length;l++){
            allContents[l].classList.remove("active");
            allContents[l].style.display = "none";
        }
        this.classList.add("active");
        var tabId = this.getAttribute("data-tab");
        var content = document.getElementById(tabId);
        if(content){
            content.classList.add("active");
            content.style.display = "block";
        }
    });
}

// ===================== ACCORDION FAQ =====================
var accHeaders = document.querySelectorAll(".acc-header");
accHeaders.forEach(function(header){
    header.addEventListener("click", function(){
        var body = this.nextElementSibling;
        if(!body) return;
        if(body.style.display === "block"){
            body.style.display = "none";
        } else {
            document.querySelectorAll(".acc-body").forEach(function(b){ b.style.display = "none"; });
            body.style.display = "block";
        }
    });
});

// ===================== MODAL =====================
var modal = document.getElementById("myModal");
var openBtn = document.getElementById("openModal");
if(modal && openBtn){
    openBtn.onclick = function(){
        modal.style.display = "block";
    }
    var closeBtn = document.querySelector(".close");
    if(closeBtn){
        closeBtn.onclick = function(){
            modal.style.display = "none";
        }
    }
    window.addEventListener("click", function(e){
        if(e.target == modal){
            modal.style.display = "none";
        }
    });
}

// ===================== LIGHTBOX =====================
var lightbox = document.getElementById("lightbox");
var lightboxImg = document.getElementById("lightbox-img");
var galleryImages = document.querySelectorAll(".lightbox-img");

if(lightbox && lightboxImg){
    galleryImages.forEach(function(img){
        img.style.cursor = "pointer";
        img.addEventListener("click", function(){
            lightboxImg.src = this.src;
            lightbox.style.display = "flex";
        });
    });
    var closeLight = document.querySelector(".close-lightbox");
    if(closeLight){
        closeLight.addEventListener("click", function(){
            lightbox.style.display = "none";
        });
    }
    lightbox.addEventListener("click", function(e){
        if(e.target === lightbox){
            lightbox.style.display = "none";
        }
    });
}

// ===================== LEAFLET MAP - FIXED - OpenStreetMap - NO API KEY =====================
var mapDiv = document.getElementById("map");
if(mapDiv && typeof L !== "undefined"){
    var map = L.map('map').setView([-33.9249, 18.4241], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    var woodstock = L.marker([-33.9249, 18.4241]).addTo(map)
        .bindPopup("<b>Woodstock HQ - Main Bakery</b><br>12 Albert Road<br>021 123 4567<br>Open 6AM-4PM<br><b>Bakes at 4AM</b>").openPopup();

    var claremont = L.marker([-33.981, 18.460]).addTo(map)
        .bindPopup("<b>Claremont Branch</b><br>45 Main Road<br>021 765 4321<br>Mon-Sat 6AM-3PM");

    var seaPoint = L.marker([-33.917, 18.389]).addTo(map)
        .bindPopup("<b>Sea Point Branch</b><br>8 Regent Road<br>021 555 0001<br>Mon-Sun 6AM-5PM");

    var group = new L.featureGroup([woodstock, claremont, seaPoint]);
    map.fitBounds(group.getBounds().pad(0.2));

    setTimeout(function(){ map.invalidateSize(); }, 500);
} else if(mapDiv){
    console.log("Leaflet not loaded - check CDN");
}

// ===================== PRODUCTS - 15 REAL PRODUCTS - products.html =====================
var productList = document.getElementById("productList");
if(productList){
    var products = [
        {id:1, name:"White Sourdough Loaf", category:"bread", price:55, desc:"Fermented 48hrs, crispy crust, soft inside. Most popular.", img:"images/bread.jpg.jpeg"},
        {id:2, name:"Wholewheat Sourdough", category:"bread", price:60, desc:"Healthy wholewheat, high fibre, nutty taste.", img:"images/sourdough.jpg.jpeg"},
        {id:3, name:"Rye Sourdough", category:"bread", price:65, desc:"Dark rye flour, strong taste, dense crumb.", img:"images/bread.jpg.jpeg"},
        {id:4, name:"Seeded Sourdough", category:"bread", price:68, desc:"Sunflower, pumpkin seeds, healthy crunch.", img:"images/hero.jpg.jpeg"},
        {id:5, name:"Butter Croissant", category:"pastry", price:28, desc:"French butter, 27 flaky layers, baked 5AM.", img:"images/croissant.jpg.jpeg"},
        {id:6, name:"Pain au Chocolat", category:"pastry", price:32, desc:"Dark chocolate inside croissant dough.", img:"images/croissant.jpg.jpeg"},
        {id:7, name:"Cinnamon Bun", category:"pastry", price:35, desc:"Cinnamon swirl with sugar glaze.", img:"images/croissant.jpg.jpeg"},
        {id:8, name:"Almond Croissant", category:"pastry", price:38, desc:"Almond filling, flaked almonds on top.", img:"images/croissant.jpg.jpeg"},
        {id:9, name:"Flat White Coffee", category:"coffee", price:32, desc:"Single origin Ethiopian beans, creamy milk.", img:"images/coffee.jpg.jpeg"},
        {id:10, name:"Cappuccino", category:"coffee", price:32, desc:"Foamy milk, espresso shot, latte art.", img:"images/coffee.jpg.jpeg"},
        {id:11, name:"Americano", category:"coffee", price:28, desc:"Black coffee, hot water, strong.", img:"images/coffee.jpg.jpeg"},
        {id:12, name:"Latte", category:"coffee", price:34, desc:"More milk, less foam, smooth taste.", img:"images/coffee.jpg.jpeg"},
        {id:13, name:"Custom Birthday Cake Small", category:"cake", price:350, desc:"From R350 small serves 6, 48hr notice, Halaal option.", img:"images/cake.jpg.jpeg"},
        {id:14, name:"Custom Birthday Cake Medium", category:"cake", price:550, desc:"Medium serves 12 people, custom design.", img:"images/cake.jpg.jpeg"},
        {id:15, name:"Custom Wedding Cake Large", category:"cake", price:850, desc:"Large wedding cake from R850, quote on enquiry.", img:"images/cake.jpg.jpeg"}
    ];

    var searchInput = document.getElementById("searchInput");
    var categoryFilter = document.getElementById("categoryFilter");
    var sortSelect = document.getElementById("sortSelect");
    var noResults = document.getElementById("noResults");

    function renderProducts(list){
        productList.innerHTML = "";
        if(list.length === 0){
            if(noResults) noResults.style.display = "block";
            return;
        }
        if(noResults) noResults.style.display = "none";
        list.forEach(function(p){
            productList.innerHTML += '<div class="card"><div class="card-body"><img src="' + p.img + '" alt="' + p.name + '" style="width:100%; height:160px; object-fit:cover; border-radius:8px;" class="lightbox-img" loading="lazy"><h3>' + p.name + ' - R' + p.price + '</h3><p>' + p.desc + '</p><p><strong>Category:</strong> ' + p.category + '</p><a href="enquiry.html" class="btn">Order Now</a></div></div>';
        });
    }

    function filterProducts(){
        var search = searchInput ? searchInput.value.toLowerCase() : "";
        var cat = categoryFilter ? categoryFilter.value : "all";
        var sort = sortSelect ? sortSelect.value : "default";
        var filtered = products.filter(function(p){
            var matchSearch = p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search) || ("r" + p.price).includes(search) || ("" + p.price).includes(search);
            var matchCat = cat === "all" || p.category === cat;
            return matchSearch && matchCat;
        });
        if(sort === "price-low") filtered.sort(function(a,b){ return a.price - b.price; });
        if(sort === "price-high") filtered.sort(function(a,b){ return b.price - a.price; });
        if(sort === "name") filtered.sort(function(a,b){ return a.name.localeCompare(b.name); });
        renderProducts(filtered);
    }

    if(searchInput) searchInput.addEventListener("input", filterProducts);
    if(categoryFilter) categoryFilter.addEventListener("change", filterProducts);
    if(sortSelect) sortSelect.addEventListener("change", filterProducts);
    renderProducts(products);
}

// ===================== ENQUIRY FORM =====================
var enquiryForm = document.getElementById("enquiryForm");
if(enquiryForm){
    enquiryForm.addEventListener("submit", function(event){
        event.preventDefault();
        var isValid = true;

        var nameField = document.getElementById("nameInput") || document.getElementById("eName");
        var emailField = document.getElementById("emailInput") || document.getElementById("eEmail");
        var phoneField = document.getElementById("phoneInput") || document.getElementById("ePhone");
        var categoryField = document.getElementById("categorySelect") || document.getElementById("eType");
        var qtyField = document.getElementById("quantityInput") || document.getElementById("eQty");
        var dateField = document.getElementById("dateInput") || document.getElementById("eDate");
        var msgField = document.getElementById("msgInput");
        var branchField = document.getElementById("branchSelect");
        var termsField = document.getElementById("termsCheck");

        var nameErr = document.getElementById("nameError");
        var emailErr = document.getElementById("emailError");
        var msgErr = document.getElementById("msgError");
        if(nameErr) nameErr.style.display = "none";
        if(emailErr) emailErr.style.display = "none";
        if(msgErr) msgErr.style.display = "none";

        if(!nameField || nameField.value.trim().length < 2){
            if(nameErr){ nameErr.textContent = "Name must be 2+ letters only, no numbers"; nameErr.style.display = "block"; }
            isValid = false;
        } else {
            var namePat = /^[A-Za-z ]{2,50}$/;
            if(!namePat.test(nameField.value.trim())){
                if(nameErr){ nameErr.textContent = "Name must be letters only, min 2 chars"; nameErr.style.display = "block"; }
                isValid = false;
            }
        }

        var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if(!emailField || !emailPattern.test(emailField.value.trim())){
            if(emailErr){ emailErr.textContent = "Please enter valid email like name@gmail.com"; emailErr.style.display = "block"; }
            isValid = false;
        }

        if(phoneField && phoneField.value.trim() !== ""){
            var phonePat = /^[0-9]{10}$/;
            var cleanPhone = phoneField.value.replace(/\s/g, "");
            if(!phonePat.test(cleanPhone)){
                alert("Phone must be 10 digits, eg 0821234567");
                isValid = false;
            }
        }

        if(categoryField && categoryField.value === ""){
            alert("Please select what you want to order");
            isValid = false;
        }

        if(dateField){
            if(dateField.value === ""){
                alert("Please select a future date");
                isValid = false;
            } else {
                var selected = new Date(dateField.value);
                var today = new Date();
                today.setHours(0,0,0,0);
                selected.setHours(0,0,0,0);
                if(selected < today){
                    alert("Date cannot be in the past");
                    isValid = false;
                }
            }
        }

        if(msgField && msgField.value.trim().length < 20){
            if(msgErr){ msgErr.textContent = "Please give more detail - at least 20 characters"; msgErr.style.display = "block"; }
            isValid = false;
        }

        if(termsField && !termsField.checked){
            alert("Please agree to 48hr notice and 50% deposit required");
            isValid = false;
        }

        if(!isValid){
            console.log("Enquiry form validation failed");
            return;
        }

        var costText = "";
        var availText = "";
        var catVal = categoryField ? categoryField.value : "custom-cake";

        if(catVal.includes("cake")){
            costText = "Small R350 (6 ppl), Medium R550 (12 ppl), Large R850 (20 ppl)";
            availText = "Need 48 hours notice, Halaal option available";
        } else if(catVal.includes("bread")){
            costText = "R55 per loaf, Bulk 20+ loaves R50 each (R5 off)";
            availText = "Available daily, baked at 4AM, needs 48hr fermentation";
        } else if(catVal.includes("pastry") || catVal.includes("catering")){
            costText = "R28 to R38 each, Box of 12 R300 - perfect for office";
            availText = "Same day if ordered before 10AM, otherwise next day";
        } else if(catVal.includes("coffee")){
            costText = "250g R95, 1kg R320 - single origin Ethiopian";
            availText = "Beans roasted weekly, available daily";
        } else if(catVal.includes("class")){
            costText = "R450 per person, 3 hours, take home starter";
            availText = "Sundays 9AM Woodstock HQ, booking required";
        } else {
            costText = "Quote on enquiry - we reply within 2hrs";
            availText = "48hr notice generally required";
        }

        var branchName = branchField ? branchField.options[branchField.selectedIndex].text : "Woodstock HQ";
        var qtyName = qtyField ? (qtyField.options ? qtyField.options[qtyField.selectedIndex].text : qtyField.value) : "1";

        var responseDiv = document.getElementById("enquiryResponse") || document.getElementById("formSuccess");
        if(!responseDiv){
            responseDiv = document.createElement("div");
            responseDiv.id = "enquiryResponse";
            responseDiv.style.cssText = "background:#e8f5e9; padding:20px; border-radius:12px; margin-top:20px; border:1px solid #a5d6a7;";
            enquiryForm.parentNode.appendChild(responseDiv);
        }
        responseDiv.style.display = "block";
        responseDiv.innerHTML = "<h3>Thank you " + nameField.value + "! ✅</h3>" +
            "<p><strong>Order:</strong> " + catVal + " - " + qtyName + "</p>" +
            "<p><strong>Branch:</strong> " + branchName + "</p>" +
            "<p><strong>Date needed:</strong> " + (dateField ? dateField.value : "ASAP") + "</p>" +
            "<p><strong>Cost:</strong> " + costText + "</p>" +
            "<p><strong>Availability:</strong> " + availText + "</p>" +
            "<p>We will email you at " + emailField.value + " within 2 hours. Deposit 50% to confirm.</p>" +
            "<p style='font-size:12px; color:#555;'>Demo for assignment - no real email sent. Validation works! ST10501763</p>";

        responseDiv.scrollIntoView({behavior: "smooth"});
        localStorage.setItem("lastEnquiry", JSON.stringify({name: nameField.value, email: emailField.value, product: catVal, date: dateField ? dateField.value : ""}));
        console.log("Enquiry submitted OK:", nameField.value, catVal);
    });
}

// ===================== CONTACT FORM =====================
var contactForm = document.getElementById("contactForm");
if(contactForm){
    contactForm.addEventListener("submit", function(e){
        e.preventDefault();
        var valid = true;
        document.querySelectorAll(".error").forEach(function(el){ el.textContent=""; });

        var cName = document.getElementById("cName");
        var cEmail = document.getElementById("cEmail");
        var cType = document.getElementById("cType");
        var cMsg = document.getElementById("cMsg");
        var cPhone = document.getElementById("cPhone");

        if(!cName || cName.value.trim().length < 3){
            var err = document.getElementById("cNameError");
            if(err) err.textContent = "Name must be at least 3 characters, letters only";
            valid = false;
        }
        var emailPat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!cEmail || !emailPat.test(cEmail.value.trim())){
            var err2 = document.getElementById("cEmailError");
            if(err2) err2.textContent = "Enter valid email like name@gmail.com";
            valid = false;
        }
        if(!cType || cType.value === ""){
            var err3 = document.getElementById("cTypeError");
            if(err3) err3.textContent = "Select message type";
            valid = false;
        }
        if(!cMsg || cMsg.value.trim().length < 15){
            var err4 = document.getElementById("cMsgError");
            if(err4) err4.textContent = "Message must be at least 15 characters";
            valid = false;
        }
        if(cPhone && cPhone.value.trim() !== ""){
            var phonePat2 = /^[0-9]{10}$/;
            if(!phonePat2.test(cPhone.value.replace(/\s/g,""))){
                var err5 = document.getElementById("cPhoneError");
                if(err5) err5.textContent = "Phone 10 digits eg 0821234567";
                valid = false;
            }
        }

        if(!valid){
            console.log("Contact validation failed");
            return;
        }

        var subj = encodeURIComponent("[" + cType.value + "] Message from " + cName.value + " - The Daily Crumb");
        var bod = encodeURIComponent("Name: " + cName.value + "\nEmail: " + cEmail.value + "\nPhone: " + (cPhone ? cPhone.value : "not given") + "\nType: " + cType.value + "\n\nMessage:\n" + cMsg.value + "\n\n---\nSent from contact.html ST10501763");
        window.location.href = "mailto:hello@thedailycrumb.co.za?subject=" + subj + "&body=" + bod;

        var status = document.getElementById("contactStatus");
        if(status){
            status.textContent = "✅ Email app opened - please send. Thank you! We reply within 2hrs. (Demo for assignment)";
            status.style.color = "green";
            status.style.background = "#e8f5e9";
            status.style.padding = "10px";
            status.style.borderRadius = "6px";
        }
        console.log("Contact form OK - mailto opened");
    });
}

console.log("main.js fully loaded - all features ready");
