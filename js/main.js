// The Daily Crumb - FINAL - Israa Williams ST10501763 - WEDE5020
console.log("main.js loaded - ST10501763");

// ===== MOBILE NAV =====
var mobileBtn = document.getElementById("mobileToggle") || document.getElementById("navToggle");
var navBar = document.getElementById("mainNav") || document.getElementById("navMenu");
if (mobileBtn && navBar) {
  mobileBtn.addEventListener("click", function () {
    if (navBar.classList.contains("show")) { navBar.classList.remove("show"); mobileBtn.innerHTML = "☰"; }
    else { navBar.classList.add("show"); mobileBtn.innerHTML = "✕"; }
  });
}
document.querySelectorAll("#mainNav a, #navMenu a").forEach(function (link) {
  link.addEventListener("click", function () {
    if (navBar && navBar.classList.contains("show")) { navBar.classList.remove("show"); if (mobileBtn) mobileBtn.innerHTML = "☰"; }
  });
});

// ===== ACTIVE LINK =====
var current = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a, #mainNav a, #navMenu a").forEach(function (a) {
  if (a.getAttribute("href") === current) a.classList.add("active");
});

// ===== TABS =====
document.querySelectorAll(".tab-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.remove("active"); });
    document.querySelectorAll(".tab-content").forEach(function (c) { c.classList.remove("active"); c.style.display = "none"; });
    this.classList.add("active");
    var content = document.getElementById(this.getAttribute("data-tab"));
    if (content) { content.classList.add("active"); content.style.display = "block"; }
  });
});

// ===== ACCORDION FAQ =====
document.querySelectorAll(".acc-header").forEach(function (header) {
  header.addEventListener("click", function () {
    var body = this.nextElementSibling; if (!body) return;
    if (body.style.display === "block") { body.style.display = "none"; }
    else { document.querySelectorAll(".acc-body").forEach(function (b) { b.style.display = "none"; }); body.style.display = "block"; }
  });
});

// ===== MODAL =====
var modal = document.getElementById("myModal");
var openBtn = document.getElementById("openModal");
if (modal && openBtn) {
  openBtn.onclick = function () { modal.style.display = "block"; };
  var closeBtn = document.querySelector(".close");
  if (closeBtn) closeBtn.onclick = function () { modal.style.display = "none"; };
  window.addEventListener("click", function (e) { if (e.target == modal) modal.style.display = "none"; });
}

// ===== LIGHTBOX - EVENT DELEGATION =====
var lightbox = document.getElementById("lightbox");
var lightboxImg = document.getElementById("lightbox-img");
if (lightbox && lightboxImg) {
  document.addEventListener("click", function (e) {
    var img = e.target.closest ? e.target.closest(".lightbox-img") : null;
    if (img) { lightboxImg.src = img.src; lightboxImg.alt = img.alt || ""; lightbox.style.display = "flex"; }
  });
  var closeLight = document.querySelector(".close-lightbox");
  if (closeLight) closeLight.addEventListener("click", function () { lightbox.style.display = "none"; });
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.style.display = "none"; });
}

// ===== ESC TO CLOSE =====
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") { if (lightbox) lightbox.style.display = "none"; if (modal) modal.style.display = "none"; }
});

// ===== LEAFLET MAP =====
var mapDiv = document.getElementById("map");
if (mapDiv && typeof L !== "undefined") {
  var map = L.map("map").setView([-33.9249, 18.4241], 12);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
  var w = L.marker([-33.9249, 18.4241]).addTo(map).bindPopup("<b>Woodstock HQ - Main Bakery</b><br>12 Albert Road<br>021 123 4567<br>Open 6AM-4PM").openPopup();
  var c = L.marker([-33.981, 18.460]).addTo(map).bindPopup("<b>Claremont Branch</b><br>45 Main Road<br>021 765 4321<br>Mon-Sat 6AM-3PM");
  var s = L.marker([-33.917, 18.389]).addTo(map).bindPopup("<b>Sea Point Branch</b><br>8 Regent Road<br>021 555 0001<br>Mon-Sun 6AM-5PM");
  map.fitBounds(new L.featureGroup([w, c, s]).getBounds().pad(0.2));
  setTimeout(function () { map.invalidateSize(); }, 500);
}

