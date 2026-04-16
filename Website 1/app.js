// ============================================
//   LUMIÈRE — App Logic
//   app.js
// ============================================

/* ---- State ---- */
let cart = JSON.parse(localStorage.getItem('lumiere_cart') || '[]');
let currentProduct = null;
let currentQty = 1;
let currentMetal = null;
let currentStone = null;
let currentSize = null;
let customConfig = { base: 1200, metalAdd: 0, stoneAdd: 800, engravingAdd: 0, metalLabel: 'Yellow Gold', stoneLabel: 'Diamond' };
let activeFilters = { categories: [], metals: [], stones: [], maxPrice: 50000 };
let filteredProducts = [...PRODUCTS];
let filterCategory = null;

/* ==============================
   LOADER
   ============================== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2200);
  updateCartCount();
  renderFeaturedProducts();
  renderProductsGrid(PRODUCTS);
});

/* ==============================
   CUSTOM CURSOR
   ============================== */
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .product-card, .category-card, .gallery-item').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

/* ==============================
   NAVBAR
   ============================== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Search toggle
document.getElementById('searchToggle').addEventListener('click', () => {
  const bar = document.getElementById('searchBar');
  bar.classList.toggle('open');
  if (bar.classList.contains('open')) {
    setTimeout(() => document.getElementById('searchInput').focus(), 300);
  }
});

function handleSearch() {
  const q = document.getElementById('searchInput').value.toLowerCase().trim();
  if (!q) return;
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.stone?.toLowerCase().includes(q)
  );
  filteredProducts = results;
  showPage('products');
  renderProductsGrid(results);
  document.getElementById('productsCount').textContent = `Found ${results.length} pieces for "${q}"`;
  document.getElementById('searchBar').classList.remove('open');
  document.getElementById('searchInput').value = '';
}

document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSearch();
});

/* ==============================
   MOBILE MENU
   ============================== */
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
  const btn = document.getElementById('menuBtn');
  btn.classList.toggle('active');
  const spans = btn.querySelectorAll('span');
  if (btn.classList.contains('active')) {
    spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  const btn = document.getElementById('menuBtn');
  btn.classList.remove('active');
  btn.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}

/* ==============================
   PAGE ROUTING
   ============================== */
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Page-specific init
  if (pageId === 'cart') renderCart();
  if (pageId === 'checkout') renderCheckout();
}

function filterAndShow(category) {
  filterCategory = category;
  // Check corresponding checkbox
  document.querySelectorAll('.filters-sidebar input[type="checkbox"]').forEach(cb => {
    if (cb.value === category) cb.checked = true;
  });
  applyFilters();
  showPage('products');
}

/* ==============================
   HERO PARALLAX
   ============================== */
window.addEventListener('scroll', () => {
  const heroBg = document.getElementById('heroBg');
  if (heroBg) {
    heroBg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }
});

/* ==============================
   PRODUCT RENDERING
   ============================== */
function renderFeaturedProducts() {
  const featured = PRODUCTS.filter(p => FEATURED_IDS.includes(p.id)).slice(0, 8);
  document.getElementById('featuredGrid').innerHTML = featured.map(p => productCardHTML(p)).join('');
}

function renderProductsGrid(products) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  if (products.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--gray)"><p style="font-family:var(--font-serif);font-size:1.5rem;margin-bottom:1rem">No pieces found</p><p>Try adjusting your filters</p></div>';
    return;
  }
  grid.innerHTML = products.map(p => productCardHTML(p)).join('');
  document.getElementById('productsCount').textContent = `Showing ${products.length} pieces`;
}

function productCardHTML(p) {
  return `
    <div class="product-card" onclick="openProduct(${p.id})">
      <div class="product-card-img">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `<div class="product-card-badge">${p.badge}</div>` : ''}
        <div class="product-card-actions">
          <button class="product-action-btn" onclick="event.stopPropagation(); quickAddToCart(${p.id})" title="Add to Cart">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </button>
          <button class="product-action-btn" onclick="event.stopPropagation(); openProduct(${p.id})" title="Quick View">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
      </div>
      <div class="product-card-info">
        <p class="product-card-category">${p.category}</p>
        <h3 class="product-card-name">${p.name}</h3>
        <div class="product-card-footer">
          <div>
            <span class="product-card-price">$${p.price.toLocaleString()}</span>
            ${p.originalPrice ? `<span class="product-card-original">$${p.originalPrice.toLocaleString()}</span>` : ''}
          </div>
          <span class="product-card-rating">★ ${p.rating}</span>
        </div>
      </div>
    </div>
  `;
}

/* ==============================
   PRODUCT DETAIL
   ============================== */
