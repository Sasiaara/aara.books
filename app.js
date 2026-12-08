'use strict';

const CART_KEY = 'aara_books_cart_v1';
const LANG_KEY = 'aara_books_lang_v1';

const STR = {
  ta: {
    brandName: 'ஆரா புத்தகங்கள்',
    brandTag: 'பழைய & புதிய புத்தகங்கள்',
    cartBtnLabel: 'கூடை',
    heroTitle: 'அறிவின் வாசல் — புதிய மற்றும் பழைய புத்தகங்கள்',
    heroSub: 'அரிய பழைய நூல்கள் முதல் புதிய பதிப்புகள் வரை மிகக் குறைந்த விலையில்!',
    sellOldBtn: '📦 பழைய புத்தகங்கள் விற்க',
    searchPh: '🔍 புத்தகம் அல்லது ஆசிரியர் பெயரைத் தேடுங்கள்...',
    condAll: 'அனைத்தும்',
    condNew: '✨ புதியது (New)',
    condOld: '📜 பழையது (Old)',
    condVintage: '🏛️ விண்டேஜ் (Vintage)',
    cats: {
      all: 'அனைத்துப் பிரிவுகள்',
      novel: 'நாவல் & இலக்கியம்',
      shortstories: 'சிறுகதைகள்',
      essays: 'கட்டுரைகள்',
      selfhelp: 'சுயமுன்னேற்றம்',
      education: 'கல்வி & தேர்வு',
      history: 'வரலாறு & மரபு',
      kids: 'சிறுவர் நூல்கள்'
    },
    results: 'புத்தகங்கள் உள்ளன',
    newTag: 'புதியது',
    oldTag: 'பழையது',
    vintageTag: 'விண்டேஜ்',
    offTag: '% தள்ளுபடி',
    outOfStockTag: 'கையிருப்பு இல்லை',
    outOfStockBtn: '❌ Out of Stock',
    lowStock: '⚡ {n} பிரதி மட்டுமே உள்ளது!',
    inStock: '✅ கையிருப்பில் உள்ளது ({n})',
    stockLimitToast: 'கையிருப்பில் {n} பிரதி மட்டுமே உள்ளது!',
    addToCart: '🛒 கூடையில் சேர்',
    addedToast: 'கூடையில் சேர்க்கப்பட்டது!',
    noBooks: 'பொருத்தமான புத்தகங்கள் எதுவும் இல்லை.',
    cartTitle: '🛒 உங்கள் கூடை',
    cartEmpty: 'உங்கள் கூடை காலியாக உள்ளது. புத்தகங்களைச் சேர்க்கவும்!',
    subtotal: 'புத்தகங்கள் மொத்தம்',
    savings: 'உங்கள் சேமிப்பு',
    delivery: 'டெலிவரி கட்டணம்',
    free: 'இலவசம்',
    total: 'மொத்தத் தொகை',
    checkoutTitle: 'டெலிவரி விவரங்கள்',
    namePh: 'உங்கள் பெயர் *',
    phonePh: 'தொலைபேசி / WhatsApp எண் *',
    addrPh: 'முழு முகவரி & பின்கோடு *',
    utrPh: 'UPI பரிவர்த்தனை எண் / UTR (பணம் செலுத்திய பின்)',
    upiScan: 'QR கோடை Scan செய்யவும் அல்லது கீழே அழுத்திப் பணம் செலுத்தவும்:',
    upiPayBtn: '📱 ₹{amt} UPI ஆப்பில் செலுத்த',
    upiCopy: '📋 காப்பி',
    upiCopied: 'UPI ID காப்பி செய்யப்பட்டது!',
    waBtn: '💬 WhatsApp-ல் ஆர்டர் செய்யவும்',
    footerText: '© ஆரா புத்தகங்கள் — பழைய & புதிய புத்தக விற்பனையகம்',
    footerWa: '💬 WhatsApp தொடர்பு',
    sellMsg: 'வணக்கம் ஆரா புத்தகங்கள்! என்னிடம் உள்ள பழைய புத்தகங்களை விற்க விரும்புகிறேன்.',
    contactMsg: 'வணக்கம் ஆரா புத்தகங்கள்! புத்தகம் குறித்து விவரம் தேவை.'
  },
  en: {
    brandName: 'Aara Books',
    brandTag: 'Old & New Books Store',
    cartBtnLabel: 'Cart',
    heroTitle: 'Gateway to Knowledge — New & Pre-loved Books',
    heroSub: 'From rare used editions to fresh arrivals at affordable prices!',
    sellOldBtn: '📦 Sell Old Books',
    searchPh: '🔍 Search by book title or author...',
    condAll: 'All Books',
    condNew: '✨ Brand New',
    condOld: '📜 Old / Used',
    condVintage: '🏛️ Vintage',
    cats: {
      all: 'All Categories',
      novel: 'Novels & Literature',
      shortstories: 'Short Stories',
      essays: 'Essays',
      selfhelp: 'Self-Help',
      education: 'Education & Exams',
      history: 'History & Heritage',
      kids: 'Kids Books'
    },
    results: 'books found',
    newTag: 'NEW',
    oldTag: 'OLD / USED',
    vintageTag: 'VINTAGE',
    offTag: '% OFF',
    outOfStockTag: 'OUT OF STOCK',
    outOfStockBtn: '❌ Out of Stock',
    lowStock: '⚡ Only {n} left in stock!',
    inStock: '✅ In Stock ({n})',
    stockLimitToast: 'Only {n} available in stock!',
    addToCart: '🛒 Add to Cart',
    addedToast: 'Added to cart!',
    noBooks: 'No matching books found.',
    cartTitle: '🛒 Your Cart',
    cartEmpty: 'Your cart is empty. Add some books!',
    subtotal: 'Books Subtotal',
    savings: 'Total Savings',
    delivery: 'Delivery Fee',
    free: 'FREE',
    total: 'Grand Total',
    checkoutTitle: 'Delivery Details',
    namePh: 'Your Name *',
    phonePh: 'Phone / WhatsApp Number *',
    addrPh: 'Full Address & Pincode *',
    utrPh: 'UPI Ref / UTR Number (after payment)',
    upiScan: 'Scan QR Code or tap Pay Now using GPay / PhonePe:',
    upiPayBtn: '📱 Pay ₹{amt} via UPI App',
    upiCopy: '📋 Copy',
    upiCopied: 'UPI ID copied!',
    waBtn: '💬 Order on WhatsApp',
    footerText: '© Aara Books — Old & New Bookshop',
    footerWa: '💬 Chat on WhatsApp',
    sellMsg: 'Hello Aara Books! I would like to sell some of my old books.',
    contactMsg: 'Hello Aara Books! I have a question about a book.'
  }
};

let lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ta';
let activeCond = 'all';
let activeCat = 'all';
let cart = loadCart();

function getStock(b) {
  return (typeof b.stock === 'number' && b.stock >= 0) ? b.stock : 1;
}

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
    return (raw && typeof raw === 'object') ? raw : {};
  } catch (e) { return {}; }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function esc(s) {
  const d = document.createElement('div');
  d.textContent = s || '';
  return d.innerHTML;
}

function t(k) { return STR[lang][k]; }
function bookTitle(b) { return lang === 'ta' ? b.titleTa : b.titleEn; }
function bookAuthor(b) { return lang === 'ta' ? b.authorTa : b.authorEn; }
function bookCondNote(b) { return lang === 'ta' ? b.condNoteTa : b.condNoteEn; }
function bookDesc(b) { return lang === 'ta' ? b.descTa : b.descEn; }

function condLabel(cond) {
  if (cond === 'new') return t('newTag');
  if (cond === 'vintage') return t('vintageTag');
  return t('oldTag');
}

function condBadgeClass(cond) {
  if (cond === 'new') return 'badge-new';
  if (cond === 'vintage') return 'badge-vintage';
  return 'badge-old';
}

function toggleLang() {
  lang = lang === 'ta' ? 'en' : 'ta';
  localStorage.setItem(LANG_KEY, lang);
  applyLang();
  renderFilters();
  renderBooks();
  renderCart();
}

