(function(){
  "use strict";

  /* ---- Store settings: fill these in to receive orders ---- */
  var CONFIG = {
    whatsappNumber: "",        // e.g. "923001234567" (country code, no + or spaces)
    orderEndpoint: "",         // e.g. "https://your-server.example/orders" (JSON POST)
    orderEmail: "hello@budgetpods.pk"
  };

  /* Six real angle photos per model (front/side/top/buds/closed/back).
     Colour variants reuse the exact same six angles in their colour. */
  var VIEW_LABELS = ["Front view","Side angle","Top view","Earbuds only","Closed case","Back angle"];
  var VIEW_FILES = ["front","side","top","buds","closed","back"];
  function viewsFor(id, slug){
    return VIEW_FILES.map(function(f, i){
      var path = "images/product-" + id + (slug ? "-" + slug : "") + "-" + f + ".webp";
      /* BP_IMAGES is only set in the single-file build, where photos are embedded */
      return {label: VIEW_LABELS[i],
              img: (window.BP_IMAGES && window.BP_IMAGES[path]) || path};
    });
  }

  /* ---- Catalogue: every model is unique. Add a row + image to expand. ---- */
  var PRODUCTS = [
    {id:"aerolite", rating:4.8, reviews:214, views:viewsFor("aerolite"), name:"AeroLite X1", category:"Everyday", style:"Classic stem", color:"White",
     price:1499, was:3999, badge:"Best seller", battery:20, water:"Splash proof", charging:"USB-C",
     img:"images/product-aerolite.webp",
     colors:[
       {name:"White", swatch:"#ffffff", img:"images/product-aerolite.webp", views:viewsFor("aerolite")},
       {name:"Graphite Black", swatch:"#23272e", img:"images/product-aerolite-black.webp", views:viewsFor("aerolite","black")},
       {name:"Sky Blue", swatch:"#6fc3ee", img:"images/product-aerolite-skyblue.webp", views:viewsFor("aerolite","skyblue")}
     ],
     feat:["5 hours per charge, 20 with the case","Clear calls with dual mics","Feather-light everyday fit"]},
    {id:"mintfit", rating:4.9, reviews:327, views:viewsFor("mintfit"), name:"MintFit Neo", category:"Everyday", style:"Silicone-tip in-ear", color:"Mint",
     price:1999, was:4999, badge:"Most popular", battery:28, water:"IPX4", charging:"USB-C",
     img:"images/product-mintfit.webp",
     colors:[
       {name:"Mint", swatch:"#9ad8b0", img:"images/product-mintfit.webp", views:viewsFor("mintfit")},
       {name:"Lavender", swatch:"#b79ce0", img:"images/product-mintfit-lavender.webp", views:viewsFor("mintfit","lavender")},
       {name:"Blush Pink", swatch:"#eda9c0", img:"images/product-mintfit-pink.webp", views:viewsFor("mintfit","pink")}
     ],
     feat:["7 hours per charge, 28 with the case","Basic noise cancelling","Soft silicone tips, secure seal"]},
    {id:"pebblepop", rating:4.7, reviews:158, views:viewsFor("pebblepop"), name:"PebblePop Mini", category:"Everyday", style:"Bean-shaped stemless", color:"Peach",
     price:1799, was:4499, badge:"New", battery:24, water:"IPX4", charging:"USB-C",
     img:"images/product-pebblepop.webp",
     colors:[
       {name:"Peach", swatch:"#ffb4a2", img:"images/product-pebblepop.webp", views:viewsFor("pebblepop")},
       {name:"Mint", swatch:"#8fe3ae", img:"images/product-pebblepop-mint.webp", views:viewsFor("pebblepop","mint")},
       {name:"Sky Blue", swatch:"#8fd0f2", img:"images/product-pebblepop-skyblue.webp", views:viewsFor("pebblepop","skyblue")}
     ],
     feat:["Tiny pebble case, pocket friendly","6 hours per charge, 24 with the case","Gentle fit for small ears"]},
    {id:"titansport", dot:"#2b2f36", rating:4.8, reviews:196, views:viewsFor("titansport"), name:"TitanSport Pro", category:"Sport", style:"Ear-hook sport", color:"Graphite",
     price:2499, was:6499, badge:"Best sound", battery:36, water:"IPX5", charging:"USB-C + wireless",
     img:"images/product-titansport.webp",
     colors:[
       {name:"Graphite", swatch:"#2b2f36", img:"images/product-titansport.webp", views:viewsFor("titansport")},
       {name:"White", swatch:"#ffffff", img:"images/product-titansport-white.webp", views:viewsFor("titansport","white")}
     ],
     feat:["9 hours per charge, 36 with the case","Active noise cancelling","Ear hooks that never fall out","LED battery display case"]},
    {id:"haloclip", dot:"#b79ce0", rating:4.6, reviews:87, views:viewsFor("haloclip"), name:"HaloClip Air", category:"Sport", style:"Open-ear clip-on", color:"Lavender",
     price:2299, was:5999, badge:"Open-ear comfort", battery:30, water:"IPX4", charging:"USB-C",
     img:"images/product-haloclip.webp",
     feat:["Clips on — nothing inside your ear","Hear traffic while you run","7.5 hours per charge, 30 with the case"]},
    {id:"bassboom", dot:"#1c1c22", rating:4.8, reviews:143, views:viewsFor("bassboom"), name:"BassBoom X", category:"Gaming", style:"Angular gaming LED", color:"Black / Red",
     price:2799, was:6999, badge:"Gaming mode", battery:32, water:"IPX4", charging:"USB-C",
     img:"images/product-bassboom.webp",
     feat:["45ms low-latency gaming mode","Deep bass, glowing LED rings","8 hours per charge, 32 with the case"]},
    {id:"crystalclear", dot:"#bfe3f5", rating:4.7, reviews:76, views:viewsFor("crystalclear"), name:"CrystalClear Ice", category:"Premium", style:"Transparent edition", color:"Clear / Blue",
     price:2599, was:6499, badge:"Limited", battery:28, water:"IPX4", charging:"USB-C + wireless",
     img:"images/product-crystalclear.webp",
     feat:["See-through case and earbuds","Active noise cancelling","7 hours per charge, 28 with the case"]},
    {id:"goldlux", dot:"#f06414", rating:4.9, reviews:64, views:viewsFor("goldlux"), name:"EmberPods X", category:"Premium", style:"Black & ember orange", color:"Black/Orange",
     price:2999, was:7999, badge:"New design", battery:36, water:"IPX5", charging:"USB-C + wireless",
     img:"images/product-goldlux.webp",
     feat:["Bold black & orange design","Active noise cancelling","9 hours per charge, 36 with the case"]},
    {id:"oceanwave", dot:"#1d5fa8", rating:4.7, reviews:112, views:viewsFor("oceanwave"), name:"OceanWave Buds", category:"Everyday", style:"Wave stemless", color:"Ocean Blue",
     price:1899, was:4799, badge:"New drop", battery:26, water:"IPX5", charging:"USB-C",
     img:"images/product-oceanwave.webp",
     feat:["Deep ocean-blue wave design","6.5 hours per charge, 26 with the case","Splash-proof for daily use"]},
    {id:"retrobeat", dot:"#f0d9b8", rating:4.8, reviews:58, views:viewsFor("retrobeat"), name:"RetroBeat 84", category:"Premium", style:"Retro cassette edition", color:"Cream / Orange",
     price:2699, was:6799, badge:"Retro edition", battery:30, water:"IPX4", charging:"USB-C + wireless",
     img:"images/product-retrobeat.webp",
     feat:["80s cassette-inspired design","Warm, punchy retro sound","7.5 hours per charge, 30 with the case"]}
  ];
  /* Shuffle the shop order on every page load */
  for (var si = PRODUCTS.length - 1; si > 0; si--) {
    var sj = Math.floor(Math.random() * (si + 1));
    var stmp = PRODUCTS[si]; PRODUCTS[si] = PRODUCTS[sj]; PRODUCTS[sj] = stmp;
  }
  var byId = {};
  PRODUCTS.forEach(function(p){ byId[p.id] = p; });
  var selectedColor = {};   // product id -> colour name chosen on its card
  function colorOf(p, name){
    if (!p.colors) return {name: p.color, img: p.img, views: p.views};
    return p.colors.filter(function(c){ return c.name === name; })[0] || p.colors[0];
  }
  function chosenColor(p){ return colorOf(p, selectedColor[p.id]); }
  function swatchesHTML(p, current, scope){
    if (scope === "qv"){
      var cols = p.colors || [{name: p.color, img: p.img, views: p.views}];
      return '<div class="qv-colors" role="group" aria-label="Choose a colour for ' + p.name + '">' +
        '<p class="qv-color-label">Color: <b data-color-name>' + esc(current.name) + '</b></p>' +
        '<div class="color-tiles">' + cols.map(function(c){
          var thumb = (c.views && c.views[0]) ? c.views[0].img : c.img;
          return '<button type="button" class="color-tile" data-color="' + p.id + '|' + c.name + '|qv"' +
            ' title="' + esc(c.name) + '" aria-label="' + esc(c.name) + '"' +
            ' aria-pressed="' + (c.name === current.name) + '">' +
            '<img src="' + thumb + '" alt=""></button>';
        }).join("") + '</div></div>';
    }
    var cols = p.colors || [{name: p.color, swatch: p.dot || "#cccccc"}];
    return '<div class="swatches" role="group" aria-label="Choose a colour for ' + p.name + '">' +
      cols.map(function(c){
        return '<button type="button" class="sw" data-color="' + p.id + '|' + c.name + '|' + scope + '"' +
          ' style="background:' + c.swatch + '" title="' + c.name + '"' +
          ' aria-label="' + c.name + '" aria-pressed="' + (c.name === current.name) + '"></button>';
      }).join("") + '</div>';
  }

  var $ = function(id){ return document.getElementById(id); };
  var rs = function(n){ return "Rs " + n.toLocaleString("en-US"); };
  var esc = function(s){ return String(s).replace(/[&<>"']/g, function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var store = {
    get: function(k, fallback){
      try { var v = JSON.parse(localStorage.getItem(k)); return v === null ? fallback : v; }
      catch(e){ return fallback; }
    },
    set: function(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  };

  var toastTimer;
  function toast(msg){
    var t = $("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2600);
  }

  /* ================= Hero featured rotator ================= */
  var featured = ["aerolite","titansport","bassboom","goldlux","crystalclear"];
  var heroIndex = 0, heroTimer = null;
  $("heroDots").innerHTML = featured.map(function(id, i){
    return '<button data-hero="' + i + '" aria-label="Show ' + esc(byId[id].name) + '"></button>';
  }).join("");

  function showHero(i, instant){
    heroIndex = (i + featured.length) % featured.length;
    var p = byId[featured[heroIndex]];
    var img = $("heroImg");
    var apply = function(){
      img.src = p.img;
      img.alt = "BudgetPods " + p.name + " — " + p.style + " in " + p.color;
      img.classList.remove("fading");
    };
    if (instant) { apply(); }
    else {
      img.classList.add("fading");
      setTimeout(apply, 220);
    }
    document.querySelectorAll("[data-hero]").forEach(function(d, j){
      d.setAttribute("aria-current", j === heroIndex ? "true" : "false");
    });
  }
  function heroAutoplay(){
    clearInterval(heroTimer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    heroTimer = setInterval(function(){ showHero(heroIndex + 1); }, 4500);
  }
  document.querySelectorAll("[data-hero]").forEach(function(d){
    d.addEventListener("click", function(){ showHero(Number(d.dataset.hero)); heroAutoplay(); });
  });

  /* ================= Shop grid ================= */
  var filter = "All", query = "", visible = PRODUCTS.slice();
  var track = $("productTrack");

  function productCard(p){
    var col = chosenColor(p);
    var img = (col.views && col.views[0]) ? col.views[0].img : col.img;
    return '<article class="product" data-card="' + p.id + '">' +
      '<div class="pimg" data-view="' + p.id + '" role="button" tabindex="0" aria-label="View ' + esc(p.name) + ' details">' +
        '<img data-card-img src="' + img + '" alt="BudgetPods ' + esc(p.name) + ' in ' + esc(col.name) + '" width="400" height="400" loading="lazy">' +
      '</div>' +
      '<div class="pbody">' +
        '<h3 data-view="' + p.id + '">' + esc(p.name) + ' Earbuds</h3>' +
        '<p class="psub">' + esc(p.feat.join(" | ")) + '</p>' +
        '<div class="prate"><span class="stars">★ ' + p.rating.toFixed(1) + '</span>' +
          swatchesHTML(p, col, "card") + '</div>' +
        '<div class="pfoot"><div class="pprice"><b>' + rs(p.price) + '</b><s>' + rs(p.was) + '</s></div>' +
        '<button class="buy" data-add="' + p.id + '">🛒 Buy Now</button></div>' +
      '</div></article>';
  }

  function renderProducts(){
    visible = PRODUCTS.filter(function(p){
      var inFilter = filter === "All" || p.category === filter;
      var q = query.trim().toLowerCase();
      var inQuery = !q || (p.name + " " + p.category + " " + p.style + " " + p.color + " " +
        (p.colors ? p.colors.map(function(c){ return c.name; }).join(" ") : ""))
        .toLowerCase().indexOf(q) !== -1;
      return inFilter && inQuery;
    });
    track.innerHTML = visible.map(productCard).join("");
    $("noResults").hidden = visible.length > 0;
    $("resultCount").textContent = visible.length === PRODUCTS.length
      ? PRODUCTS.length + " models"
      : visible.length + " of " + PRODUCTS.length + " models";
    bindCardActions();
  }

  /* Filters, categories, search */
  function setFilter(f){
    filter = f;
    document.querySelectorAll(".chip-btn").forEach(function(b){
      b.setAttribute("aria-pressed", b.dataset.filter === f ? "true" : "false");
    });
    renderProducts();
  }
  document.querySelectorAll(".chip-btn").forEach(function(b){
    b.addEventListener("click", function(){ setFilter(b.dataset.filter); });
  });
  document.querySelectorAll(".cat").forEach(function(c){
    c.addEventListener("click", function(){
      setFilter(c.dataset.filter);
      document.getElementById("shop").scrollIntoView({behavior:"smooth"});
    });
  });
  $("search").addEventListener("input", function(){
    query = this.value;
    renderProducts();
  });
  $("clearFilters").addEventListener("click", function(){
    query = ""; $("search").value = "";
    setFilter("All");
  });

  /* ================= Product page ================= */
  var qvId = null, qvQty = 1, qvColor = null, qvViews = [], qvViewIdx = 0;
  function showView(i){
    if (!qvViews.length) return;
    qvViewIdx = (i + qvViews.length) % qvViews.length;
    var v = qvViews[qvViewIdx], p = byId[qvId];
    var img = $("qvImg");
    img.src = v.img;
    img.alt = "BudgetPods " + p.name + " — " + v.label + " in " + qvColor.name;
    $("qvCounter").textContent = (qvViewIdx + 1) + " / " + qvViews.length;
    $("qvThumbs").querySelectorAll("[data-view-idx]").forEach(function(x){
      x.setAttribute("aria-pressed", Number(x.dataset.viewIdx) === qvViewIdx ? "true" : "false");
    });
  }
  function buildGallery(p, col, keepAngle){
    qvViews = col.views || p.views;
    $("qvThumbs").innerHTML = qvViews.map(function(v, i){
      return '<button type="button" class="qv-thumb" data-view-idx="' + i + '"' +
        ' aria-label="' + v.label + '" title="' + v.label + '"' +
        ' aria-pressed="false"><img src="' + v.img + '" alt=""></button>';
    }).join("");
    $("qvThumbs").querySelectorAll("[data-view-idx]").forEach(function(b){
      b.addEventListener("click", function(){ showView(Number(b.dataset.viewIdx)); });
    });
    showView(keepAngle ? qvViewIdx : 0);
  }
  $("qvPrev").addEventListener("click", function(){ showView(qvViewIdx - 1); });
  $("qvNext").addEventListener("click", function(){ showView(qvViewIdx + 1); });
  function openQuickView(id){
    var p = byId[id];
    if (!p) return;
    qvId = id; qvQty = 1; qvColor = chosenColor(p); qvViewIdx = 0;
    buildGallery(p, qvColor, false);
    $("qvBadge").textContent = p.badge;
    $("qvCrumb").querySelector("b").textContent = p.name;
    $("qvName").textContent = p.name + " Earbuds";
    $("qvMeta").textContent = p.feat.join(" | ");
    $("qvRating").innerHTML = "★ <b>" + p.rating.toFixed(1) + "</b> (" + p.reviews + ")";
    $("qvColors").innerHTML = swatchesHTML(p, qvColor, "qv");
    bindSwatches($("qvColors"));
    $("qvFeat").innerHTML = p.feat.map(function(f){ return "<li>" + esc(f) + "</li>"; }).join("");
    $("qvSpecs").innerHTML =
      "<div><b>" + p.battery + " hours</b><span>Total battery with case</span></div>" +
      "<div><b>" + esc(p.water) + "</b><span>Water resistance</span></div>" +
      "<div><b>" + esc(p.charging) + "</b><span>Charging</span></div>" +
      "<div><b>1 year</b><span>Warranty included</span></div>";
    $("qvPrice").textContent = rs(p.price);
    $("qvWas").textContent = rs(p.was);
    $("qvSave").textContent = "Save " + Math.round((1 - p.price / p.was) * 100) + "%";
    $("qvQty").textContent = qvQty;
    $("overlay").hidden = false;
    $("quickView").hidden = false;
    $("quickView").scrollTop = 0;
    document.body.classList.add("locked");
    $("qvClose").focus();
  }
  function closeQuickView(){
    $("quickView").hidden = true;
    if ($("cartDrawer").hidden){
      $("overlay").hidden = true;
      document.body.classList.remove("locked");
    }
  }
  $("qvClose").addEventListener("click", closeQuickView);
  $("qvMinus").addEventListener("click", function(){
    qvQty = Math.max(1, qvQty - 1); $("qvQty").textContent = qvQty;
  });
  $("qvPlus").addEventListener("click", function(){
    qvQty = Math.min(10, qvQty + 1); $("qvQty").textContent = qvQty;
  });
  $("qvAdd").addEventListener("click", function(){
    if (qvId){ var c = qvColor; closeQuickView(); addToCart(qvId, qvQty, c); }
  });

  function bindSwatches(root){
    root.querySelectorAll("[data-color]").forEach(function(b){
      b.addEventListener("click", function(e){
        e.stopPropagation();
        var parts = b.dataset.color.split("|");
        var p = byId[parts[0]], col = colorOf(p, parts[1]);
        selectedColor[p.id] = col.name;
        if (parts[2] === "qv"){
          qvColor = col;
          buildGallery(p, col, true);   // same angle, new colour
          $("qvColors").querySelectorAll("[data-color]").forEach(function(x){
            x.setAttribute("aria-pressed", x === b ? "true" : "false");
          });
          var lbl = $("qvColors").querySelector("[data-color-name]");
          if (lbl) lbl.textContent = col.name;
        }
        var card = track.querySelector('[data-card="' + p.id + '"]');
        if (card){
          var img = card.querySelector("[data-card-img]");
          img.src = (col.views && col.views[0]) ? col.views[0].img : col.img;
          img.alt = "BudgetPods " + p.name + ", " + p.style + " in " + col.name;
          card.querySelectorAll("[data-color-name]").forEach(function(el){ el.textContent = col.name; });
          card.querySelectorAll("[data-color]").forEach(function(x){
            x.setAttribute("aria-pressed", x.dataset.color.split("|")[1] === col.name ? "true" : "false");
          });
        }
      });
    });
  }
  function bindCardActions(){
    bindSwatches(track);
    track.querySelectorAll("[data-add]").forEach(function(b){
      b.addEventListener("click", function(){
        addToCart(b.dataset.add, 1, chosenColor(byId[b.dataset.add]));
      });
    });
    track.querySelectorAll("[data-view]").forEach(function(el){
      el.addEventListener("click", function(){
        openQuickView(el.dataset.view);
      });
      el.addEventListener("keydown", function(e){
        if (e.key === "Enter" || e.key === " "){ e.preventDefault(); openQuickView(el.dataset.view); }
      });
    });
  }

  /* ================= Compare + battery ================= */
  (function buildCompare(){
    var picks = ["aerolite","mintfit","titansport","goldlux"].map(function(id){ return byId[id]; });
    var rows = [
      ["Price", function(p){ return rs(p.price); }],
      ["Style", function(p){ return p.style; }],
      ["Battery (with case)", function(p){ return p.battery + " hours"; }],
      ["Water resistance", function(p){ return p.water; }],
      ["Charging", function(p){ return p.charging; }],
      ["Best for", function(p){ return p.category; }]
    ];
    $("compareTable").innerHTML =
      "<thead><tr><th></th>" + picks.map(function(p){ return "<th>" + esc(p.name) + "</th>"; }).join("") + "</tr></thead>" +
      "<tbody>" + rows.map(function(r){
        return "<tr><td>" + r[0] + "</td>" + picks.map(function(p){
          return "<td>" + esc(r[1](p)) + "</td>"; }).join("") + "</tr>";
      }).join("") + "</tbody>";
  })();

  $("calcProduct").innerHTML = PRODUCTS.map(function(p){
    return '<option value="' + p.id + '">' + esc(p.name) + " (" + p.battery + "h)</option>";
  }).join("");
  function calc(){
    var p = byId[$("calcProduct").value] || PRODUCTS[0];
    var h = parseFloat($("hours").value);
    $("hoursVal").textContent = h;
    var d = Math.max(1, Math.floor((p.battery / h) * 10) / 10);
    $("days").textContent = d + (d === 1 ? " day" : " days");
  }
  $("calcProduct").addEventListener("change", calc);
  $("hours").addEventListener("input", calc);

  /* ================= Cart ================= */
  var cart = store.get("budgetpods_cart_v2", []).filter(function(i){ return byId[i.id] && i.qty > 0; })
    .map(function(i){ var c = colorOf(byId[i.id], i.color);
      return {id: i.id, qty: i.qty, color: c.name, img: c.img}; });
  function saveCart(){ store.set("budgetpods_cart_v2", cart); }
  function cartCount(){ return cart.reduce(function(n, i){ return n + i.qty; }, 0); }
  function cartTotals(){
    var sub = 0, was = 0;
    cart.forEach(function(i){ sub += byId[i.id].price * i.qty; was += byId[i.id].was * i.qty; });
    return {sub: sub, save: was - sub, total: sub};
  }
  function addToCart(id, qty, col){
    var p = byId[id];
    if (!p) return;
    col = col || chosenColor(p);
    var found = cart.filter(function(i){ return i.id === id && i.color === col.name; })[0];
    if (found) found.qty = Math.min(10, found.qty + qty);
    else cart.push({id: id, qty: qty, color: col.name, img: col.img});
    saveCart(); renderCart(); openCart();
    toast("Added " + p.name + " (" + col.name + ") — add your details to check out");
  }
  function renderCart(){
    $("count").textContent = cartCount();
    var empty = cart.length === 0;
    $("cartEmpty").hidden = !empty;
    $("cartSummary").hidden = empty;
    $("checkoutForm").hidden = empty;
    $("cartItems").innerHTML = cart.map(function(i, idx){
      var p = byId[i.id];
      return '<div class="cart-item">' +
        '<img src="' + (i.img || p.img) + '" alt="">' +
        '<div class="ci-body"><b>BudgetPods ' + esc(p.name) + '</b>' +
        '<span>' + esc(i.color || p.color) + ' · ' + rs(p.price) + ' each</span><br>' +
        '<span class="qty"><button data-qty="' + idx + '|-1" aria-label="Decrease quantity">−</button>' +
        i.qty +
        '<button data-qty="' + idx + '|1" aria-label="Increase quantity">+</button></span></div>' +
        '<div class="ci-right"><b>' + rs(p.price * i.qty) + '</b><br>' +
        '<button class="remove" data-remove="' + idx + '">Remove</button></div></div>';
    }).join("");
    var t = cartTotals();
    $("subTotal").textContent = rs(t.sub);
    $("saveTotal").textContent = rs(t.save);
    $("grandTotal").textContent = rs(t.total);
    $("placeOrder").textContent = "Place order · " + rs(t.total);
    document.querySelectorAll("[data-qty]").forEach(function(b){
      b.addEventListener("click", function(){
        var parts = b.dataset.qty.split("|");
        var item = cart[Number(parts[0])];
        if (!item) return;
        item.qty += Number(parts[1]);
        if (item.qty < 1) cart.splice(Number(parts[0]), 1);
        if (item.qty > 10) item.qty = 10;
        saveCart(); renderCart();
      });
    });
    document.querySelectorAll("[data-remove]").forEach(function(b){
      b.addEventListener("click", function(){
        cart.splice(Number(b.dataset.remove), 1);
        saveCart(); renderCart();
      });
    });
  }

  /* Drawer */
  function openCart(){
    $("cartView").hidden = false;
    $("orderDone").hidden = true;
    $("overlay").hidden = false;
    $("cartDrawer").hidden = false;
    document.body.classList.add("locked");
    $("closeCart").focus();
  }
  function closeCart(){
    $("cartDrawer").hidden = true;
    if ($("quickView").hidden){
      $("overlay").hidden = true;
      document.body.classList.remove("locked");
    }
  }
  $("cartBtn").addEventListener("click", openCart);
  $("closeCart").addEventListener("click", closeCart);
  $("continueBtn").addEventListener("click", closeCart);
  $("overlay").addEventListener("click", function(){ closeQuickView(); closeCart(); });
  document.addEventListener("keydown", function(e){
    if (!$("quickView").hidden && (e.key === "ArrowRight" || e.key === "ArrowLeft")){
      showView(qvViewIdx + (e.key === "ArrowRight" ? 1 : -1));
      return;
    }
    if (e.key !== "Escape") return;
    if (!$("quickView").hidden) closeQuickView();
    else if (!$("cartDrawer").hidden) closeCart();
  });

  /* ================= Checkout ================= */
  function setError(form, field, msg){
    var input = form.elements[field];
    var err = form.querySelector('[data-err="' + field + '"]');
    if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err){ err.textContent = msg || ""; err.classList.toggle("show", !!msg); }
    return !msg;
  }
  function validate(form){
    var v = function(f){ return form.elements[f].value.trim(); };
    var phone = v("phone").replace(/[\s-]/g, "");
    var checks = [
      setError(form, "name", v("name").length >= 3 ? "" : "Please enter your full name."),
      setError(form, "phone", /^(\+92|0)?3\d{9}$/.test(phone) ? "" :
        "Enter a valid Pakistani mobile number, e.g. 0300 1234567."),
      setError(form, "email", !v("email") || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) ? "" :
        "That email doesn’t look right."),
      setError(form, "city", v("city").length >= 2 ? "" : "Please enter your city."),
      setError(form, "address", v("address").length >= 10 ? "" :
        "Please enter your full address so the rider can find you.")
    ];
    var firstBad = form.querySelector('[aria-invalid="true"]');
    if (firstBad) firstBad.focus();
    return checks.every(Boolean);
  }
  function orderText(order){
    var lines = ["New BudgetPods order " + order.id, ""];
    order.items.forEach(function(i){
      var p = byId[i.id];
      lines.push(i.qty + " × BudgetPods " + p.name + " (" + (i.color || p.color) + ") — " + rs(p.price * i.qty));
    });
    lines.push("Total: " + rs(order.total) + " (free delivery)",
               "Payment: " + order.payment, "",
               "Name: " + order.customer.name,
               "Phone: " + order.customer.phone);
    if (order.customer.email) lines.push("Email: " + order.customer.email);
    lines.push("City: " + order.customer.city, "Address: " + order.customer.address);
    if (order.customer.notes) lines.push("Notes: " + order.customer.notes);
    return lines.join("\n");
  }
  $("checkoutForm").addEventListener("submit", function(e){
    e.preventDefault();
    var form = e.target;
    if (!cart.length || !validate(form)) return;
    var order = {
      id: "BP-" + new Date().toISOString().slice(0,10).replace(/-/g,"") + "-" +
          Math.random().toString(36).slice(2,6).toUpperCase(),
      items: cart.slice(),
      total: cartTotals().total,
      payment: form.elements.payment.value,
      customer: {
        name: form.elements.name.value.trim(),
        phone: form.elements.phone.value.trim(),
        email: form.elements.email.value.trim(),
        city: form.elements.city.value.trim(),
        address: form.elements.address.value.trim(),
        notes: form.elements.notes.value.trim()
      },
      createdAt: new Date().toISOString()
    };
    var btn = $("placeOrder");
    btn.disabled = true; btn.textContent = "Placing order…";

    function finish(sent){
      var orders = store.get("budgetpods_orders", []);
      orders.push(order);
      store.set("budgetpods_orders", orders);
      cart = []; saveCart(); renderCart();
      form.reset();
      btn.disabled = false;
      $("cartView").hidden = true;
      $("orderDone").hidden = false;
      $("doneText").innerHTML =
        "Thanks, " + esc(order.customer.name.split(" ")[0]) + "! Order <b>" + order.id +
        "</b> for <b>" + rs(order.total) + "</b> is confirmed. " +
        (order.payment === "Cash on delivery"
          ? "Pay the rider when it arrives in 3–5 working days."
          : "We’ll message you on WhatsApp to confirm bank transfer details.") +
        (sent ? "" : " Tap below to send us the order details so we can dispatch it.");
      var text = encodeURIComponent(orderText(order));
      if (CONFIG.whatsappNumber){
        $("whatsBtn").hidden = false;
        $("whatsBtn").href = "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + text;
      } else {
        $("whatsBtn").hidden = true;
      }
      $("emailBtn").href = "mailto:" + CONFIG.orderEmail +
        "?subject=" + encodeURIComponent("BudgetPods order " + order.id) + "&body=" + text;
      $("cartDrawer").scrollTop = 0;
    }

    if (CONFIG.orderEndpoint){
      fetch(CONFIG.orderEndpoint, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(order)
      }).then(function(r){ finish(r.ok); }).catch(function(){ finish(false); });
    } else {
      finish(false);
    }
  });

  /* ================= Newsletter + back to top ================= */
  $("newsletterForm").addEventListener("submit", function(e){
    e.preventDefault();
    var email = $("newsletterEmail").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      toast("Please enter a valid email address");
      $("newsletterEmail").focus();
      return;
    }
    var list = store.get("budgetpods_newsletter", []);
    if (list.indexOf(email) === -1) list.push(email);
    store.set("budgetpods_newsletter", list);
    $("newsletterEmail").value = "";
    toast("You’re on the list — we’ll email you when new models drop");
  });
  window.addEventListener("scroll", function(){
    $("toTop").hidden = window.scrollY < 700;
  }, {passive:true});
  $("toTop").addEventListener("click", function(){
    window.scrollTo({top: 0, behavior: "smooth"});
  });

  /* ================= Init ================= */
  showHero(0, true);
  heroAutoplay();
  renderProducts();
  renderCart();
  calc();
})();