function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  currentProduct = p;
  currentQty = 1;
  currentMetal = p.metals[0] || null;
  currentStone = p.stones[0] || null;
  currentSize = p.sizes[0] || null;

  // Populate detail page
  document.getElementById('detailBreadcrumb').textContent = p.name;
  document.getElementById('detailName').textContent = p.name;
  document.getElementById('detailDesc').textContent = p.description;
  document.getElementById('detailBadge').textContent = p.badge || 'Fine Jewelry';
  document.getElementById('qtyDisplay').textContent = 1;
  updateDetailPrice();

  // Main image
  const mainImg = document.getElementById('mainProductImg');
  mainImg.src = p.images[0];
  mainImg.alt = p.name;

  // Thumbs
  const thumbs = document.getElementById('galleryThumbs');
  thumbs.innerHTML = p.images.map((img, i) => `
    <img src="${img}" alt="View ${i+1}" class="${i===0?'active':''}" onclick="changeMainImg(this, '${img}')"/>
  `).join('');

  // Metal swatches
  const metalEl = document.getElementById('metalSwatches');
  metalEl.innerHTML = p.metals.map((m, i) => `
    <div class="option-swatch ${i===0?'active':''}" 
         style="background:${m.color}" 
         title="${m.label}"
         onclick="selectDetailMetal(this, '${m.id}', ${m.priceAdd}, '${m.label}')">
    </div>
  `).join('');

  // Stone swatches
  const stoneEl = document.getElementById('stoneSwatches');
  if (p.stones.length > 0) {
    stoneEl.innerHTML = p.stones.map((s, i) => `
      <div class="stone-swatch-sm ${i===0?'active':''}" 
           style="background:${s.color};border-radius:4px"
           title="${s.label}"
           onclick="selectDetailStone(this, '${s.id}', ${s.priceAdd}, '${s.label}')">
        <span>${s.label.charAt(0)}</span>
      </div>
    `).join('');
    stoneEl.parentElement.style.display = '';
  } else {
    stoneEl.parentElement.style.display = 'none';
  }

  // Sizes
  const sizeEl = document.getElementById('sizeOptions');
  sizeEl.innerHTML = p.sizes.map((s, i) => `
    <div class="size-opt ${i===0?'active':''}" onclick="selectDetailSize(this, '${s}')">${s}</div>
  `).join('');

  // Setup zoom
  setupZoom(mainImg);

  showPage('detail');
}

function changeMainImg(thumb, src) {
  document.getElementById('mainProductImg').src = src;
  document.querySelectorAll('.gallery-thumbs img').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

function setupZoom(img) {
  img.addEventListener('mousemove', function(e) {
    const rect = img.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    img.style.transformOrigin = `${x}% ${y}%`;
    img.style.transform = 'scale(1.5)';
  });
  img.addEventListener('mouseleave', function() {
    img.style.transform = 'scale(1)';
    img.style.transformOrigin = 'center center';
  });
}

function updateDetailPrice() {
  if (!currentProduct) return;
  const base = currentProduct.price;
  const metalAdd = currentMetal?.priceAdd || 0;
  const stoneAdd = currentStone?.priceAdd || 0;
  const total = (base + metalAdd + stoneAdd) * currentQty;
  document.getElementById('detailPrice').textContent = '$' + total.toLocaleString();
}

function selectDetailMetal(el, id, priceAdd, label) {
  document.querySelectorAll('#metalSwatches .option-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  currentMetal = { id, priceAdd, label };
  updateDetailPrice();
}

function selectDetailStone(el, id, priceAdd, label) {
  document.querySelectorAll('#stoneSwatches .stone-swatch-sm').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  currentStone = { id, priceAdd, label };
  updateDetailPrice();
}

function selectDetailSize(el, size) {
  document.querySelectorAll('#sizeOptions .size-opt').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  currentSize = size;
}

function changeQty(delta) {
  currentQty = Math.max(1, currentQty + delta);
  document.getElementById('qtyDisplay').textContent = currentQty;
  updateDetailPrice();
}

function addCurrentToCart() {
  if (!currentProduct) return;
  const base = currentProduct.price;
  const metalAdd = currentMetal?.priceAdd || 0;
  const stoneAdd = currentStone?.priceAdd || 0;
  const price = base + metalAdd + stoneAdd;

  const item = {
    id: currentProduct.id,
    name: currentProduct.name,
    image: currentProduct.images[0],
    price,
    qty: currentQty,
    metal: currentMetal?.label || '',
    stone: currentStone?.label || '',
    size: currentSize || ''
  };
  addToCart(item);
}

/* ==============================
   CART
   ============================== */
function addToCart(item) {
  const existing = cart.find(c =>
    c.id === item.id && c.metal === item.metal && c.stone === item.stone && c.size === item.size
  );
  if (existing) {
    existing.qty += item.qty;
  } else {
    cart.push({ ...item, cartId: Date.now() + Math.random() });
  }
  saveCart();
  updateCartCount();
  showToast(`${item.name} added to cart`);
}

function quickAddToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  addToCart({
    id: p.id,
    name: p.name,
    image: p.images[0],
    price: p.price,
    qty: 1,
    metal: p.metals[0]?.label || '18K Gold',
    stone: p.stones[0]?.label || '',
    size: p.sizes[0] || ''
  });
}

function saveCart() {
  localStorage.setItem('lumiere_cart', JSON.stringify(cart));
}

function updateCartCount() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = total;
  const mob = document.getElementById('mobileCartCount');
  if (mob) mob.textContent = total;
}