function applyLang() {
  document.documentElement.lang = lang;
  document.getElementById('langBtn').textContent = lang === 'ta' ? 'EN' : 'தமிழ்';
  document.getElementById('brandName').textContent = t('brandName');
  document.getElementById('brandTag').textContent = t('brandTag');
  document.getElementById('cartBtnLabel').textContent = t('cartBtnLabel');
  document.getElementById('heroTitle').textContent = t('heroTitle');
  document.getElementById('heroSub').textContent = t('heroSub');
  document.getElementById('sellOldBtn').textContent = t('sellOldBtn');
  document.getElementById('searchInput').placeholder = t('searchPh');
  document.getElementById('cartTitle').textContent = t('cartTitle');
  document.getElementById('checkoutTitle').textContent = t('checkoutTitle');
  document.getElementById('custName').placeholder = t('namePh');
  document.getElementById('custPhone').placeholder = t('phonePh');
  document.getElementById('custAddress').placeholder = t('addrPh');
  document.getElementById('custUtr').placeholder = t('utrPh');
  document.getElementById('whatsappOrderBtn').textContent = t('waBtn');
  document.getElementById('footerText').textContent = t('footerText');
  const waLink = document.getElementById('footerWhatsApp');
  waLink.textContent = t('footerWa');
  waLink.href = 'https://wa.me/' + STORE_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(t('contactMsg'));
}

function renderFilters() {
  const condBox = document.getElementById('condTabs');
  const conds = [
    ['all', t('condAll')],
    ['new', t('condNew')],
    ['old', t('condOld')],
    ['vintage', t('condVintage')]
  ];
  condBox.innerHTML = conds.map(function (c) {
    return '<button type="button" class="tab-btn ' + (activeCond === c[0] ? 'active' : '') + '" onclick="setCond(\'' + c[0] + '\')">' + c[1] + '</button>';
  }).join('');

  const catBox = document.getElementById('catPills');
  const cats = Object.entries(t('cats'));
  catBox.innerHTML = cats.map(function (c) {
    return '<button type="button" class="pill-btn ' + (activeCat === c[0] ? 'active' : '') + '" onclick="setCat(\'' + c[0] + '\')">' + c[1] + '</button>';
  }).join('');
}

function setCond(c) { activeCond = c; renderFilters(); renderBooks(); }
function setCat(c) { activeCat = c; renderFilters(); renderBooks(); }

function renderCoverHtml(b) {
  if (b.image) {
    return '<img class="book-cover-img" src="' + esc(b.image) + '" alt="' + esc(bookTitle(b)) + '" loading="lazy" />';
  }
  return '<div class="book-cover-art" style="background:linear-gradient(145deg,' + (b.color || '#8c2d19') + ',#0f172a);">' +
    '<div style="font-size:1.5rem;opacity:0.65;">📖</div>' +
    '<div class="cover-art-title">' + esc(bookTitle(b)) + '</div>' +
    '<div class="cover-art-author">' + esc(bookAuthor(b)) + '</div>' +
  '</div>';
}

