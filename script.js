// LUXORA store demo — JavaScript
// Product data is stored in an array of objects.
const products = [
  {id:1,name:"Everyday Tote",category:"fashion",categoryLabel:"Fashion",price:38.00,oldPrice:48.00,badge:"BESTSELLER",rating:"★★★★★",image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=85",fallback:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=85",description:"A versatile everyday bag with a clean silhouette and room for all your essentials."},
  {id:2,name:"Classic Timepiece",category:"fashion",categoryLabel:"Accessories",price:89.00,oldPrice:null,badge:"JUST IN",rating:"★★★★★",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",description:"A minimal watch designed to make every moment feel considered."},
  {id:3,name:"Studio Headphones",category:"tech",categoryLabel:"Technology",price:119.00,oldPrice:139.00,badge:"-15%",rating:"★★★★☆",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",fallback:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",description:"Comfortable over-ear headphones for your playlists, podcasts, and focus time."},
  {id:4,name:"Ceramic Calm Set",category:"home",categoryLabel:"Home & Living",price:32.00,oldPrice:null,badge:"",rating:"★★★★★",image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=700&q=85",description:"A simple ceramic set that brings a little calm to your everyday rituals."},
  {id:5,name:"Soft Knit Sweater",category:"fashion",categoryLabel:"Fashion",price:64.00,oldPrice:null,badge:"POPULAR",rating:"★★★★★",image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=85",description:"An easy-to-style knit with a relaxed fit and a soft, comfortable feel."},
  {id:6,name:"Modern Desk Lamp",category:"home",categoryLabel:"Home & Living",price:54.00,oldPrice:68.00,badge:"LIMITED",rating:"★★★★☆",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",description:"A modern accent light to make your reading corner or workspace feel special."},
  {id:7,name:"Wireless Speaker",category:"tech",categoryLabel:"Technology",price:72.00,oldPrice:null,badge:"",rating:"★★★★★",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",description:"Rich sound in a compact design, ready to move with you around the home."},
  {id:8,name:"Sculptural Vase",category:"home",categoryLabel:"Home & Living",price:27.00,oldPrice:null,badge:"NEW",rating:"★★★★☆",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85",description:"A sculptural finishing touch for shelves, tables, and thoughtful spaces."}

  ,{id:9,name:"Leather Crossbody",category:"fashion",categoryLabel:"Fashion",price:56.00,oldPrice:69.00,badge:"NEW",rating:"★★★★★",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",description:"A compact crossbody bag with a polished look for everyday outings."}
  ,{id:10,name:"Minimal Gold Earrings",category:"fashion",categoryLabel:"Accessories",price:24.00,oldPrice:null,badge:"",rating:"★★★★☆",image:"https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=700&q=85",description:"Subtle gold-tone earrings that add a refined finishing touch."}
  ,{id:11,name:"Weekend Sneakers",category:"fashion",categoryLabel:"Fashion",price:78.00,oldPrice:null,badge:"POPULAR",rating:"★★★★★",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85",description:"Easy everyday sneakers with a clean shape and comfortable feel."}
  ,{id:12,name:"Soft Everyday Hoodie",category:"fashion",categoryLabel:"Fashion",price:49.00,oldPrice:59.00,badge:"-17%",rating:"★★★★☆",image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85",description:"A relaxed hoodie made for comfortable days and casual styling."}
  ,{id:13,name:"Classic Sunglasses",category:"fashion",categoryLabel:"Accessories",price:35.00,oldPrice:null,badge:"JUST IN",rating:"★★★★★",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",description:"A timeless accessory designed to complement your everyday look."}
  ,{id:14,name:"Everyday Backpack",category:"fashion",categoryLabel:"Fashion",price:62.00,oldPrice:null,badge:"",rating:"★★★★☆",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",description:"A practical backpack with a streamlined silhouette and useful storage."}
  ,{id:15,name:"Wireless Earbuds",category:"tech",categoryLabel:"Technology",price:69.00,oldPrice:79.00,badge:"-13%",rating:"★★★★★",image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85",description:"Compact wireless earbuds for music, calls, and daily listening."}
,{id:16,name:"Smart Watch",category:"tech",categoryLabel:"Technology",price:129.00,oldPrice:null,badge:"BESTSELLER",rating:"★★★★★",image:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=700&q=85",fallback:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=700&q=85",description:"A smart everyday companion for notifications and activity tracking."}
,{id:17,name:"Wireless Gaming Controller",category:"tech",categoryLabel:"Technology",price:58.00,oldPrice:null,badge:"NEW",rating:"★★★★★",image:"https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=700&q=85",fallback:"https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=700&q=85",description:"A wireless gaming controller designed for comfortable gaming and smooth control."}
  ,{id:18,name:"Mechanical Keyboard",category:"tech",categoryLabel:"Technology",price:94.00,oldPrice:109.00,badge:"-14%",rating:"★★★★★",image:"https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=700&q=85",description:"A satisfying keyboard for focused work, study, and creative projects."}
  ,{id:19,name:"Wireless Mouse",category:"tech",categoryLabel:"Technology",price:29.00,oldPrice:null,badge:"",rating:"★★★★☆",image:"https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=700&q=85",description:"A comfortable wireless mouse with a simple, modern design."}
  ,{id:20,name:"Ceramic Table Vase",category:"home",categoryLabel:"Home & Living",price:31.00,oldPrice:null,badge:"NEW",rating:"★★★★★",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85",description:"A sculptural vase that brings a soft decorative accent to any room."}
  ,{id:21,name:"Cozy Cushion Set",category:"home",categoryLabel:"Home & Living",price:42.00,oldPrice:49.00,badge:"-14%",rating:"★★★★☆",image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=85",description:"Soft decorative cushions to make your favorite corner feel inviting."}
  ,{id:22,name:"Modern Wall Clock",category:"home",categoryLabel:"Home & Living",price:46.00,oldPrice:null,badge:"",rating:"★★★★☆",image:"https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=700&q=85",description:"A minimal wall clock that blends function with understated style."}
  ,{id:23,name:"Glass Table Lamp",category:"home",categoryLabel:"Home & Living",price:61.00,oldPrice:null,badge:"POPULAR",rating:"★★★★★",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",description:"A warm ambient lamp for bedside tables, desks, and reading spaces."}
  ,{id:24,name:"Natural Serving Tray",category:"home",categoryLabel:"Home & Living",price:28.00,oldPrice:null,badge:"",rating:"★★★★☆",image:"https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=700&q=85",description:"A versatile serving tray for coffee moments and thoughtful hosting."}
];


// Image safety net: if an online image cannot load, show a clean branded placeholder
// instead of a broken-image icon. Product photos still load from their image URLs first.
function makeImagePlaceholder(label = "LUXORA") {
  const safeLabel = String(label).replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eee8dd"/><stop offset="1" stop-color="#d9cbbb"/></linearGradient></defs>
    <rect width="800" height="800" fill="url(#g)"/>
    <circle cx="400" cy="330" r="115" fill="#f8f5ef" opacity=".75"/>
    <path d="M330 360h140M350 400h100" stroke="#b88b63" stroke-width="5" stroke-linecap="round"/>
    <text x="400" y="540" text-anchor="middle" fill="#5b5147" font-family="Georgia,serif" font-size="42">${safeLabel}</text>
    <text x="400" y="590" text-anchor="middle" fill="#85796d" font-family="Arial,sans-serif" font-size="17" letter-spacing="5">IMAGE PREVIEW</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

document.addEventListener("error", event => {
  const image = event.target;
  if (image instanceof HTMLImageElement && !image.dataset.fallbackApplied) {
    image.dataset.fallbackApplied = "true";
    image.src = makeImagePlaceholder(image.alt || "LUXORA");
    image.alt = `${image.alt || "Product"} image placeholder`;
  }
}, true);

// Application state: selected category, cart items and favorites.
let selectedCategory = "all";
let cart = [];
let favorites = [];
let currentProductId = null;

// DOM nodes used by the page.
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryTabs = document.getElementById("categoryTabs");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function getProduct(productId) {
  return products.find(product => product.id === Number(productId));
}

// DOM: create product cards and display them inside the product grid.
function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
      product.categoryLabel.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  document.getElementById("resultsCount").textContent = `${filteredProducts.length} pieces`;

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = '<div class="no-results">No pieces found. Try another search.</div>';
    return;
  }

  productGrid.innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.fallback || product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <button class="favorite-btn ${favorites.includes(product.id) ? "selected" : ""}" data-favorite="${product.id}" aria-label="Add ${product.name} to favorites">
          ${favorites.includes(product.id) ? "♥" : "♡"}
        </button>
        <button class="quick-view" data-view="${product.id}">QUICK VIEW +</button>
      </div>
      <div class="product-info">
        <p class="product-category">${product.categoryLabel}</p>
        <div class="product-name-row"><h3 class="product-name">${product.name}</h3><span class="product-price">${formatPrice(product.price)}</span></div>
        <p class="product-rating">${product.rating} <span style="color:#aaa">·</span> <span style="color:#999">Customer favorite</span></p>
      </div>
    </article>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function updateHeaderCounts() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = totalItems;
  document.getElementById("drawerCount").textContent = `(${totalItems})`;
  document.getElementById("favoriteCount").textContent = favorites.length;
}

function addToCart(productId) {
  const existingItem = cart.find(item => item.id === Number(productId));
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({id:Number(productId), quantity:1});
  }
  renderCart();
  updateHeaderCounts();
  showToast("Added to your bag ♡");
}

function changeQuantity(productId, amount) {
  const item = cart.find(cartItem => cartItem.id === Number(productId));
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) {
    cart = cart.filter(cartItem => cartItem.id !== Number(productId));
  }
  renderCart();
  updateHeaderCounts();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== Number(productId));
  renderCart();
  updateHeaderCounts();
  showToast("Item removed from your bag");
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartFooter = document.getElementById("cartFooter");
  const total = cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + product.price * item.quantity;
  }, 0);

  cartEmpty.style.display = cart.length ? "none" : "block";
  cartFooter.style.display = cart.length ? "block" : "none";
  document.getElementById("cartSubtotal").textContent = formatPrice(total);

  cartItems.innerHTML = cart.map(item => {
    const product = getProduct(item.id);
    return `
      <div class="cart-row">
        <img src="${product.fallback || product.image}" alt="${product.name}">
        <div>
          <h4>${product.name}</h4>
          <p>${formatPrice(product.price)}</p>
          <div class="quantity-controls">
            <button data-quantity="${product.id}" data-change="-1" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button data-quantity="${product.id}" data-change="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="remove-item" data-remove="${product.id}">Remove</button>
      </div>`;
  }).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden","false");
  overlay.classList.add("show");
}
function closePanels() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden","true");
  overlay.classList.remove("show");
  document.getElementById("productModal").classList.remove("open");
  document.getElementById("orderModal").classList.remove("open");
}

function toggleFavorite(productId) {
  const id = Number(productId);
  if (favorites.includes(id)) {
    favorites = favorites.filter(favoriteId => favoriteId !== id);
    showToast("Removed from favorites");
  } else {
    favorites.push(id);
    showToast("Saved to your favorites ♡");
  }
  renderProducts();
  updateHeaderCounts();
}

function openProductModal(productId) {
  const product = getProduct(productId);
  if (!product) return;
  currentProductId = product.id;
  const modal = document.getElementById("productModal");
  document.getElementById("productModalContent").innerHTML = `
    <div class="modal-product">
      <img src="${product.fallback || product.image}" alt="${product.name}">
      <div>
        <p class="eyebrow">${product.categoryLabel}</p>
        <h2 id="modalTitle">${product.name}</h2>
        <div class="modal-price">${formatPrice(product.price)}</div>
        <p>${product.description}</p>
        <p style="margin-top:12px;color:#a58a68">${product.rating}</p>
        <button class="btn btn-dark" id="modalAddToCart">Add to bag <span>↗</span></button>
      </div>
    </div>`;
  modal.classList.add("open");
  overlay.classList.add("show");
  document.getElementById("modalAddToCart").addEventListener("click", () => {
    addToCart(currentProductId);
    modal.classList.remove("open");
  });
}

function openOrderModal() {
  if (cart.length === 0) {
    showToast("Your bag is empty");
    return;
  }
  const total = cart.reduce((sum,item) => sum + getProduct(item.id).price * item.quantity,0);
  const summary = cart.map(item => `${getProduct(item.id).name} × ${item.quantity}`).join("<br>");
  document.getElementById("orderSummary").innerHTML = `<strong>Your selection</strong><br>${summary}<br><strong>Total: ${formatPrice(total)}</strong>`;
  document.getElementById("orderModal").classList.add("open");
  overlay.classList.add("show");
}

// Event listener: category buttons filter the product array.
categoryTabs.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  document.querySelectorAll(".category-tab").forEach(tab => tab.classList.remove("active"));
  button.classList.add("active");
  renderProducts();
});

// Event listener: update products as the visitor types.
searchInput.addEventListener("input", renderProducts);

// Event delegation: handle product quick views and favorites.
productGrid.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const viewButton = event.target.closest("[data-view]");
  if (favoriteButton) toggleFavorite(favoriteButton.dataset.favorite);
  if (viewButton) openProductModal(viewButton.dataset.view);
});

// Event listener: shopping bag controls.
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closePanels);
document.getElementById("continueShopping").addEventListener("click", closePanels);
overlay.addEventListener("click", closePanels);

// Event delegation: change quantity or remove a cart item.
document.getElementById("cartItems").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) changeQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change));
  if (removeButton) removeFromCart(removeButton.dataset.remove);
});