// ===== PRODUCTS =====
var productList = document.getElementById("productList");
if (productList) {
  var products = [
    { id: 1, name: "White Sourdough Loaf", category: "bread", price: 55, desc: "Fermented 48hrs, crispy crust, soft inside. Most popular.", img: "images/bread.jpg.jpeg" },
    { id: 2, name: "Wholewheat Sourdough", category: "bread", price: 60, desc: "Healthy wholewheat, high fibre, nutty taste.", img: "images/sourdough.jpg.jpeg" },
    { id: 3, name: "Rye Sourdough", category: "bread", price: 65, desc: "Dark rye flour, strong taste, dense crumb.", img: "images/bread.jpg.jpeg" },
    { id: 4, name: "Seeded Sourdough", category: "bread", price: 68, desc: "Sunflower, pumpkin seeds, healthy crunch.", img: "images/sourdough.jpg.jpeg" },
    { id: 5, name: "Butter Croissant", category: "pastry", price: 28, desc: "French butter, 27 flaky layers, baked 5AM.", img: "images/croissant.jpg.jpeg" },
    { id: 6, name: "Pain au Chocolat", category: "pastry", price: 32, desc: "Dark chocolate inside croissant dough.", img: "images/croissant.jpg.jpeg" },
    { id: 7, name: "Cinnamon Bun", category: "pastry", price: 35, desc: "Cinnamon swirl with sugar glaze.", img: "images/croissant.jpg.jpeg" },
    { id: 8, name: "Almond Croissant", category: "pastry", price: 38, desc: "Almond filling, flaked almonds on top.", img: "images/croissant.jpg.jpeg" },
    { id: 9, name: "Flat White Coffee", category: "coffee", price: 32, desc: "Single origin Ethiopian beans, creamy milk.", img: "images/coffee.jpg.jpeg" },
    { id: 10, name: "Cappuccino", category: "coffee", price: 32, desc: "Foamy milk, espresso shot, latte art.", img: "images/coffee.jpg.jpeg" },
    { id: 11, name: "Americano", category: "coffee", price: 28, desc: "Black coffee, hot water, strong.", img: "images/coffee.jpg.jpeg" },
    { id: 12, name: "Latte", category: "coffee", price: 34, desc: "More milk, less foam, smooth taste.", img: "images/coffee.jpg.jpeg" },
    { id: 13, name: "Custom Birthday Cake Small", category: "cake", price: 350, desc: "From R350 small serves 6, 48hr notice, Halaal option.", img: "images/cake.jpg.jpeg" },
    { id: 14, name: "Custom Birthday Cake Medium", category: "cake", price: 550, desc: "Medium serves 12 people, custom design.", img: "images/cake.jpg.jpeg" },
    { id: 15, name: "Custom Wedding Cake Large", category: "cake", price: 850, desc: "Large wedding cake from R850, quote on enquiry.", img: "images/cake.jpg.jpeg" }
  ];
  var searchInput = document.getElementById("searchInput"), categoryFilter = document.getElementById("categoryFilter"), sortSelect = document.getElementById("sortSelect"), noResults = document.getElementById("noResults");
  function renderProducts(list) {
    productList.innerHTML = "";
    if (list.length === 0) { if (noResults) noResults.style.display = "block"; return; }
    if (noResults) noResults.style.display = "none";
    list.forEach(function (p) {
      productList.innerHTML += '<div class="card"><div class="card-body"><img src="' + p.img + '" alt="' + p.name + '" style="width:100%; height:160px; object-fit:cover; border-radius:8px;" class="lightbox-img" loading="lazy"><h3>' + p.name + ' - R' + p.price + '</h3><p>' + p.desc + '</p><p><strong>Category:</strong> ' + p.category + '</p><a href="enquiry.html" class="btn">Order Now</a></div></div>';
    });
  }
  function filterProducts() {
    var search = searchInput ? searchInput.value.toLowerCase() : "", cat = categoryFilter ? categoryFilter.value : "all", sort = sortSelect ? sortSelect.value : "default";
    var filtered = products.filter(function (p) {
      var ms = p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search) || ("r" + p.price).includes(search) || ("" + p.price).includes(search);
      return ms && (cat === "all" || p.category === cat);
    });
    if (sort === "price-low") filtered.sort(function (a, b) { return a.price - b.price; });
    if (sort === "price-high") filtered.sort(function (a, b) { return b.price - a.price; });
    if (sort === "name") filtered.sort(function (a, b) { return a.name.localeCompare(b.name); });
    renderProducts(filtered);
  }
  if (searchInput) searchInput.addEventListener("input", filterProducts);
  if (categoryFilter) categoryFilter.addEventListener("change", filterProducts);
  if (sortSelect) sortSelect.addEventListener("change", filterProducts);
  renderProducts(products);
}

