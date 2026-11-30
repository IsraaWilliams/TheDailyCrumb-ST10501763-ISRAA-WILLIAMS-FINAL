// ===================== PRODUCTS - YOUR REAL 15 PRODUCTS - products.html =====================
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