document.getElementById("favoriteNavBtn").addEventListener("click", () => {
  selectedCategory = "all";
  searchInput.value = "";
  renderProducts();
  const favoriteProducts = products.filter(product => favorites.includes(product.id));
  if (favoriteProducts.length === 0) {
    showToast("You haven't saved any favorites yet");
  } else {
    productGrid.innerHTML = favoriteProducts.map(product => `
      <article class="product-card"><div class="product-image-wrap">
      <img class="product-image" src="${product.fallback || product.image}" alt="${product.name}">
      <button class="favorite-btn selected" data-favorite="${product.id}">♥</button>
      <button class="quick-view" data-view="${product.id}">QUICK VIEW +</button></div>
      <div class="product-info"><p class="product-category">${product.categoryLabel}</p>
      <div class="product-name-row"><h3 class="product-name">${product.name}</h3><span class="product-price">${formatPrice(product.price)}</span></div></div></article>`).join("");
  }
  document.getElementById("shop").scrollIntoView({behavior:"smooth"});
});

document.getElementById("checkoutBtn").addEventListener("click", openOrderModal);
document.getElementById("closeProductModal").addEventListener("click", closePanels);
document.getElementById("closeOrderModal").addEventListener("click", closePanels);

// Event handler: validate the order request and prepare a copyable summary.
document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const customerName = document.getElementById("customerName").value.trim();
  const customerEmail = document.getElementById("customerEmail").value.trim();
  const customerPhone = document.getElementById("customerPhone").value.trim();
  const notes = document.getElementById("orderNotes").value.trim();
  const lines = cart.map(item => `${getProduct(item.id).name} x ${item.quantity} — ${formatPrice(getProduct(item.id).price * item.quantity)}`);
  const total = cart.reduce((sum,item) => sum + getProduct(item.id).price * item.quantity,0);
  const requestText = `LUXORA demo order\nName: ${customerName}\nEmail: ${customerEmail}\nPhone: ${customerPhone || "Not provided"}\n${lines.join("\n")}\nTotal: ${formatPrice(total)}\nNotes: ${notes || "None"}`;
  document.getElementById("orderSuccess").hidden = false;
  document.getElementById("orderSuccess").innerHTML = `Thank you, <strong>${customerName}</strong>! Your demo order request is ready. No payment has been made.<br><button class="text-link" type="button" id="copyOrder">Copy order details</button>`;
  document.getElementById("copyOrder").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(requestText);
      showToast("Order details copied");
    } catch {
      showToast("Please select and copy your order details manually");
    }
  });
  cart = [];
  renderCart();
  updateHeaderCounts();
  document.getElementById("orderForm").reset();
});

// Event handler: demo newsletter response.
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("newsletterEmail").value.trim();
  if (email) {
    showToast("Thanks for joining the LUXORA list!");
    event.target.reset();
  }
});

// Mobile navigation menu.
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"));
});

// Initial page rendering.
renderProducts();
renderCart();
updateHeaderCounts();
