/* ===========================
   GD STORE — APP.JS
   Full e-commerce functionality
   =========================== */

// ===========================
// PRODUCT DATA
// ===========================
const products = [
  // MODE - VÊTEMENTS
  {
    id: 1,
    name: 'Robe Élégante Fleurie',
    category: 'mode',
    price: 3500,
    oldPrice: 5000,
    image: 'images/vetement/robe1-rouge.jpg',
    images: ['images/vetement/robe1-rouge.jpg', 'images/vetement/robe1-rouge-.jpg', 'images/vetement/robe1-blue.jpg', 'images/vetement/robe1-noir.jpg'],
    badge: 'sale',
    desc: 'Bèl rad fleri pou sòti oswa pou rès lakay. Materyèl lejè e konfòtab. Disponib nan tout tay.',
    isNew: false,
    inStock: true
  },
  {
    id: 2,
    name: 'Ensemble Sport Femme',
    category: 'mode',
    price: 4200,
    oldPrice: null,
    image: 'images/vetement/robe2.jpg',
    images: ['images/vetement/robe2.jpg', 'images/vetement/robe2-.jpg'],
    badge: 'new',
    desc: 'Ensemble sport qualité premium. Idéal pour le fitness et les activités quotidiennes.',
    isNew: true,
    inStock: true
  },
  {
    id: 3,
    name: 'Chemise Homme Premium',
    category: 'mode',
    price: 2800,
    oldPrice: 3500,
    image: 'images/vetement/robe3-jaune.jpg',
    images: ['images/vetement/robe3-jaune.jpg', 'images/vetement/robe3-jaune-.jpg'],
    badge: 'sale',
    desc: 'Chemise homme coupe slim. Tissu respirant, parfait pour le bureau ou les sorties.',
    isNew: false,
    inStock: true
  },
  {
    id: 4,
    name: 'Jeans Slim Fit',
    category: 'mode',
    price: 3800,
    oldPrice: null,
    image: 'images/vetement/pantalon.jpg',
    images: ['images/vetement/pantalon.jpg', 'images/vetement/pantalon1.jpg', 'images/vetement/pantalon2.jpg', 'images/vetement/pantalon2-.jpg'],
    badge: 'new',
    desc: 'Jeans slim de qualité supérieure. Coupe moderne adaptée à toutes les morphologies.',
    isNew: true,
    inStock: true
  },
  {
    id: 5,
    name: 'Robe de Soirée Dorée',
    category: 'mode',
    price: 6500,
    oldPrice: 8000,
    image: 'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=500&q=80',
    badge: 'sale',
    desc: 'Rad swa doré pou bal oswa selebrasyon. Bezyen ak èlègans pou okenn evènman.',
    isNew: false,
    inStock: true
  },
  {
    id: 6,
    name: 'T-Shirt Oversize Unisex',
    category: 'mode',
    price: 1500,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&q=80',
    badge: 'new',
    desc: 'T-shirt oversize tendance, unisex. 100% coton doux, disponible en plusieurs coloris.',
    isNew: true,
    inStock: true
  },

  // CHAUSSURES
  {
    id: 7,
    name: 'Sandales Blanches Classic',
    category: 'chaussures',
    price: 5500,
    oldPrice: 7000,
    image: 'images/chaussure/sandal-blanc.jpg',
    images: ['images/chaussure/sandal-blanc.jpg', 'images/chaussure/sandal-blanc-.jpg'],
    badge: 'sale',
    desc: 'Sandales blanches classiques ultra tendance. Semelle confortable, qualité durable.',
    isNew: false,
    inStock: true
  },
  {
    id: 8,
    name: 'Sandales Grises Élégantes',
    category: 'chaussures',
    price: 4500,
    oldPrice: null,
    image: 'images/chaussure/sandal-gris.jpg',
    images: ['images/chaussure/sandal-gris.jpg', 'images/chaussure/sandal-gris-.jpg'],
    badge: 'new',
    desc: 'Sandales grises élégantes pour toutes occasions. Design moderne et confortable.',
    isNew: true,
    inStock: true
  },
  {
    id: 9,
    name: 'Sandales Noires Tressées',
    category: 'chaussures',
    price: 2800,
    oldPrice: 3500,
    image: 'images/chaussure/sandal-noir.jpg',
    images: ['images/chaussure/sandal-noir.jpg', 'images/chaussure/sandal-noir-.jpg'],
    badge: 'sale',
    desc: 'Sandales tressées noires stylées, parfaites pour l\'été haïtien. Légères et durables.',
    isNew: false,
    inStock: true
  },
  {
    id: 10,
    name: 'Sandales Vertes Casual',
    category: 'chaussures',
    price: 3200,
    oldPrice: null,
    image: 'images/chaussure/sandal-vert.jpg',
    badge: 'new',
    desc: 'Sandales vertes casual pour un look décontracté. Confort et style au rendez-vous.',
    isNew: true,
    inStock: true
  },

  // TECH
  {
    id: 11,
    name: 'Écouteurs Bluetooth Pro',
    category: 'tech',
    price: 7500,
    oldPrice: 10000,
    image: 'images/tech-gadget/-6047380950422851358_119.jpg',
    badge: 'sale',
    desc: 'Écouteurs sans fil avec réduction de bruit active. Autonomie 30h, son cristallin.',
    isNew: false,
    inStock: true
  },
  {
    id: 12,
    name: 'Montre Connectée Sport',
    category: 'tech',
    price: 9000,
    oldPrice: 12000,
    image: 'images/tech-gadget/-6049537887293869752_119.jpg',
    badge: 'sale',
    desc: 'Montre smart watch multifonctions. Suivi santé, notifications, GPS intégré.',
    isNew: false,
    inStock: true
  },
  {
    id: 13,
    name: 'Powerbank 20000mAh',
    category: 'tech',
    price: 4800,
    oldPrice: null,
    image: 'images/tech-gadget/-6049945810402741995_119.jpg',
    badge: 'new',
    desc: 'Powerbank 20000mAh chargement rapide 65W. Idéal pour les coupures de courant.',
    isNew: true,
    inStock: true
  },
  {
    id: 14,
    name: 'Casque Gaming RGB',
    category: 'tech',
    price: 5500,
    oldPrice: 7000,
    image: 'https://images.unsplash.com/photo-1583394293214-0d3f9c72d7ee?w=500&q=80',
    badge: 'sale',
    desc: 'Casque gaming avec éclairage RGB et micro intégré. Son surround 7.1 virtuel.',
    isNew: false,
    inStock: true
  },

  // ACCESSOIRES
  {
    id: 15,
    name: 'Collier Doré Délicat',
    category: 'accessoires',
    price: 2200,
    oldPrice: 3000,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80',
    badge: 'sale',
    desc: 'Collier chaîne dorée finement travaillé. Style minimaliste tendance, plaqué or.',
    isNew: false,
    inStock: true
  },
  {
    id: 16,
    name: 'Sac à Main Bandoulière',
    category: 'accessoires',
    price: 5800,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80',
    badge: 'new',
    desc: 'Sac bandoulière femme cuir synthétique premium. Multiple compartiments, très pratique.',
    isNew: true,
    inStock: true
  },
  {
    id: 17,
    name: 'Bracelet Set 5 Pièces',
    category: 'accessoires',
    price: 1800,
    oldPrice: 2500,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80',
    badge: 'sale',
    desc: 'Set de 5 bracelets assortis dorés et argentés. Parfait pour compléter tout look.',
    isNew: false,
    inStock: true
  },
  {
    id: 18,
    name: 'Lunettes de Soleil Aviator',
    category: 'accessoires',
    price: 3200,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=500&q=80',
    badge: 'new',
    desc: 'Lunettes aviator UV400 protection. Style intemporel, adaptées à toutes les morphologies.',
    isNew: true,
    inStock: true
  },

  // BEAUTÉ
  {
    id: 19,
    name: 'Crème CeraVe Hydratante',
    category: 'beaute',
    price: 8500,
    oldPrice: 11000,
    image: 'images/beaute-soin/creme ceraVe.jpg',
    images: ['images/beaute-soin/creme ceraVe.jpg', 'images/beaute-soin/affiche creme ceraVe.jpg'],
    badge: 'sale',
    desc: 'Crème hydratante CeraVe pour le visage et le corps. Formule enrichie en céramides.',
    isNew: false,
    inStock: true
  },
  {
    id: 20,
    name: 'Kit Skincare Hydratation',
    category: 'beaute',
    price: 4500,
    oldPrice: null,
    image: 'images/beaute-soin/creme.jpg',
    badge: 'new',
    desc: 'Kit soin visage complet : nettoyant, sérum, hydratant. Pour une peau lumineuse.',
    isNew: true,
    inStock: true
  },
  {
    id: 21,
    name: 'Palette Maquillage 24 Teintes',
    category: 'beaute',
    price: 3800,
    oldPrice: 5000,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&q=80',
    badge: 'sale',
    desc: 'Palette fards à paupières 24 teintes longue tenue. Haute pigmentation professionnelle.',
    isNew: false,
    inStock: true
  },
  {
    id: 22,
    name: 'Huile Capillaire Premium',
    category: 'beaute',
    price: 2200,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=500&q=80',
    badge: 'new',
    desc: 'Huile nourrissante pour cheveux. Formule naturelle à l\'argan et à la kératine.',
    isNew: true,
    inStock: true
  },

  // VALISES
  {
    id: 23,
    name: 'Valise Premium Voyage',
    category: 'accessoires',
    price: 12500,
    oldPrice: 15000,
    image: 'images/valise/-6049677649824648865_119.jpg',
    badge: 'sale',
    desc: 'Valise rigide premium avec roulettes silencieuses. Capacité 25L, idéale pour les voyages.',
    isNew: false,
    inStock: true
  },
  {
    id: 24,
    name: 'Sac de Voyage Léger',
    category: 'accessoires',
    price: 6800,
    oldPrice: null,
    image: 'images/valise/-6049684946974084699_121.jpg',
    badge: 'new',
    desc: 'Sac de voyage léger et résistant. Parfait pour les courts séjours et déplacements.',
    isNew: true,
    inStock: true
  }
];