function renderBooks() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const list = BOOKS.filter(function (b) {
    const mc = activeCond === 'all' || b.condition === activeCond;
    const mcat = activeCat === 'all' || b.category === activeCat;
    const mq = !q ||
      b.titleTa.toLowerCase().includes(q) || b.titleEn.toLowerCase().includes(q) ||
      b.authorTa.toLowerCase().includes(q) || b.authorEn.toLowerCase().includes(q);
    return mc && mcat && mq;
  });

  document.getElementById('resultsCount').textContent = list.length + ' ' + t('results');
  const grid = document.getElementById('bookGrid');

  if (list.length === 0) {
    grid.innerHTML = '<div class="empty-box">' + t('noBooks') + '</div>';
    return;
  }

  grid.innerHTML = list.map(function (b) {
    const st = getStock(b);
    const isOut = st <= 0;
    const off = b.mrp > b.price ? Math.round(((b.mrp - b.price) / b.mrp) * 100) : 0;
    const condBadge = '<span class="cond-badge ' + condBadgeClass(b.condition) + '">' + condLabel(b.condition) + '</span>';

    const stockLine = isOut
      ? '<div class="stock-note-out">' + t('outOfStockTag') + '</div>'
      : (st <= 3 ? '<div class="stock-note-low">' + t('lowStock').replace('{n}', st) + '</div>' : '');

    return '<div class="book-card ' + (isOut ? 'out-of-stock' : '') + '">' +
      '<div class="book-cover-wrap" onclick="openBookModal(\'' + b.id + '\')">' +
        renderCoverHtml(b) + condBadge +
        (isOut
          ? '<div class="stock-overlay">' + t('outOfStockTag') + '</div>'
          : (off > 0 ? '<span class="off-badge">' + off + t('offTag') + '</span>' : '')) +
      '</div>' +
      '<div class="book-info">' +
        '<span class="book-cat">' + esc(t('cats')[b.category] || b.category) + '</span>' +
        '<div class="book-title" onclick="openBookModal(\'' + b.id + '\')">' + esc(bookTitle(b)) + '</div>' +
        '<div class="book-author">' + esc(bookAuthor(b)) + '</div>' +
        '<div class="book-cond-note">' + esc(bookCondNote(b)) + '</div>' +
        stockLine +
        '<div class="price-row">' +
          '<span class="price-now">₹' + b.price + '</span>' +
          (b.mrp > b.price ? '<span class="price-mrp">₹' + b.mrp + '</span>' : '') +
        '</div>' +
        (isOut
          ? '<button type="button" class="add-btn" disabled>' + t('outOfStockBtn') + '</button>'
          : '<button type="button" class="add-btn" onclick="addToCart(\'' + b.id + '\')">' + t('addToCart') + '</button>') +
      '</div>' +
    '</div>';
  }).join('');
}

function openBookModal(id) {
  const b = BOOKS.find(function (x) { return x.id === id; });
  if (!b) return;
  const st = getStock(b);
  const isOut = st <= 0;
  const off = b.mrp > b.price ? Math.round(((b.mrp - b.price) / b.mrp) * 100) : 0;
  const stockStatus = isOut
    ? '<div class="stock-note-out">' + t('outOfStockBtn') + '</div>'
    : (st <= 3
      ? '<div class="stock-note-low">' + t('lowStock').replace('{n}', st) + '</div>'
      : '<div class="stock-note-ok">' + t('inStock').replace('{n}', st) + '</div>');

  document.getElementById('modalBody').innerHTML =
    '<div class="modal-grid">' +
      '<div class="modal-cover">' + renderCoverHtml(b) + '</div>' +
      '<div>' +
        '<span class="book-cat">' + esc(t('cats')[b.category] || b.category) + ' • ' + condLabel(b.condition) + '</span>' +
        '<h2 style="margin:4px 0;">' + esc(bookTitle(b)) + '</h2>' +
        '<p class="book-author">' + esc(bookAuthor(b)) + '</p>' +
      '</div>' +
      '<div class="book-cond-note">' + esc(bookCondNote(b)) + '</div>' +
      stockStatus +
      '<p style="font-size:0.94rem;">' + esc(bookDesc(b)) + '</p>' +
      '<div class="price-row">' +
        '<span class="price-now" style="font-size:1.4rem;">₹' + b.price + '</span>' +
        (b.mrp > b.price ? '<span class="price-mrp">₹' + b.mrp + '</span>' : '') +
        (off > 0 ? '<span style="color:#dc2626;font-weight:700;font-size:0.85rem;">(' + off + t('offTag') + ')</span>' : '') +
      '</div>' +
      (isOut
        ? '<button type="button" class="add-btn" disabled>' + t('outOfStockBtn') + '</button>'
        : '<button type="button" class="add-btn" onclick="addToCart(\'' + b.id + '\'); closeBookModal();">' + t('addToCart') + '</button>') +
    '</div>';
  document.getElementById('bookModal').classList.add('open');
}

