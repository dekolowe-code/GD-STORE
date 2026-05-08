const SITE_PHONE = '+50946384315';
const WA_NUMBER = '50946384315';
const SITE_WHATSAPP_LINK = `https://wa.me/${WA_NUMBER}`;
const SITE_TIKTOK_LINK = 'https://www.tiktok.com/@gdstore03';
const SITE_ADDRESS = 'Delmas 33, Port-au-Prince, Haïti';

const headerMarkup = `
<div class="announcement-bar">
  <div class="marquee-track">
    <span>🚚 Livraison disponible Port-au-Prince & alentours •</span>
    <span>📍 Adresse: ${SITE_ADDRESS} •</span>
    <span>📲 WhatsApp: ${SITE_PHONE} •</span>
    <span>🔥 Nouvo koleksyon rive — Gade yo kounye a •</span>
  </div>
</div>
<header id="header">
  <div class="header-inner">
    <button class="hamburger" id="hamburgerBtn" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>

    <a href="index.html" class="logo">
      <img src="images/logo.jpg" alt="logo GD Store" class="logo-img" />
      <span class="logo-gd">GD</span>
      <span class="logo-store">STORE</span>
    </a>

    <nav class="main-nav" id="mainNav">
      <a href="index.html">Accueil</a>
      <a href="boutique.html">Boutique</a>
      <a href="promo.html">Promo</a>
      <a href="contact.html">Contact</a>
    </nav>

    <div class="header-actions">
      <button class="icon-btn search-toggle" id="searchToggle" aria-label="Rechercher">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      </button>
      <button class="icon-btn wishlist-btn" id="wishlistToggle" aria-label="Favoris">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        <span class="badge" id="wishlistBadge">0</span>
      </button>
      <button class="icon-btn cart-btn" id="cartToggle" aria-label="Panier">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <span class="badge" id="cartBadge">0</span>
      </button>
    </div>
  </div>

  <div class="search-bar" id="searchBar">
    <input type="text" id="searchInput" placeholder="Chèche yon pwodwi... / Rechercher un produit..." />
    <button id="searchClose">✕</button>
  </div>
</header>

<div class="nav-overlay" id="navOverlay"></div>
`;

const footerMarkup = `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="logo footer-logo">
          <span class="logo-gd">GD</span>
          <span class="logo-store">STORE</span>
        </a>
        <p>Boutik online ou an Ayiti. Mode, Tech, Bèlte — tout sa ou bezwen.</p>
        <div class="social-links">
          <a href="${SITE_TIKTOK_LINK}" target="_blank" aria-label="TikTok">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.19 8.19 0 004.79 1.52V6.76a4.85 4.85 0 01-1.02-.07z"/></svg>
          </a>
          <a href="${SITE_WHATSAPP_LINK}" target="_blank" aria-label="WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          </a>
        </div>
      </div>
      <div class="footer-links">
        <h4>Lyen Rapid</h4>
        <ul>
          <li><a href="index.html">Accueil</a></li>
          <li><a href="boutique.html">Boutique</a></li>
          <li><a href="promo.html">Promo</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-links">
        <h4>Kategorí</h4>
        <ul>
          <li><a href="boutique.html?filter=mode">Mode & Vêtements</a></li>
          <li><a href="boutique.html?filter=chaussures">Chaussures</a></li>
          <li><a href="boutique.html?filter=tech">Tech & Gadgets</a></li>
          <li><a href="boutique.html?filter=beaute">Beauté & Soin</a></li>
        </ul>
      </div>
      <div class="footer-contact">
        <h4>Kontakte Nou</h4>
        <p>📲 WhatsApp: ${SITE_PHONE}</p>
        <p>📍 Adrès: ${SITE_ADDRESS}</p>
        <p>🎵 TikTok: @gdstore03</p>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 GD Store. Tout dwa rezève.</p>
    </div>
  </div>
</footer>
`;

const panelsMarkup = `
<div class="cart-panel" id="cartPanel">
  <div class="panel-header">
    <h3>Panye / Panier 🛒</h3>
    <button class="panel-close" id="cartClose">✕</button>
  </div>
  <div class="cart-items" id="cartItems">
    <div class="empty-state">
      <p>Panye ou vid. / Votre panier est vide.</p>
      <a href="boutique.html" class="btn btn-primary btn-sm" id="cartShopLink">Achte kounye a</a>
    </div>
  </div>
  <div class="cart-footer" id="cartFooter" style="display:none">
    <div class="cart-total">
      <span>Total:</span>
      <strong id="cartTotal">0 HTG</strong>
    </div>
    <button class="btn btn-primary btn-full" onclick="checkoutWhatsApp()">Kòmande sou WhatsApp 📲</button>
  </div>
</div>

<div class="cart-panel" id="wishlistPanel">
  <div class="panel-header">
    <h3>Faworit / Favoris ❤️</h3>
    <button class="panel-close" id="wishlistClose">✕</button>
  </div>
  <div class="cart-items" id="wishlistItems">
    <div class="empty-state">
      <p>Pa gen faworit ankò. / Aucun favori pour l'instant.</p>
    </div>
  </div>
</div>

<div class="panel-overlay" id="panelOverlay"></div>

<div class="product-modal" id="productModal">
  <div class="modal-inner">
    <button class="modal-close" id="modalClose">✕</button>
    <div class="modal-content" id="modalContent"></div>
  </div>
</div>

<a href="${SITE_WHATSAPP_LINK}" target="_blank" class="whatsapp-float" aria-label="WhatsApp">
  <svg viewBox="0 0 24 24" fill="white" width="28" height="28"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
  <span class="wa-tooltip">Kòmande sou WhatsApp</span>
</a>

<button class="back-to-top" id="backToTop">↑</button>
<div class="toast" id="toast"></div>
`;

function injectCommonComponents() {
  const headerTarget = document.getElementById('siteHeader');
  const footerTarget = document.getElementById('siteFooter');
  const panelTarget = document.getElementById('sitePanels');

  if (headerTarget) headerTarget.innerHTML = headerMarkup;
  if (footerTarget) footerTarget.innerHTML = footerMarkup;
  if (panelTarget) panelTarget.innerHTML = panelsMarkup;
}

document.addEventListener('DOMContentLoaded', injectCommonComponents);