// Promo products (subset)
const promoProducts = products.filter(p => p.oldPrice && [1, 3, 7, 11, 15, 19, 21].includes(p.id));
const WA_PHONE = '50946384315';
const WA_LINK = `https://wa.me/${WA_PHONE}`;

// ===========================
// STATE
// ===========================
let cart = JSON.parse(localStorage.getItem('gd_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('gd_wishlist') || '[]');
let currentFilter = 'all';
let currentSort = 'popular';
let priceFilter = null;
let visibleCount = 8;
let currentSlide = 0;
let slideInterval;
let testiOffset = 0;
let modalCarouselInterval; // Pour l'autoplay du modal

// ===========================
// UTILS
// ===========================
function formatPrice(p) {
  return p.toLocaleString('fr-HT') + ' HTG';
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function saveCart() { localStorage.setItem('gd_cart', JSON.stringify(cart)); }
function saveWishlist() { localStorage.setItem('gd_wishlist', JSON.stringify(wishlist)); }

// ===========================
// CART
// ===========================
function addToCart(id, e) {
  if (e) e.stopPropagation();
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`✅ ${product.name} — ajouté au panier!`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); renderCart(); }
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const badge = document.getElementById('cartBadge');
  const totalEl = document.getElementById('cartTotal');

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';

  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-state"><p>Panye ou vid. / Votre panier est vide.</p><a href="#produits" class="btn btn-primary btn-sm" onclick="closeAllPanels()">Achte kounye a</a></div>`;
    footer.style.display = 'none';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${item.image}" alt="${item.name}" loading="lazy"/></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQty(${item.id},-1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id},1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Retire">✕</button>
    </div>
  `).join('');

  totalEl.textContent = formatPrice(total);
  footer.style.display = 'block';
}

// ===========================
// WISHLIST
// ===========================
function toggleWishlist(id, e) {
  if (e) e.stopPropagation();
  const product = products.find(p => p.id === id);
  const idx = wishlist.findIndex(i => i.id === id);
  if (idx >= 0) {
    wishlist.splice(idx, 1);
    showToast(`💔 Retire nan faworit yo`);
  } else {
    wishlist.push(product);
    showToast(`❤️ ${product.name} — ajouté aux favoris!`);
  }
  saveWishlist();
  renderWishlist();
  // Update all heart buttons
  document.querySelectorAll(`[data-wishlist-id="${id}"]`).forEach(btn => {
    btn.classList.toggle('wishlisted', wishlist.some(i => i.id === id));
  });
}

function renderWishlist() {
  const container = document.getElementById('wishlistItems');
  const badge = document.getElementById('wishlistBadge');

  badge.textContent = wishlist.length;
  badge.style.display = wishlist.length > 0 ? 'flex' : 'none';

  if (wishlist.length === 0) {
    container.innerHTML = `<div class="empty-state"><p>Pa gen faworit ankò. / Aucun favori pour l'instant.</p></div>`;
    return;
  }

  container.innerHTML = wishlist.map(item => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${item.image}" alt="${item.name}" loading="lazy"/></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <button class="add-to-cart" style="margin-top:8px; font-size:10px; padding:6px" onclick="addToCart(${item.id})">+ Ajoute nan panye</button>
      </div>
      <button class="cart-item-remove" onclick="toggleWishlist(${item.id})" title="Retire">✕</button>
    </div>
  `).join('');
}

// ===========================
// PANELS
// ===========================
function openPanel(panelId) {
  closeAllPanels();
  document.getElementById(panelId).classList.add('open');
  document.getElementById('panelOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeAllPanels() {
  document.querySelectorAll('.cart-panel').forEach(p => p.classList.remove('open'));
  document.getElementById('panelOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ===========================
// PRODUCT RENDERING
// ===========================
function createImageCarousel(images, altText) {
  const carouselId = `carousel-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  return `
    <div class="image-carousel" id="${carouselId}" data-images="${images.length}">
      <div class="carousel-images">
        ${images.map((img, index) => `<img src="${img}" alt="${altText} - Vue ${index + 1}" loading="lazy" class="${index === 0 ? 'active' : ''}"/>`).join('')}
      </div>
      ${images.length > 1 ? `
        <div class="carousel-controls">
          <button class="carousel-prev" data-carousel="${carouselId}" data-direction="-1">‹</button>
          <div class="carousel-dots">
            ${images.map((_, index) => `<span class="dot ${index === 0 ? 'active' : ''}" data-carousel="${carouselId}" data-slide="${index}"></span>`).join('')}
          </div>
          <button class="carousel-next" data-carousel="${carouselId}" data-direction="1">›</button>
        </div>
      ` : ''}
    </div>
  `;
}

function changeCarouselImage(carouselId, direction) {
  const carousel = document.getElementById(carouselId);
  if (!carousel) return;

  const images = carousel.querySelectorAll('.carousel-images img');
  const dots = carousel.querySelectorAll('.dot');
  let currentIndex = Array.from(images).findIndex(img => img.classList.contains('active'));

  images[currentIndex].classList.remove('active');
  dots[currentIndex].classList.remove('active');

  currentIndex = (currentIndex + direction + images.length) % images.length;

  images[currentIndex].classList.add('active');
  dots[currentIndex].classList.add('active');
}

function goToCarouselImage(carouselId, index) {
  const carousel = document.getElementById(carouselId);
  if (!carousel) return;

  const images = carousel.querySelectorAll('.carousel-images img');
  const dots = carousel.querySelectorAll('.dot');

  images.forEach(img => img.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  images[index].classList.add('active');
  dots[index].classList.add('active');
}

function changeModalCarouselImage(carouselId, direction) {
  const carousel = document.getElementById(carouselId);
  if (!carousel) return;

  const images = carousel.querySelectorAll('.modal-carousel-images img');
  const dots = carousel.querySelectorAll('.modal-dot');
  let currentIndex = Array.from(images).findIndex(img => img.classList.contains('active'));

  images[currentIndex].classList.remove('active');
  dots[currentIndex].classList.remove('active');

  currentIndex = (currentIndex + direction + images.length) % images.length;

  images[currentIndex].classList.add('active');
  dots[currentIndex].classList.add('active');
}

function goToModalCarouselImage(carouselId, index) {
  const carousel = document.getElementById(carouselId);
  if (!carousel) return;

  const images = carousel.querySelectorAll('.modal-carousel-images img');
  const dots = carousel.querySelectorAll('.modal-dot');

  images.forEach(img => img.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  images[index].classList.add('active');
  dots[index].classList.add('active');
}

function startModalCarouselAutoplay(carouselId, totalImages) {
  // Arrêter l'autoplay précédent s'il existe
  stopModalCarouselAutoplay();

  let currentIndex = 0;

  modalCarouselInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % totalImages;
    changeModalCarouselImage(carouselId, 1);
  }, 3000); // Change d'image toutes les 3 secondes
}

function stopModalCarouselAutoplay() {
  if (modalCarouselInterval) {
    clearInterval(modalCarouselInterval);
    modalCarouselInterval = null;
  }
}

function restartModalAutoplay(carouselId) {
  stopModalCarouselAutoplay();
  setTimeout(() => {
    startModalCarouselAutoplay(carouselId);
  }, 5000); // Redémarrer après 5 secondes d'inactivité
}

// Make functions globally available
window.changeCarouselImage = changeCarouselImage;
window.goToCarouselImage = goToCarouselImage;
window.changeModalCarouselImage = changeModalCarouselImage;
window.goToModalCarouselImage = goToModalCarouselImage;

function initImageCarousels() {
  // Event listeners for carousel controls
  document.addEventListener('click', (e) => {
    const target = e.target;

    // Handle prev/next buttons (product grid)
    if (target.classList.contains('carousel-prev') || target.classList.contains('carousel-next')) {
      e.preventDefault();
      const carouselId = target.dataset.carousel;
      const direction = parseInt(target.dataset.direction);
      changeCarouselImage(carouselId, direction);
    }

    // Handle dots (product grid)
    if (target.classList.contains('dot')) {
      e.preventDefault();
      const carouselId = target.dataset.carousel;
      const slideIndex = parseInt(target.dataset.slide);
      goToCarouselImage(carouselId, slideIndex);
    }

    // Handle modal carousel prev/next buttons
    if (target.classList.contains('modal-carousel-prev') || target.classList.contains('modal-carousel-next')) {
      e.preventDefault();
      const carouselId = target.dataset.modalCarousel;
      const direction = parseInt(target.dataset.direction);
      changeModalCarouselImage(carouselId, direction);

      // Redémarrer l'autoplay après interaction manuelle
      restartModalAutoplay(carouselId);
    }

    // Handle modal carousel dots
    if (target.classList.contains('modal-dot')) {
      e.preventDefault();
      const carouselId = target.dataset.modalCarousel;
      const slideIndex = parseInt(target.dataset.slide);
      goToModalCarouselImage(carouselId, slideIndex);

      // Redémarrer l'autoplay après interaction manuelle
      restartModalAutoplay(carouselId);
    }
  });
}

function createProductCard(product, isPromo = false) {
  const isWished = wishlist.some(i => i.id === product.id);
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  // Créer le carrousel si plusieurs images
  const hasMultipleImages = product.images && product.images.length > 1;
  const imageContent = hasMultipleImages
    ? createImageCarousel(product.images, product.name)
    : `<img src="${product.image}" alt="${product.name}" loading="lazy"/>`;

  return `
    <div class="product-card ${isPromo ? '' : ''}" data-category="${product.category}" data-id="${product.id}" onclick="openProductModal(${product.id})">
      <div class="product-image">
        ${imageContent}
        <div class="product-badges">
          ${product.badge === 'new' ? '<span class="badge-tag badge-new">Nouvo</span>' : ''}
          ${product.badge === 'sale' ? '<span class="badge-tag badge-sale">Promo</span>' : ''}
        </div>
        <div class="product-actions">
          <button class="action-btn ${isWished ? 'wishlisted' : ''}" data-wishlist-id="${product.id}" onclick="toggleWishlist(${product.id}, event)" title="${isWished ? 'Retire faworit' : 'Ajoute faworit'}">
            ${isWished ? '❤️' : '🤍'}
          </button>
          <button class="action-btn" onclick="addToCart(${product.id}, event)" title="Ajoute nan panye">🛒</button>
          <button class="action-btn" onclick="openProductModal(${product.id}); event.stopPropagation();" title="Wè detay">👁</button>
        </div>
      </div>
      <div class="product-body">
        <div class="product-category">${getCategoryLabel(product.category)}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
          ${discount ? `<span class="price-discount">-${discount}%</span>` : ''}
        </div>
        <button class="add-to-cart" onclick="addToCart(${product.id}, event)">
          + Ajoute / Ajouter
        </button>
      </div>
    </div>
  `;
}

function getCategoryLabel(cat) {
  const map = { mode: 'Mode & Vêtements', chaussures: 'Chaussures', tech: 'Tech & Gadgets', accessoires: 'Accessoires', beaute: 'Beauté & Soin' };
  return map[cat] || cat;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const noResults = document.getElementById('noResults');
  const loadMore = document.getElementById('loadMoreBtn');
  if (!grid) return;

  const searchInput = document.getElementById('searchInput');
  const searchVal = searchInput ? searchInput.value.toLowerCase() : '';

  let filtered = products.filter(p => {
    const matchCat = currentFilter === 'all' || p.category === currentFilter;
    const matchSearch = !searchVal || p.name.toLowerCase().includes(searchVal) || p.category.includes(searchVal);
    const matchPrice = !priceFilter || (p.price >= priceFilter.min && p.price <= priceFilter.max);
    return matchCat && matchSearch && matchPrice;
  });

  if (currentSort === 'newest') {
    filtered = filtered.slice().sort((a, b) => b.isNew - a.isNew || b.id - a.id);
  } else if (currentSort === 'price-asc') {
    filtered = filtered.slice().sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    filtered = filtered.slice().sort((a, b) => b.price - a.price);
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    loadMore.style.display = 'none';
    return;
  }

  noResults.style.display = 'none';
  const visible = filtered.slice(0, visibleCount);
  grid.innerHTML = visible.map(p => createProductCard(p)).join('');

  loadMore.style.display = filtered.length > visibleCount ? 'inline-flex' : 'none';
}

function renderPromo() {
  const grid = document.getElementById('promoGrid');
  if (!grid) return;
  grid.innerHTML = promoProducts.map(p => createProductCard(p, true)).join('');
}

function renderProductDetail() {
  const detail = document.getElementById('productDetail');
  if (!detail) return;

  const id = parseInt(getQueryParam('id'), 10) || null;
  const product = products.find(p => p.id === id) || products[0];
  if (!product) {
    detail.innerHTML = `<div class="empty-state"><p>Pwodwi pa jwenn / Produit non trouvé.</p></div>`;
    return;
  }

  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : null;
  detail.innerHTML = `
    <div class="modal-product" style="padding: 24px;">
      <div class="modal-product-img">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="modal-product-info">
        <div class="product-category">${getCategoryLabel(product.category)}</div>
        <h2>${product.name}</h2>
        <div class="product-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
          ${discount ? `<span class="price-discount">-${discount}%</span>` : ''}
        </div>
        <p>${product.desc}</p>
        <div style="margin-bottom:12px; font-size:12px; color:var(--gray)">
          ${product.inStock ? '✅ En stock / Disponib' : '❌ Épuisé'}
        </div>
        <div class="modal-actions" style="flex-wrap:wrap; gap:12px;">
          <button class="btn btn-primary" onclick="addToCart(${product.id})">🛒 Ajoute nan panye</button>
          <a class="btn btn-outline" href="${WA_LINK}?text=${encodeURIComponent(`Bonjou GD Store! M vle kòmande: ${product.name} (${product.price} HTG)`) }" target="_blank">📲 Kòmande sou WhatsApp</a>
        </div>
        <div style="margin-top:16px; font-size:13px; color:var(--gray);">
          <p>Delmas 33, Port-au-Prince, Haïti</p>
        </div>
      </div>
    </div>
  `;
}

// ===========================
// PRODUCT MODAL
// ===========================
function openProductModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : null;
  const isWished = wishlist.some(i => i.id === id);

  // Déterminer les images à afficher
  const images = p.images || [p.image];
  const modalId = `modal-carousel-${id}`;

  const modalContent = document.getElementById('modalContent');
  if (!modalContent) return;

  modalContent.innerHTML = `
    <div class="modal-product">
      <div class="modal-product-img">
        ${images.length > 1 ? `
          <div class="modal-image-carousel" id="${modalId}">
            <div class="modal-carousel-images">
              ${images.map((img, index) => `<img src="${img}" alt="${p.name} - Vue ${index + 1}" class="${index === 0 ? 'active' : ''}"/>`).join('')}
            </div>
            <div class="modal-carousel-controls">
              <button class="modal-carousel-prev" data-modal-carousel="${modalId}" data-direction="-1">‹</button>
              <div class="modal-carousel-dots">
                ${images.map((_, index) => `<span class="modal-dot ${index === 0 ? 'active' : ''}" data-modal-carousel="${modalId}" data-slide="${index}"></span>`).join('')}
              </div>
              <button class="modal-carousel-next" data-modal-carousel="${modalId}" data-direction="1">›</button>
            </div>
          </div>
        ` : `
          <img src="${p.image}" alt="${p.name}"/>
        `}
      </div>
      <div class="modal-product-info">
        <div class="product-category">${getCategoryLabel(p.category)}</div>
        <h2>${p.name}</h2>
        <div class="product-price">
          <span class="price-current">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
          ${discount ? `<span class="price-discount">-${discount}%</span>` : ''}
        </div>
        <p>${p.desc}</p>
        <div style="margin-bottom:12px; font-size:12px; color:var(--gray)">
          ${p.inStock ? '✅ En stock / Disponib' : '❌ Épuisé'}
        </div>
        <div class="modal-actions">
          <button class="btn btn-primary" onclick="addToCart(${p.id}); closeModal();">
            🛒 Ajoute nan panye
          </button>
          <button class="btn btn-outline ${isWished ? 'wishlisted' : ''}" onclick="toggleWishlist(${p.id})">
            ${isWished ? '❤️' : '🤍'}
          </button>
        </div>
        <div style="margin-top:16px">
          <a href="${WA_LINK}?text=${encodeURIComponent(`Bonjou! M vle kòmande: ${p.name} (${p.price} HTG)`) }"
             target="_blank" class="btn btn-outline btn-full" style="margin-top:8px">
            📲 Kòmande dirèkteman sou WhatsApp
          </a>
        </div>
      </div>
    </div>
  `;

  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';

  // Démarrer l'autoplay si plusieurs images
  if (images.length > 1) {
    startModalCarouselAutoplay(modalId, images.length);
  }
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';

  // Arrêter l'autoplay du modal
  stopModalCarouselAutoplay();
}