function closeBookModal() { document.getElementById('bookModal').classList.remove('open'); }

function addToCart(id) {
  const b = BOOKS.find(function (x) { return x.id === id; });
  if (!b) return;
  const st = getStock(b);
  if (st <= 0) { showToast(t('outOfStockBtn')); return; }
  const cur = cart[id] || 0;
  if (cur >= st) {
    showToast(t('stockLimitToast').replace('{n}', st));
    return;
  }
  cart[id] = cur + 1;
  saveCart();
  showToast(t('addedToast'));
}

function changeQty(id, delta) {
  const b = BOOKS.find(function (x) { return x.id === id; });
  const st = b ? getStock(b) : 0;
  const next = (cart[id] || 0) + delta;
  if (next > st) {
    showToast(t('stockLimitToast').replace('{n}', st));
    return;
  }
  if (next <= 0) delete cart[id];
  else cart[id] = next;
  saveCart();
  renderCart();
}

function syncCartWithStock() {
  let changed = false;
  Object.keys(cart).forEach(function (id) {
    const b = BOOKS.find(function (x) { return x.id === id; });
    const st = b ? getStock(b) : 0;
    if (st <= 0) { delete cart[id]; changed = true; }
    else if (cart[id] > st) { cart[id] = st; changed = true; }
  });
  if (changed) saveCart();
}

function updateCartBadge() {
  const totalQty = Object.values(cart).reduce(function (s, q) { return s + q; }, 0);
  document.getElementById('cartCount').textContent = totalQty;
}

function openCart() {
  syncCartWithStock();
  renderCart();
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
}

function calcCartTotals() {
  let subtotal = 0, mrpTotal = 0;
  Object.entries(cart).forEach(function (e) {
    const b = BOOKS.find(function (x) { return x.id === e[0]; });
    if (!b || getStock(b) <= 0) return;
    const qty = Math.min(e[1], getStock(b));
    subtotal += b.price * qty;
    mrpTotal += (b.mrp || b.price) * qty;
  });
  const delivery = subtotal === 0 ? 0 : (subtotal >= STORE_CONFIG.freeShippingAbove ? 0 : STORE_CONFIG.shippingFee);
  return { subtotal: subtotal, mrpTotal: mrpTotal, savings: Math.max(0, mrpTotal - subtotal), delivery: delivery, total: subtotal + delivery };
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const summaryEl = document.getElementById('cartSummary');
  const entries = Object.entries(cart).filter(function (e) {
    const b = BOOKS.find(function (x) { return x.id === e[0]; });
    return b && getStock(b) > 0;
  });

  if (entries.length === 0) {
    itemsEl.innerHTML = '<div class="empty-box">' + t('cartEmpty') + '</div>';
    footerEl.style.display = 'none';
    return;
  }

  footerEl.style.display = 'block';
  itemsEl.innerHTML = entries.map(function (e) {
    const b = BOOKS.find(function (x) { return x.id === e[0]; });
    const qty = Math.min(e[1], getStock(b));
    return '<div class="cart-item">' +
      '<div>' +
        '<div style="font-weight:700;font-size:0.92rem;">' + esc(bookTitle(b)) + '</div>' +
        '<div style="font-size:0.8rem;color:#64748b;">' + condLabel(b.condition) + ' • ₹' + b.price + '</div>' +
      '</div>' +
      '<div class="qty-box">' +
        '<button type="button" class="qty-btn" onclick="changeQty(\'' + b.id + '\', -1)">-</button>' +
        '<strong>' + qty + '</strong>' +
        '<button type="button" class="qty-btn" onclick="changeQty(\'' + b.id + '\', 1)">+</button>' +
      '</div>' +
    '</div>';
  }).join('');

  const c = calcCartTotals();
  summaryEl.innerHTML =
    '<div class="summary-line"><span>' + t('subtotal') + '</span><span>₹' + c.subtotal + '</span></div>' +
    (c.savings > 0 ? '<div class="summary-line" style="color:#15803d;"><span>' + t('savings') + '</span><span>-₹' + c.savings + '</span></div>' : '') +
    '<div class="summary-line"><span>' + t('delivery') + '</span><span>' + (c.delivery === 0 ? t('free') : '₹' + c.delivery) + '</span></div>' +
    '<div class="summary-line summary-total"><span>' + t('total') + '</span><span>₹' + c.total + '</span></div>';

  togglePayUI();
}