// ===== ENQUIRY - NO ALERT(), INLINE ERRORS ONLY =====
var enquiryForm = document.getElementById("enquiryForm");
if (enquiryForm) {
  function showErr(field, id, msg) {
    var err = document.getElementById(id);
    if (!err && field && field.parentNode) { err = document.createElement("span"); err.id = id; err.className = "error"; err.style.cssText = "color:#c62828; font-size:13px; display:block; margin-top:4px;"; field.parentNode.appendChild(err); }
    if (err) { err.textContent = msg; err.style.display = "block"; }
    if (field) field.setAttribute("aria-invalid", "true");
  }
  function clearErr(id) { var err = document.getElementById(id); if (err) { err.textContent = ""; err.style.display = "none"; } }
  enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault(); var isValid = true;
    var nameField = document.getElementById("nameInput") || document.getElementById("eName");
    var emailField = document.getElementById("emailInput") || document.getElementById("eEmail");
    var phoneField = document.getElementById("phoneInput") || document.getElementById("ePhone");
    var categoryField = document.getElementById("categorySelect") || document.getElementById("eType");
    var qtyField = document.getElementById("quantityInput") || document.getElementById("eQty");
    var dateField = document.getElementById("dateInput") || document.getElementById("eDate");
    var msgField = document.getElementById("msgInput");
    var branchField = document.getElementById("branchSelect");
    var termsField = document.getElementById("termsCheck");
    ["nameError", "emailError", "phoneError", "categoryError", "dateError", "msgError", "termsError"].forEach(clearErr);
    if (!nameField || !/^[A-Za-z ]{2,50}$/.test(nameField.value.trim())) { showErr(nameField, "nameError", "Name must be letters only, min 2 characters"); isValid = false; }
    if (!emailField || !/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(emailField.value.trim())) { showErr(emailField, "emailError", "Please enter a valid email like name@gmail.com"); isValid = false; }
    if (phoneField && phoneField.value.trim() !== "" && !/^[0-9]{10}$/.test(phoneField.value.replace(/\s/g, ""))) { showErr(phoneField, "phoneError", "Phone must be 10 digits, eg 0821234567"); isValid = false; }
    if (categoryField && categoryField.value === "") { showErr(categoryField, "categoryError", "Please select what you want to order"); isValid = false; }
    if (dateField) {
      if (dateField.value === "") { showErr(dateField, "dateError", "Please select a future date"); isValid = false; }
      else { var sel = new Date(dateField.value), tod = new Date(); tod.setHours(0, 0, 0, 0); sel.setHours(0, 0, 0, 0); if (sel < tod) { showErr(dateField, "dateError", "Date cannot be in the past"); isValid = false; } }
    }
    if (msgField && msgField.value.trim().length < 20) { showErr(msgField, "msgError", "Please give more detail - at least 20 characters"); isValid = false; }
    if (termsField && !termsField.checked) { showErr(termsField, "termsError", "Please agree to 48hr notice and 50% deposit required"); isValid = false; }
    if (!isValid) return;
    var catVal = categoryField ? categoryField.value : "custom-cake", costText = "", availText = "";
    if (catVal.includes("cake")) { costText = "Small R350 (6 ppl), Medium R550 (12 ppl), Large R850 (20 ppl)"; availText = "Need 48 hours notice, Halaal option available"; }
    else if (catVal.includes("bread")) { costText = "R55 per loaf, Bulk 20+ loaves R50 each (R5 off)"; availText = "Available daily, baked 5AM"; }
    else if (catVal.includes("pastry")) { costText = "R28-R38 each, 6 for R150"; availText = "Available daily from 6AM"; }
    else if (catVal.includes("coffee")) { costText = "R28-R34 per cup"; availText = "Available all day"; }
    else { costText = "Bread from R55, Pastry R28-R38, Coffee R28-R34, Cake R350-R850"; availText = "48hr notice for cakes"; }
    var nameVal = nameField ? nameField.value.trim() : "", qtyVal = qtyField ? qtyField.value : "1", dateVal = dateField ? dateField.value : "", branchVal = branchField ? branchField.value : "Woodstock";
    var success = document.getElementById("enquirySuccess");
    if (success) {
      success.style.display = "block";
      success.innerHTML = "<h3>Thank you " + nameVal + "!</h3><p>Your enquiry has been received. We will contact you within 24 hours.</p><p><strong>Quantity:</strong> " + qtyVal + " | <strong>Date:</strong> " + dateVal + " | <strong>Branch:</strong> " + branchVal + "</p><p><strong>Estimated cost:</strong> " + costText + "</p><p><strong>Availability:</strong> " + availText + "</p><p><strong>Next step:</strong> 50% deposit to confirm cakes, balance on collection.</p>";
      success.scrollIntoView({ behavior: "smooth" });
    }
    enquiryForm.reset();
  });
}