function renderCart() {
  const container = document.getElementById('cartItems');
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <h2>Your Cart is Empty</h2>
        <p>Explore our collections to find your perfect piece.</p>
        <br/>
        <button class="btn-primary" onclick="showPage('products')">Explore Collection</button>
      </div>`;
    document.getElementById('cartSubtotal').textContent = '$0';
    document.getElementById('cartTotal').textContent = '$0';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}"/>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${[item.metal, item.stone, item.size ? 'Size ' + item.size : ''].filter(Boolean).join(' · ')}</p>
        <div class="qty-selector" style="width:fit-content">
          <button onclick="updateCartQty('${item.cartId}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateCartQty('${item.cartId}', 1)">+</button>
        </div>
      </div>
      <div class="cart-item-actions">
        <span class="cart-item-price">$${(item.price * item.qty).toLocaleString()}</span>
        <button class="cart-item-remove" onclick="removeFromCart('${item.cartId}')">Remove</button>
      </div>
    </div>
  `).join('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartSubtotal').textContent = '$' + subtotal.toLocaleString();
  document.getElementById('cartTotal').textContent = '$' + subtotal.toLocaleString();
}

function updateCartQty(cartId, delta) {
  const item = cart.find(c => String(c.cartId) === String(cartId));
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartCount();
  renderCart();
}

function removeFromCart(cartId) {
  cart = cart.filter(c => String(c.cartId) !== String(cartId));
  saveCart();
  updateCartCount();
  renderCart();
  showToast('Item removed from cart');
}

/* ==============================
   CHECKOUT
   ============================== */