// ===========================
// HERO SLIDER
// ===========================
function goToSlide(n) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slide-dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function startSlider() {
  slideInterval = setInterval(() => goToSlide(currentSlide + 1), 5500);
}

function resetSlider() {
  clearInterval(slideInterval);
  startSlider();
}

// ===========================
// COUNTDOWN TIMER
// ===========================
function startCountdown() {
  const endTime = Date.now() + (5 * 3600 + 30 * 60) * 1000;

  function tick() {
    const diff = Math.max(0, endTime - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('cdH').textContent = String(h).padStart(2, '0');
    document.getElementById('cdM').textContent = String(m).padStart(2, '0');
    document.getElementById('cdS').textContent = String(s).padStart(2, '0');
    if (diff > 0) requestAnimationFrame(tick);
  }

  tick();
}

// ===========================
// TESTIMONIALS SLIDER
// ===========================
function initTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const cards = track.querySelectorAll('.testimonial-card');
  let cardW = 0;

  function getCardWidth() {
    if (cards.length === 0) return 0;
    return cards[0].getBoundingClientRect().width + 24;
  }

  function slide(dir) {
    const maxOffset = Math.max(0, cards.length - getVisibleCount());
    testiOffset = Math.max(0, Math.min(testiOffset + dir, maxOffset));
    track.style.transform = `translateX(-${testiOffset * getCardWidth()}px)`;
  }

  function getVisibleCount() {
    const w = window.innerWidth;
    if (w < 600) return 1;
    if (w < 900) return 2;
    return 3;
  }

  document.getElementById('testiPrev').onclick = () => slide(-1);
  document.getElementById('testiNext').onclick = () => slide(1);
}