// ===== CONTACT - INLINE ERRORS =====
var contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var cName = document.getElementById("cName"), cEmail = document.getElementById("cEmail"), cMsg = document.getElementById("cMsg"), cType = document.getElementById("cType"), cPhone = document.getElementById("cPhone");
    var ok = true;
    ["cNameError", "cEmailError", "cMsgError"].forEach(function (id) { var el = document.getElementById(id); if (el) el.textContent = ""; });
    if (!cName || !/^[A-Za-z ]{2,50}$/.test(cName.value.trim())) { var a = document.getElementById("cNameError"); if (a) a.textContent = "Name must be letters only, min 2 characters"; ok = false; }
    if (!cEmail || !/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(cEmail.value.trim())) { var b = document.getElementById("cEmailError"); if (b) b.textContent = "Please enter a valid email"; ok = false; }
    if (!cMsg || cMsg.value.trim().length < 10) { var d = document.getElementById("cMsgError"); if (d) d.textContent = "Please write at least 10 characters"; ok = false; }
    if (!ok) return;
    var subject = encodeURIComponent("Contact: " + (cType ? cType.value : "General"));
    var body = encodeURIComponent("Name: " + cName.value + "\nPhone: " + (cPhone ? cPhone.value : "") + "\n\n" + cMsg.value);
    window.location.href = "mailto:hello@thedailycrumb.co.za?subject=" + subject + "&body=" + body;
    var s = document.getElementById("contactSuccess");
    if (s) { s.style.display = "block"; s.textContent = "Thank you! Your email app should open now. We reply within 24 hours."; }
  });
}