function renderCheckout() {
  const items = document.getElementById('checkoutItems');
  items.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <img src="${item.image}" alt="${item.name}"/>
      <div class="checkout-item-info">
        <h5>${item.name}</h5>
        <p>Qty: ${item.qty} · ${item.metal}</p>
      </div>
      <span class="checkout-item-price">$${(item.price * item.qty).toLocaleString()}</span>
    </div>
  `).join('') || '<p style="color:var(--gray);font-size:.85rem">Cart is empty</p>';

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('checkoutSubtotal').textContent = '$' + subtotal.toLocaleString();
  document.getElementById('checkoutTotalDisplay').textContent = '$' + subtotal.toLocaleString();
  document.getElementById('checkoutTotal').textContent = '$' + subtotal.toLocaleString();
}

function handleCheckout(e) {
  e.preventDefault();
  // Simulate order placement
  showToast('✦ Order placed successfully! Thank you for choosing LUMIÈRE.');
  cart = [];
  saveCart();
  updateCartCount();
  setTimeout(() => showPage('home'), 2000);
}

/* ==============================
   PRODUCTS FILTERS & SORT
   ============================== */
function applyFilters() {
  const categoryChecks = [...document.querySelectorAll('.filters-sidebar input[type="checkbox"]')]
    .filter(cb => ['rings','necklaces','earrings','bracelets'].includes(cb.value) && cb.checked)
    .map(cb => cb.value);

  const maxPrice = parseInt(document.getElementById('priceRange').value);

  let result = PRODUCTS.filter(p => {
    const catMatch = categoryChecks.length === 0 || categoryChecks.includes(p.category);
    const priceMatch = p.price <= maxPrice;
    return catMatch && priceMatch;
  });

  filteredProducts = result;
  renderProductsGrid(result);
}

function clearFilters() {
  document.querySelectorAll('.filters-sidebar input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.getElementById('priceRange').value = 50000;
  document.getElementById('priceDisplay').textContent = '$50,000';
  filteredProducts = [...PRODUCTS];
  renderProductsGrid(PRODUCTS);
}

function updatePriceDisplay(val) {
  const formatted = parseInt(val).toLocaleString();
  document.getElementById('priceDisplay').textContent = '$' + formatted;
  applyFilters();
}

function sortProducts(val) {
  let sorted = [...filteredProducts];
  if (val === 'price-asc') sorted.sort((a,b) => a.price - b.price);
  else if (val === 'price-desc') sorted.sort((a,b) => b.price - a.price);
  else if (val === 'newest') sorted.sort((a,b) => b.id - a.id);
  renderProductsGrid(sorted);
}

/* ==============================
   CUSTOMIZER
   ============================== */
function selectMetal(el) {
  document.querySelectorAll('.cswatch[data-metal]').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  const price = parseInt(el.dataset.price);
  const label = el.dataset.metal.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase());
  customConfig.metalAdd = price;
  customConfig.metalLabel = label;
  updateCustomPrice();

  // Update preview glow color
  const glows = {
    'yellow-gold': 'rgba(212,160,23,0.15)',
    'white-gold': 'rgba(200,200,200,0.1)',
    'rose-gold': 'rgba(197,131,107,0.15)',
    'platinum': 'rgba(170,170,170,0.1)'
  };
  document.getElementById('previewGlow').style.background = glows[el.dataset.metal] || 'transparent';
}

function selectStone(el) {
  document.querySelectorAll('.cswatch.stone-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  const price = parseInt(el.dataset.price);
  const label = el.dataset.stone.charAt(0).toUpperCase() + el.dataset.stone.slice(1);
  customConfig.stoneAdd = price;
  customConfig.stoneLabel = label;
  updateCustomPrice();
}

function selectSize(el) {
  document.querySelectorAll('.size-grid .size-btn').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
}

function selectFont(el, font) {
  document.querySelectorAll('.font-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function updateEngraving(val) {
  const hasEngraving = val.trim().length > 0;
  customConfig.engravingAdd = hasEngraving ? 50 : 0;
  document.getElementById('engravingRow').style.display = hasEngraving ? 'flex' : 'none';
  updateCustomPrice();
}

function updateCustomPrice() {
  const total = customConfig.base + customConfig.metalAdd + customConfig.stoneAdd + customConfig.engravingAdd;
  document.getElementById('customTotal').textContent = '$' + total.toLocaleString();
  document.getElementById('metalRow').innerHTML = `<span>Metal (${customConfig.metalLabel})</span><span>${customConfig.metalAdd >= 0 ? '+' : ''}$${customConfig.metalAdd.toLocaleString()}</span>`;
  document.getElementById('stoneRow').innerHTML = `<span>Stone (${customConfig.stoneLabel})</span><span>+$${customConfig.stoneAdd.toLocaleString()}</span>`;
}

function addCustomToCart() {
  const total = customConfig.base + customConfig.metalAdd + customConfig.stoneAdd + customConfig.engravingAdd;
  addToCart({
    id: 'custom-' + Date.now(),
    name: 'Custom ' + customConfig.metalLabel + ' Ring',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
    price: total,
    qty: 1,
    metal: customConfig.metalLabel,
    stone: customConfig.stoneLabel,
    size: document.querySelector('.size-grid .size-btn.active')?.textContent || '6'
  });
}

/* ==============================
   AUTH
   ============================== */
function switchAuth(type) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  if (type === 'login') {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('signupForm').classList.add('hidden');
  } else {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
  }
}

function handleLogin(e) {
  e.preventDefault();
  showToast('Welcome back to LUMIÈRE!');
  showPage('home');
}

function handleSignup(e) {
  e.preventDefault();
  showToast('Welcome to LUMIÈRE — your account has been created.');
  showPage('home');
}

/* ==============================
   CONTACT / NEWSLETTER
   ============================== */
function handleContact(e) {
  e.preventDefault();
  showToast('Message sent. We\'ll be in touch within 24 hours.');
  e.target.reset();
}

function handleNewsletter(e) {
  e.preventDefault();
  showToast('You\'ve joined the LUMIÈRE Circle. Thank you!');
  e.target.reset();
}

/* ==============================
   TOAST
   ============================== */
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ==============================
   INTERSECTION OBSERVER — Reveal
   ============================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

// We'll apply to cards dynamically
function observeCards() {
  document.querySelectorAll('.product-card, .value-card, .testimonial-card, .team-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });
}

// Re-observe after page changes
const origShowPage = showPage;
// Delay observe after render
setTimeout(observeCards, 100);

/* ==============================
   DYNAMIC CURSOR DELEGATION
   ============================== */
document.addEventListener('mouseover', e => {
  if (e.target.closest('a, button, .product-card, .category-card, .gallery-item')) {
    document.body.classList.add('cursor-hover');
  }
});
document.addEventListener('mouseout', e => {
  if (e.target.closest('a, button, .product-card, .category-card, .gallery-item')) {
    document.body.classList.remove('cursor-hover');
  }
});