function togglePayUI() {
  const pay = document.getElementById('custPay').value;
  const upiBox = document.getElementById('upiBox');
  const utrInput = document.getElementById('custUtr');
  const c = calcCartTotals();

  if (pay === 'GPay / UPI' && c.total > 0 && STORE_CONFIG.upiId) {
    const upiUri = 'upi://pay?pa=' + encodeURIComponent(STORE_CONFIG.upiId) +
      '&pn=' + encodeURIComponent(STORE_CONFIG.upiName || 'Aara Books') +
      '&am=' + c.total + '&cu=INR&tn=' + encodeURIComponent('Aara Books Order');
    const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent(upiUri);

    upiBox.style.display = 'grid';
    utrInput.style.display = 'block';
    upiBox.innerHTML =
      '<div style="font-size:0.82rem;font-weight:600;color:#0f766e;">' + t('upiScan') + '</div>' +
      '<img class="upi-qr" src="' + qrUrl + '" alt="UPI QR Code" onerror="this.style.display=\'none\'" />' +
      '<div class="upi-id-row">' +
        '<span>UPI ID: <strong>' + esc(STORE_CONFIG.upiId) + '</strong></span>' +
        '<button type="button" class="btn-copy-upi" onclick="copyUpiId()">' + t('upiCopy') + '</button>' +
      '</div>' +
      '<a class="btn-upi-pay" href="' + upiUri + '">' + t('upiPayBtn').replace('{amt}', c.total) + '</a>';
  } else {
    upiBox.style.display = 'none';
    utrInput.style.display = 'none';
  }
}

function copyUpiId() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(STORE_CONFIG.upiId).then(function () { showToast(t('upiCopied')); });
  }
}

function submitWhatsAppOrder(e) {
  e.preventDefault();
  syncCartWithStock();
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const addr = document.getElementById('custAddress').value.trim();
  const pay = document.getElementById('custPay').value;
  const utr = document.getElementById('custUtr').value.trim();

  const lines = [];
  Object.entries(cart).forEach(function (entry, idx) {
    const b = BOOKS.find(function (x) { return x.id === entry[0]; });
    if (!b || getStock(b) <= 0) return;
    const qty = Math.min(entry[1], getStock(b));
    const cond = condLabel(b.condition);
    lines.push((idx + 1) + '. ' + bookTitle(b) + ' [' + cond + '] x ' + qty + ' = ₹' + (b.price * qty));
  });

  if (lines.length === 0) return;
  const c = calcCartTotals();

  const msg =
    '📚 *' + t('brandName') + ' - New Order*\n\n' +
    lines.join('\n') + '\n\n' +
    '*' + t('delivery') + ':* ' + (c.delivery === 0 ? t('free') : '₹' + c.delivery) + '\n' +
    '*' + t('total') + ':* ₹' + c.total + '\n' +
    '*Payment:* ' + pay + (utr ? '\n*UPI Ref/UTR:* ' + utr : '') + '\n\n' +
    '👤 *Name:* ' + name + '\n' +
    '📞 *Phone:* ' + phone + '\n' +
    '📍 *Address:* ' + addr;

  window.open('https://wa.me/' + STORE_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
}

function openSellOldBooks() {
  window.open('https://wa.me/' + STORE_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(t('sellMsg')), '_blank', 'noopener');
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
}

syncCartWithStock();
applyLang();
renderFilters();
renderBooks();
updateCartBadge();