// ===========================
// WHATSAPP ORDER
// ===========================
function checkoutWhatsApp() {
  if (cart.length === 0) return;
  const lines = cart.map(i => `- ${i.name} x${i.qty} (${formatPrice(i.price * i.qty)})`).join('\n');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const msg = `Bonjou GD Store! 👋\n\nM vle kòmande:\n${lines}\n\nTotal: ${formatPrice(total)}\n\nMèsi!`;
  window.open(`${WA_LINK}?text=${encodeURIComponent(msg)}`, '_blank');
}

function sendWhatsAppOrder() {
  const name = document.getElementById('orderName')?.value || '';
  const phone = document.getElementById('orderPhone')?.value || '';
  const address = document.getElementById('orderAddress')?.value || '';
  const product = document.getElementById('orderProduct')?.value || '';

  if (!name || !product) {
    showToast('⚠️ Tanpri ranpli non ou ak pwodwi ou vle a.');
    return;
  }

  const msg = `Bonjou GD Store! 👋\n\nNon: ${name}\nTel: ${phone || 'N/A'}\nAdres: ${address || 'N/A'}\n\nPwodwi: ${product}\n\nMèsi!`;
  window.open(`${WA_LINK}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ===========================
// HEADER SCROLL
// ===========================
function initHeaderScroll() {
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
      backToTop.classList.add('show');
    } else {
      header.classList.remove('scrolled');
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===========================
// INIT
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  const initialFilter = getQueryParam('filter');
  if (initialFilter) {
    currentFilter = initialFilter;
    document.querySelectorAll('.filter-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.filter === initialFilter);
    });
    document.querySelectorAll('.sidebar-category').forEach(i => {
      i.classList.toggle('active', i.dataset.filter === initialFilter);
    });
  }

  // Render
  renderCart();
  renderWishlist();
  renderProducts();
  renderPromo();
  renderProductDetail();

  // Slider
  if (document.querySelectorAll('.hero-slide').length) {
    startSlider();
    const prev = document.getElementById('slidePrev');
    const next = document.getElementById('slideNext');
    if (prev) prev.addEventListener('click', () => { goToSlide(currentSlide - 1); resetSlider(); });
    if (next) next.addEventListener('click', () => { goToSlide(currentSlide + 1); resetSlider(); });
    document.querySelectorAll('.slide-dot').forEach(dot => {
      dot.addEventListener('click', () => { goToSlide(+dot.dataset.slide); resetSlider(); });
    });
  }

  // Countdown
  if (document.getElementById('countdown')) startCountdown();

  // Testimonials
  if (document.getElementById('testimonialsTrack')) initTestimonials();

  // Image Carousels
  initImageCarousels();

  // Header scroll
  initHeaderScroll();

  // Filter tabs
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      visibleCount = 8;
      renderProducts();
    });
  });

  // Load more
  const loadMore = document.getElementById('loadMoreBtn');
  if (loadMore) {
    loadMore.addEventListener('click', () => {
      visibleCount += 4;
      renderProducts();
    });
  }

  // Search
  const searchInput = document.getElementById('pageSearchInput') || document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      visibleCount = 8;
      renderProducts();
      if (searchInput.value) {
        const produitsSection = document.querySelector('#produits');
        if (produitsSection) produitsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      currentSort = sortSelect.value;
      renderProducts();
    });
  }

  // Search toggle
  const searchToggle = document.getElementById('searchToggle');
  if (searchToggle) {
    searchToggle.addEventListener('click', () => {
      const bar = document.getElementById('searchBar');
      if (!bar) return;
      bar.classList.toggle('open');
      if (bar.classList.contains('open')) {
        const headerSearch = document.getElementById('searchInput');
        if (headerSearch) headerSearch.focus();
      }
    });
  }

  const searchClose = document.getElementById('searchClose');
  if (searchClose) {
    searchClose.addEventListener('click', () => {
      const headerSearch = document.getElementById('searchBar');
      if (headerSearch) headerSearch.classList.remove('open');
      const headerInput = document.getElementById('searchInput');
      if (headerInput) headerInput.value = '';
      renderProducts();
    });
  }

  // Cart panel
  document.getElementById('cartToggle')?.addEventListener('click', () => openPanel('cartPanel'));
  document.getElementById('cartClose')?.addEventListener('click', closeAllPanels);

  // Wishlist panel
  document.getElementById('wishlistToggle')?.addEventListener('click', () => openPanel('wishlistPanel'));
  document.getElementById('wishlistClose')?.addEventListener('click', closeAllPanels);

  // Overlay
  document.getElementById('panelOverlay')?.addEventListener('click', closeAllPanels);

  // Product modal
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  document.getElementById('productModal')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('productModal')) closeModal();
  });

  // Mobile nav
  const hamburger = document.getElementById('hamburgerBtn');
  const nav = document.getElementById('mainNav');
  const navOverlay = document.getElementById('navOverlay');

  if (hamburger && nav && navOverlay) {
    hamburger.addEventListener('click', () => {
      nav.classList.toggle('open');
      navOverlay.classList.toggle('open');
    });

    navOverlay.addEventListener('click', () => {
      nav.classList.remove('open');
      navOverlay.classList.remove('open');
    });

    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        navOverlay.classList.remove('open');
      });
    });
  }

  // Sidebar category filter
  document.querySelectorAll('.sidebar-category').forEach(item => {
    item.addEventListener('click', () => {
      const filter = item.dataset.filter;
      currentFilter = filter;
      priceFilter = null;
      visibleCount = 8;
      document.querySelectorAll('.sidebar-category').forEach(i => i.classList.toggle('active', i === item));
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === filter));
      renderProducts();
      const produitsSection = document.querySelector('#produits');
      if (produitsSection) produitsSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.sidebar-price').forEach(item => {
    item.addEventListener('click', () => {
      const min = Number(item.dataset.min);
      const max = Number(item.dataset.max);
      priceFilter = { min, max };
      document.querySelectorAll('.sidebar-price').forEach(i => i.classList.toggle('active', i === item));
      visibleCount = 8;
      renderProducts();
    });
  });

  // Footer filter links
  document.querySelectorAll('[data-filter-click]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const filter = link.dataset.filterClick;
      const produitsSection = document.querySelector('#produits');
      const hasFilters = document.querySelectorAll('.filter-tab').length > 0;
      if (!hasFilters || !produitsSection) {
        window.location.href = `boutique.html?filter=${filter}`;
        return;
      }
      currentFilter = filter;
      visibleCount = 8;
      document.querySelectorAll('.filter-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.filter === filter);
      });
      renderProducts();
      produitsSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Keyboard ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllPanels();
      closeModal();
      document.getElementById('searchBar').classList.remove('open');
    }
  });

  // Scroll animation (intersection observer)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.feature-card, .cat-card, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

});
