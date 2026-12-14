'use strict';

const CART_KEY = 'aara_books_cart_v1';
const DYN_COMBO_KEY = 'aara_books_dyn_combos_v1';
const LANG_KEY = 'aara_books_lang_v1';

const STR = {
  ta: {
    brandName: 'ஆரா புத்தகங்கள்',
    brandTag: 'பழைய & புதிய புத்தகங்கள்',
    cartBtnLabel: 'கூடை',
    announcement: '💬 WhatsApp: +{wa} | ✨ புதிய & பழைய புத்தகங்கள் மிகக் குறைந்த விலையில்!',
    heroTitle: 'அறிவின் வாசல் — புதிய மற்றும் பழைய புத்தகங்கள்',
    heroSub: 'அரிய பழைய நூல்கள் முதல் புதிய பதிப்புகள் & காம்போ தொகுப்புகள் வரை மிகக் குறைந்த விலையில்!',
    heroComboBtn: '📦 காம்போ சலுகைகள்',
    sellOldBtn: '📚 பழைய புத்தகங்கள் விற்க',
    searchPh: '🔍 புத்தகம் அல்லது ஆசிரியர் பெயரைத் தேடுங்கள்...',
    homeNav: 'முகப்பு',
    allProductsNav: 'அனைத்தும்',
    condAll: 'அனைத்துப் புத்தகங்கள்',
    condNew: '✨ புதியது (New)',
    condOld: '📜 பழையது (Old)',
    condVintage: '🏛️ விண்டேஜ் (Vintage)',
    condCombo: '📦 காம்போ (Combos)',
    cats: {
      all: 'அனைத்துப் பிரிவுகள்',
      novel: 'நாவல் & இலக்கியம்',
      shortstories: 'சிறுகதைகள்',
      essays: 'கட்டுரைகள்',
      selfhelp: 'சுயமுன்னேற்றம்',
      education: 'கல்வி & தேர்வு',
      history: 'வரலாறு & மரபு',
      kids: 'சிறுவர் நூல்கள்',
      combo: 'காம்போ தொகுப்புகள்'
    },
    sortLabel: 'வரிசை:',
    sorts: {
      featured: 'சிறப்பு வரிசை',
      'price-asc': 'விலை: குறைவு → அதிகம்',
      'price-desc': 'விலை: அதிகம் → குறைவு',
      'discount-desc': 'அதிக தள்ளுபடி',
      'title-asc': 'பெயர் (A - Z)'
    },
    results: 'புத்தகங்கள் உள்ளன',
    newTag: 'புதியது',
    oldTag: 'பழையது',
    vintageTag: 'விண்டேஜ்',
    comboTag: 'காம்போ',
    offTag: '% தள்ளுபடி',
    saveRs: 'சேமிப்பு ₹',
    outOfStockTag: 'கையிருப்பு இல்லை',
    outOfStockBtn: '❌ Out of Stock',
    lowStock: '⚡ {n} பிரதி மட்டுமே உள்ளது!',
    inStock: '✅ கையிருப்பில் உள்ளது ({n})',
    stockLimitToast: 'கையிருப்பில் {n} பிரதி மட்டுமே உள்ளது!',
    addToCart: '🛒 கூடையில் சேர்',
    buyNow: '⚡ இப்போதே வாங்க',
    viewBtn: 'விவரம்',
    backToShop: '← கடைக்குத் திரும்பு',
    qtyLabel: 'எண்ணிக்கை:',
    comboIncludes: '📚 இந்தக் காம்போவில் உள்ள புத்தகங்கள்:',
    shippingNote: 'டெலிவரி கட்டணம்: ₹{fee}',
    shippingFreeAbove: '₹{amt}-க்கு மேல் இலவச டெலிவரி (கீழ் ₹{fee})',
    shippingFreeAll: 'இலவச டெலிவரி!',
    copyLinkBtn: '🔗 லிங்க் காப்பி (FB Ad)',
    linkCopied: 'புத்தக லிங்க் காப்பி செய்யப்பட்டது!',
    shareFb: 'Facebook-ல் பகிர்',
    shareWa: 'WhatsApp-ல் பகிர்',
    recommendTitle: 'மேலும் பரிந்துரைகள் (We Also Recommend)',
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
    footerDisclaimer: 'பழைய புத்தகங்களின் நிலை மற்றும் பதிப்பு குறித்து வாங்குவதற்கு முன் WhatsApp-ல் உறுதி செய்து கொள்ளலாம்.',
    footerLinksTitle: 'பிரிவுகள்',
    footerContactTitle: 'தொடர்புக்கு',
    footerWa: '💬 WhatsApp தொடர்பு',
    sellMsg: 'வணக்கம் ஆரா புத்தகங்கள்! என்னிடம் உள்ள பழைய புத்தகங்களை விற்க விரும்புகிறேன்.',
    contactMsg: 'வணக்கம் ஆரா புத்தகங்கள்! புத்தகம் குறித்து விவரம் தேவை.',
    notFoundTitle: 'புத்தகம் கிடைக்கவில்லை',
    notFoundSub: 'நீங்கள் தேடிய புத்தகம் நீக்கப்பட்டிருக்கலாம் அல்லது தவறான லிங்க் ஆக இருக்கலாம்.'
  },
  en: {
    brandName: 'Aara Books',
    brandTag: 'Old & New Books Store',
    cartBtnLabel: 'Cart',
    announcement: '💬 WhatsApp: +{wa} | ✨ Pre-loved, New Books & Combo Sets!',
    heroTitle: 'Gateway to Knowledge — New & Pre-loved Books',
    heroSub: 'From rare used editions to fresh arrivals & combo packs at affordable prices!',
    heroComboBtn: '📦 Combo Offers',
    sellOldBtn: '📚 Sell Old Books',
    searchPh: '🔍 Search by book title or author...',
    homeNav: 'Home',
    allProductsNav: 'All Books',
    condAll: 'All Books',
    condNew: '✨ Brand New',
    condOld: '📜 Old / Used',
    condVintage: '🏛️ Vintage',
    condCombo: '📦 Combo Sets',
    cats: {
      all: 'All Categories',
      novel: 'Novels & Literature',
      shortstories: 'Short Stories',
      essays: 'Essays',
      selfhelp: 'Self-Help',
      education: 'Education & Exams',
      history: 'History & Heritage',
      kids: 'Kids Books',
      combo: 'Combo Packs'
    },
    sortLabel: 'Sort by:',
    sorts: {
      featured: 'Featured',
      'price-asc': 'Price: Low to High',
      'price-desc': 'Price: High to Low',
      'discount-desc': 'Biggest Discount',
      'title-asc': 'Alphabetical (A-Z)'
    },
    results: 'books found',
    newTag: 'NEW',
    oldTag: 'OLD / USED',
    vintageTag: 'VINTAGE',
    comboTag: 'COMBO',
    offTag: '% OFF',
    saveRs: 'Save ₹',
    outOfStockTag: 'OUT OF STOCK',
    outOfStockBtn: '❌ Out of Stock',
    lowStock: '⚡ Only {n} left in stock!',
    inStock: '✅ In Stock ({n})',
    stockLimitToast: 'Only {n} available in stock!',
    addToCart: '🛒 Add to Cart',
    buyNow: '⚡ Buy it now',
    viewBtn: 'View',
    backToShop: '← Back to Store',
    qtyLabel: 'Quantity:',
    comboIncludes: '📚 Books included in this combo:',
    shippingNote: 'Delivery fee: ₹{fee}',
    shippingFreeAbove: 'Free delivery above ₹{amt} (below: ₹{fee})',
    shippingFreeAll: 'Free delivery!',
    copyLinkBtn: '🔗 Copy Link (FB Ad)',
    linkCopied: 'Product link copied!',
    shareFb: 'Share on Facebook',
    shareWa: 'Share on WhatsApp',
    recommendTitle: 'We Also Recommend',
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
    footerDisclaimer: 'Pre-owned book condition and edition details can be confirmed via WhatsApp before ordering.',
    footerLinksTitle: 'Collections',
    footerContactTitle: 'Contact',
    footerWa: '💬 Chat on WhatsApp',
    sellMsg: 'Hello Aara Books! I would like to sell some of my old books.',
    contactMsg: 'Hello Aara Books! I have a question about a book.',
    notFoundTitle: 'Book not found',
    notFoundSub: 'This book or combo link may have been removed or is invalid.'
  }
};

let lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ta';
let activeCond = 'all';
let activeCat = 'all';
let activeBookId = null;
let activeDynamicCombo = null;
let pdQty = 1;
let pdImages = [];
let pdPhotoIdx = 0;

let cart = loadJson(CART_KEY, {});
let dynCombos = loadJson(DYN_COMBO_KEY, {});

function loadJson(key, fallback) {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || 'null');
    return (raw && typeof raw === 'object') ? raw : fallback;
  } catch (e) { return fallback; }
}

function getWaNumber() {
  return String(STORE_CONFIG.whatsappNumber || '').replace(/[^0-9]/g, '');
}

function getStock(b) {
  if (!b) return 0;
  if (b.isDynamicCombo && Array.isArray(b.itemIds)) {
    return b.itemIds.reduce(function (min, id) {
      const sub = BOOKS.find(function (x) { return x.id === id; });
      return Math.min(min, sub ? getStock(sub) : 0);
    }, 999);
  }
  return (typeof b.stock === 'number' && b.stock >= 0) ? b.stock : 1;
}

function getBookImages(b) {
  if (!b) return [];
  if (Array.isArray(b.images) && b.images.length > 0) {
    return b.images.filter(Boolean);
  }
  return b.image ? [b.image] : [];
}

function findItemById(id) {
  return BOOKS.find(function (x) { return x.id === id; }) || dynCombos[id] || null;
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function saveDynCombos() {
  localStorage.setItem(DYN_COMBO_KEY, JSON.stringify(dynCombos));
}

function esc(s) {
  const d = document.createElement('div');
  d.textContent = s == null ? '' : String(s);
  return d.innerHTML;
}

function t(k) { return STR[lang][k]; }
function bookTitle(b) { return lang === 'ta' ? (b.titleTa || b.titleEn) : (b.titleEn || b.titleTa); }
function bookAuthor(b) { return lang === 'ta' ? (b.authorTa || b.authorEn) : (b.authorEn || b.authorTa); }
function bookCondNote(b) { return lang === 'ta' ? (b.condNoteTa || b.condNoteEn || '') : (b.condNoteEn || b.condNoteTa || ''); }
function bookDesc(b) { return lang === 'ta' ? (b.descTa || b.descEn || '') : (b.descEn || b.descTa || ''); }

function condLabel(cond) {
  if (cond === 'new') return t('newTag');
  if (cond === 'vintage') return t('vintageTag');
  if (cond === 'combo') return t('comboTag');
  return t('oldTag');
}

function condBadgeClass(cond) {
  if (cond === 'new') return 'badge-new';
  if (cond === 'vintage') return 'badge-vintage';
  if (cond === 'combo') return 'badge-combo';
  return 'badge-old';
}

function getBaseSiteUrl() {
  if (STORE_CONFIG.websiteUrl) {
    return STORE_CONFIG.websiteUrl.replace(/\/+$/, '') + '/';
  }
  return window.location.origin + window.location.pathname;
}

function getShareUrlForItem(id) {
  if (activeDynamicCombo && activeDynamicCombo.id === id) {
    return window.location.href;
  }
  return getBaseSiteUrl() + '?book=' + encodeURIComponent(id);
}

/* ---------------- Language & Static UI ---------------- */

function toggleLang() {
  lang = lang === 'ta' ? 'en' : 'ta';
  localStorage.setItem(LANG_KEY, lang);
  applyLang();
  renderNav();
  renderSortSelect();
  renderFilters();
  if (activeBookId || activeDynamicCombo) {
    renderProductPage(activeDynamicCombo || findItemById(activeBookId));
  } else {
    renderBooks();
  }
  renderCart();
}

function applyLang() {
  document.documentElement.lang = lang;
  document.getElementById('langBtn').textContent = lang === 'ta' ? 'EN' : 'தமிழ்';
  document.getElementById('announcementBar').textContent = t('announcement').replace('{wa}', getWaNumber());
  document.getElementById('brandName').textContent = t('brandName');
  document.getElementById('brandTag').textContent = t('brandTag');
  document.getElementById('cartBtnLabel').textContent = t('cartBtnLabel');
  document.getElementById('heroTitle').textContent = t('heroTitle');
  document.getElementById('heroSub').textContent = t('heroSub');
  document.getElementById('heroComboBtn').textContent = t('heroComboBtn');
  document.getElementById('sellOldBtn').textContent = t('sellOldBtn');
  document.getElementById('searchInput').placeholder = t('searchPh');
  document.getElementById('sortLabel').textContent = t('sortLabel');
  document.getElementById('cartTitle').textContent = t('cartTitle');
  document.getElementById('checkoutTitle').textContent = t('checkoutTitle');
  document.getElementById('custName').placeholder = t('namePh');
  document.getElementById('custPhone').placeholder = t('phonePh');
  document.getElementById('custAddress').placeholder = t('addrPh');
  document.getElementById('custUtr').placeholder = t('utrPh');
  document.getElementById('whatsappOrderBtn').textContent = t('waBtn');
  document.getElementById('footerBrand').textContent = t('brandName');
  document.getElementById('footerText').textContent = t('footerText');
  document.getElementById('footerDisclaimer').textContent = t('footerDisclaimer');
  document.getElementById('footerLinksTitle').textContent = t('footerLinksTitle');
  document.getElementById('footerContactTitle').textContent = t('footerContactTitle');
  document.getElementById('flNew').textContent = t('condNew');
  document.getElementById('flOld').textContent = t('condOld');
  document.getElementById('flCombo').textContent = t('condCombo');
  const waLink = document.getElementById('footerWhatsApp');
  waLink.textContent = t('footerWa');
  waLink.href = 'https://wa.me/' + getWaNumber() + '?text=' + encodeURIComponent(t('contactMsg'));
}

function renderSortSelect() {
  const sel = document.getElementById('sortSelect');
  const prev = sel.value || 'featured';
  sel.innerHTML = Object.entries(t('sorts')).map(function (item) {
    return '<option value="' + item[0] + '">' + esc(item[1]) + '</option>';
  }).join('');
  sel.value = prev;
}

function renderNav() {
  const nav = document.getElementById('mainNav');
  const links = [
    { label: t('homeNav'), type: 'home', val: 'all' },
    { label: t('condNew'), type: 'cond', val: 'new' },
    { label: t('condOld'), type: 'cond', val: 'old' },
    { label: t('condCombo'), type: 'cond', val: 'combo' },
    { label: t('condVintage'), type: 'cond', val: 'vintage' },
    { label: t('cats').novel, type: 'cat', val: 'novel' },
    { label: t('cats').history, type: 'cat', val: 'history' },
    { label: t('cats').selfhelp, type: 'cat', val: 'selfhelp' }
  ];

  nav.innerHTML = links.map(function (l) {
    const isAct = !activeBookId && !activeDynamicCombo && (
      (l.type === 'home' && activeCond === 'all' && activeCat === 'all') ||
      (l.type === 'cond' && activeCond === l.val) ||
      (l.type === 'cat' && activeCat === l.val)
    );
    const fn = l.type === 'home'
      ? "setCollection('all')"
      : (l.type === 'cond' ? "setCollection('" + l.val + "')" : "setCategoryRoute('" + l.val + "')");
    return '<button type="button" class="nav-link ' + (isAct ? 'active' : '') + '" onclick="' + fn + '">' + esc(l.label) + '</button>';
  }).join('');
}

function renderFilters() {
  const condBox = document.getElementById('condTabs');
  const conds = [
    ['all', t('condAll')],
    ['new', t('condNew')],
    ['old', t('condOld')],
    ['combo', t('condCombo')],
    ['vintage', t('condVintage')]
  ];
  condBox.innerHTML = conds.map(function (c) {
    return '<button type="button" class="tab-btn ' + (activeCond === c[0] ? 'active' : '') + '" onclick="setCollection(\'' + c[0] + '\')">' + esc(c[1]) + '</button>';
  }).join('');

  const catBox = document.getElementById('catPills');
  const cats = Object.entries(t('cats'));
  catBox.innerHTML = cats.map(function (c) {
    return '<button type="button" class="pill-btn ' + (activeCat === c[0] ? 'active' : '') + '" onclick="setCategoryRoute(\'' + c[0] + '\')">' + esc(c[1]) + '</button>';
  }).join('');
}

/* ---------------- Routing (Individual Books, Combos, Collections) ---------------- */

function updateUrl(paramsObj) {
  try {
    const url = new URL(window.location.href);
    url.search = '';
    Object.entries(paramsObj).forEach(function (kv) {
      if (kv[1]) url.searchParams.set(kv[0], kv[1]);
    });
    window.history.pushState({}, '', url.toString());
  } catch (e) {}
}

function navigateToHome(e) {
  if (e) e.preventDefault();
  activeBookId = null;
  activeDynamicCombo = null;
  activeCond = 'all';
  activeCat = 'all';
  document.getElementById('searchInput').value = '';
  updateUrl({});
  showCatalogView();
}

function setCollection(cond) {
  activeBookId = null;
  activeDynamicCombo = null;
  activeCond = cond;
  activeCat = 'all';
  updateUrl(cond === 'all' ? {} : { collection: cond });
  showCatalogView();
}

function setCategoryRoute(cat) {
  activeBookId = null;
  activeDynamicCombo = null;
  activeCat = cat;
  if (cat !== 'all') activeCond = 'all';
  updateUrl(cat === 'all' ? {} : { category: cat });
  showCatalogView();
}

function navigateToBook(id) {
  const b = findItemById(id);
  if (!b) return;
  activeBookId = id;
  activeDynamicCombo = null;
  updateUrl({ book: id });
  showProductView(b);
}

function handleSearchInput() {
  if (activeBookId || activeDynamicCombo) {
    activeBookId = null;
    activeDynamicCombo = null;
    updateUrl({});
    showCatalogView();
  } else {
    renderBooks();
  }
}

function parseRoute() {
  const sp = new URLSearchParams(window.location.search);
  const bookParam = sp.get('book');
  const comboParam = sp.get('combo');
  const colParam = sp.get('collection');
  const catParam = sp.get('category');

  if (comboParam) {
    const ids = comboParam.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    const items = ids.map(function (id) {
      return BOOKS.find(function (b) { return b.id === id; });
    }).filter(Boolean);

    if (items.length > 0) {
      const sumPrice = items.reduce(function (s, x) { return s + x.price; }, 0);
      const sumMrp = items.reduce(function (s, x) { return s + (x.mrp || x.price); }, 0);
      const customPrice = Number(sp.get('cprice')) || sumPrice;
      const customTitle = sp.get('ctitle') || '';

      const allPhotos = [];
      items.forEach(function (it) {
        getBookImages(it).forEach(function (img) { allPhotos.push(img); });
      });

      const dynId = 'dyncombo_' + ids.join('_') + '_' + customPrice;
      const dynObj = {
        id: dynId,
        isDynamicCombo: true,
        itemIds: ids,
        condition: 'combo',
        category: 'combo',
        titleTa: customTitle || (items.length + ' புத்தகங்கள் சிறப்பு காம்போ'),
        titleEn: customTitle || (items.length + ' Books Special Combo'),
        authorTa: items.map(function (x) { return x.authorTa; }).filter(Boolean).join(', '),
        authorEn: items.map(function (x) { return x.authorEn; }).filter(Boolean).join(', '),
        price: customPrice,
        mrp: Math.max(sumMrp, sumPrice, customPrice),
        condNoteTa: items.length + ' புத்தகங்கள் இணைந்த சிறப்பு சலுகைத் தொகுப்பு',
        condNoteEn: 'Special ' + items.length + '-book combo bundle',
        comboItems: items.map(function (x) { return { id: x.id, titleTa: x.titleTa, titleEn: x.titleEn, price: x.price }; }),
        descTa: '',
        descEn: '',
        color: '#0f766e',
        images: allPhotos
      };

      dynCombos[dynId] = dynObj;
      saveDynCombos();
      activeBookId = null;
      activeDynamicCombo = dynObj;
      showProductView(dynObj);
      return;
    }
  }

  if (bookParam) {
    const b = findItemById(bookParam);
    activeDynamicCombo = null;
    activeBookId = bookParam;
    showProductView(b);
    return;
  }

  activeBookId = null;
  activeDynamicCombo = null;
  activeCond = colParam || 'all';
  activeCat = catParam || 'all';
  showCatalogView();
}

function showCatalogView() {
  document.getElementById('heroSection').style.display = 'block';
  document.getElementById('catalogView').style.display = 'block';
  document.getElementById('productView').style.display = 'none';
  document.title = t('brandName') + ' | Aara Books';
  renderNav();
  renderFilters();
  renderBooks();
}

function showProductView(b) {
  document.getElementById('heroSection').style.display = 'none';
  document.getElementById('catalogView').style.display = 'none';
  document.getElementById('productView').style.display = 'block';
  renderNav();
  renderProductPage(b);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------------- Catalog Rendering ---------------- */

function renderCoverHtml(b) {
  const imgs = getBookImages(b);
  if (imgs.length > 0) {
    return '<img class="book-cover-img" src="' + esc(imgs[0]) + '" alt="' + esc(bookTitle(b)) + '" loading="lazy" />';
  }
  return '<div class="book-cover-art" style="background:linear-gradient(145deg,' + (b.color || '#8c2d19') + ',#0f172a);">' +
    '<div style="font-size:1.6rem;opacity:0.65;">📖</div>' +
    '<div class="cover-art-title">' + esc(bookTitle(b)) + '</div>' +
    '<div class="cover-art-author">' + esc(bookAuthor(b)) + '</div>' +
  '</div>';
}

function renderBooks() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const sortMode = document.getElementById('sortSelect').value || 'featured';

  let list = BOOKS.filter(function (b) {
    const mc = activeCond === 'all' || b.condition === activeCond;
    const mcat = activeCat === 'all' || b.category === activeCat;
    const mq = !q ||
      (b.titleTa || '').toLowerCase().includes(q) || (b.titleEn || '').toLowerCase().includes(q) ||
      (b.authorTa || '').toLowerCase().includes(q) || (b.authorEn || '').toLowerCase().includes(q);
    return mc && mcat && mq;
  });

  if (sortMode === 'price-asc') {
    list.sort(function (a, b) { return a.price - b.price; });
  } else if (sortMode === 'price-desc') {
    list.sort(function (a, b) { return b.price - a.price; });
  } else if (sortMode === 'discount-desc') {
    list.sort(function (a, b) {
      const da = a.mrp > a.price ? (a.mrp - a.price) / a.mrp : 0;
      const db = b.mrp > b.price ? (b.mrp - b.price) / b.mrp : 0;
      return db - da;
    });
  } else if (sortMode === 'title-asc') {
    list.sort(function (a, b) { return bookTitle(a).localeCompare(bookTitle(b)); });
  }

  let colTitle = t('condAll');
  if (activeCond !== 'all') colTitle = condLabel(activeCond);
  else if (activeCat !== 'all') colTitle = t('cats')[activeCat] || activeCat;

  document.getElementById('collectionTitle').textContent = colTitle;
  document.getElementById('catalogBreadcrumb').innerHTML =
    '<a onclick="setCollection(\'all\')">' + esc(t('homeNav')) + '</a>' +
    (activeCond !== 'all' || activeCat !== 'all' ? ' <span>›</span> <span>' + esc(colTitle) + '</span>' : '');

  document.getElementById('resultsCount').textContent = list.length + ' ' + t('results');
  const grid = document.getElementById('bookGrid');

  if (list.length === 0) {
    grid.innerHTML = '<div class="empty-box">' + esc(t('noBooks')) + '</div>';
    return;
  }

  grid.innerHTML = list.map(function (b) {
    const st = getStock(b);
    const isOut = st <= 0;
    const off = b.mrp > b.price ? Math.round(((b.mrp - b.price) / b.mrp) * 100) : 0;
    const imgs = getBookImages(b);
    const condBadge = '<span class="cond-badge ' + condBadgeClass(b.condition) + '">' + esc(condLabel(b.condition)) + '</span>';

    const stockLine = isOut
      ? '<div class="stock-note-out">' + esc(t('outOfStockTag')) + '</div>'
      : (st <= 3 ? '<div class="stock-note-low">' + esc(t('lowStock').replace('{n}', st)) + '</div>' : '');

    return '<div class="book-card ' + (isOut ? 'out-of-stock' : '') + '">' +
      '<div class="book-cover-wrap" onclick="navigateToBook(\'' + esc(b.id) + '\')">' +
        renderCoverHtml(b) + condBadge +
        (imgs.length > 1 ? '<span class="photo-count-badge">📷 ' + imgs.length + '</span>' : '') +
        (isOut
          ? '<div class="stock-overlay">' + esc(t('outOfStockTag')) + '</div>'
          : (off > 0 ? '<span class="off-badge">' + off + esc(t('offTag')) + '</span>' : '')) +
      '</div>' +
      '<div class="book-info">' +
        '<span class="book-cat">' + esc(t('cats')[b.category] || b.category) + '</span>' +
        '<div class="book-title" onclick="navigateToBook(\'' + esc(b.id) + '\')">' + esc(bookTitle(b)) + '</div>' +
        '<div class="book-author">' + esc(bookAuthor(b)) + '</div>' +
        (bookCondNote(b) ? '<div class="book-cond-note">' + esc(bookCondNote(b)) + '</div>' : '') +
        stockLine +
        '<div class="price-row">' +
          '<span class="price-now">₹' + b.price + '</span>' +
          (b.mrp > b.price ? '<span class="price-mrp">₹' + b.mrp + '</span>' : '') +
          (b.mrp > b.price ? '<span class="save-inline">' + esc(t('saveRs')) + (b.mrp - b.price) + '</span>' : '') +
        '</div>' +
        '<div class="card-actions">' +
          (isOut
            ? '<button type="button" class="add-btn" disabled>' + esc(t('outOfStockBtn')) + '</button>'
            : '<button type="button" class="add-btn" onclick="addToCart(\'' + esc(b.id) + '\', 1)">' + esc(t('addToCart')) + '</button>') +
          '<button type="button" class="btn-view-sm" onclick="navigateToBook(\'' + esc(b.id) + '\')">' + esc(t('viewBtn')) + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

/* ---------------- Single Book / Combo Product Page ---------------- */

function getShippingText() {
  const freeAbove = Number(STORE_CONFIG.freeShippingAbove) || 0;
  const fee = Number(STORE_CONFIG.shippingFee) || 0;
  if (fee <= 0) return t('shippingFreeAll');
  if (freeAbove > 0) {
    return t('shippingFreeAbove').replace('{amt}', freeAbove).replace('{fee}', fee);
  }
  return t('shippingNote').replace('{fee}', fee);
}

function renderProductPage(b) {
  const view = document.getElementById('productView');
  if (!b) {
    view.innerHTML =
      '<div class="pd-top-bar"><button type="button" class="btn-back" onclick="navigateToHome()">' + esc(t('backToShop')) + '</button></div>' +
      '<div class="pd-card empty-box"><h2>' + esc(t('notFoundTitle')) + '</h2><p style="margin-top:8px;">' + esc(t('notFoundSub')) + '</p></div>';
    return;
  }

  document.title = bookTitle(b) + ' | ' + t('brandName');
  pdQty = 1;
  pdImages = getBookImages(b);
  pdPhotoIdx = 0;

  const st = getStock(b);
  const isOut = st <= 0;
  const off = b.mrp > b.price ? Math.round(((b.mrp - b.price) / b.mrp) * 100) : 0;
  const saveAmt = Math.max(0, (b.mrp || b.price) - b.price);
  const shareUrl = getShareUrlForItem(b.id);
  const waShareMsg = bookTitle(b) + ' - ₹' + b.price + '\n' + shareUrl;

  const stockHtml = isOut
    ? '<div class="stock-note-out">' + esc(t('outOfStockBtn')) + '</div>'
    : (st <= 3
      ? '<div class="stock-note-low">' + esc(t('lowStock').replace('{n}', st)) + '</div>'
      : '<div class="stock-note-ok">' + esc(t('inStock').replace('{n}', st)) + '</div>');

  let galleryHtml = '';
  if (pdImages.length > 0) {
    galleryHtml =
      '<div class="pd-main-img-wrap" onclick="openLightbox()">' +
        '<img id="pdMainImg" class="pd-main-img" src="' + esc(pdImages[0]) + '" alt="' + esc(bookTitle(b)) + '" />' +
        (pdImages.length > 1
          ? '<button type="button" class="gallery-arrow prev" onclick="event.stopPropagation(); stepGalleryPhoto(-1)">‹</button>' +
            '<button type="button" class="gallery-arrow next" onclick="event.stopPropagation(); stepGalleryPhoto(1)">›</button>' +
            '<span class="gallery-counter" id="pdPhotoCounter">1 / ' + pdImages.length + '</span>'
          : '') +
      '</div>' +
      (pdImages.length > 1
        ? '<div class="pd-thumbs" id="pdThumbs">' +
            pdImages.map(function (src, i) {
              return '<div class="pd-thumb ' + (i === 0 ? 'active' : '') + '" onclick="setGalleryPhoto(' + i + ')">' +
                '<img src="' + esc(src) + '" alt="Photo ' + (i + 1) + '" />' +
              '</div>';
            }).join('') +
          '</div>'
        : '');
  } else {
    galleryHtml =
      '<div class="pd-main-img-wrap" style="cursor:default;">' +
        renderCoverHtml(b) +
      '</div>';
  }

  let comboListHtml = '';
  if (Array.isArray(b.comboItems) && b.comboItems.length > 0) {
    comboListHtml =
      '<div class="pd-combo-box">' +
        '<h4>' + esc(t('comboIncludes')) + '</h4>' +
        '<ul class="pd-combo-list">' +
          b.comboItems.map(function (item) {
            if (typeof item === 'string') {
              return '<li>' + esc(item) + '</li>';
            }
            const label = lang === 'ta' ? (item.titleTa || item.titleEn) : (item.titleEn || item.titleTa);
            if (item.id && BOOKS.some(function (x) { return x.id === item.id; })) {
              return '<li><a href="?book=' + encodeURIComponent(item.id) + '" onclick="navigateToBook(\'' + esc(item.id) + '\'); return false;">' + esc(label) + ' (₹' + item.price + ')</a></li>';
            }
            return '<li>' + esc(label) + '</li>';
          }).join('') +
        '</ul>' +
      '</div>';
  }

  // Related Books ("We Also Recommend")
  const related = BOOKS.filter(function (x) {
    return x.id !== b.id && getStock(x) > 0;
  }).sort(function (a, c) {
    const aMatch = (a.category === b.category ? 2 : 0) + (a.condition === b.condition ? 1 : 0);
    const cMatch = (c.category === b.category ? 2 : 0) + (c.condition === b.condition ? 1 : 0);
    return cMatch - aMatch;
  }).slice(0, 4);

  const relatedHtml = related.length > 0
    ? '<div class="recommend-section">' +
        '<h3 class="recommend-title">' + esc(t('recommendTitle')) + '</h3>' +
        '<div class="book-grid">' +
          related.map(function (r) {
            return '<div class="book-card">' +
              '<div class="book-cover-wrap" onclick="navigateToBook(\'' + esc(r.id) + '\')">' +
                renderCoverHtml(r) +
                '<span class="cond-badge ' + condBadgeClass(r.condition) + '">' + esc(condLabel(r.condition)) + '</span>' +
              '</div>' +
              '<div class="book-info">' +
                '<div class="book-title" onclick="navigateToBook(\'' + esc(r.id) + '\')">' + esc(bookTitle(r)) + '</div>' +
                '<div class="price-row">' +
                  '<span class="price-now">₹' + r.price + '</span>' +
                  (r.mrp > r.price ? '<span class="price-mrp">₹' + r.mrp + '</span>' : '') +
                '</div>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>'
    : '';

  view.innerHTML =
    '<div class="pd-top-bar">' +
      '<div class="breadcrumb" style="margin-bottom:0;">' +
        '<a onclick="setCollection(\'all\')">' + esc(t('homeNav')) + '</a> <span>›</span> ' +
        '<a onclick="setCollection(\'' + esc(b.condition) + '\')">' + esc(condLabel(b.condition)) + '</a> <span>›</span> ' +
        '<span>' + esc(bookTitle(b)) + '</span>' +
      '</div>' +
      '<button type="button" class="btn-back" onclick="navigateToHome()">' + esc(t('backToShop')) + '</button>' +
    '</div>' +

    '<div class="pd-card">' +
      '<div class="pd-layout">' +
        '<div class="pd-gallery">' + galleryHtml + '</div>' +
        '<div class="pd-info">' +
          '<div class="pd-badges">' +
            '<span class="pd-badge-pill ' + condBadgeClass(b.condition) + '">' + esc(condLabel(b.condition)) + '</span>' +
            '<span class="pd-cat-pill">' + esc(t('cats')[b.category] || b.category) + '</span>' +
          '</div>' +
          '<h1 class="pd-title">' + esc(bookTitle(b)) + '</h1>' +
          (bookAuthor(b) ? '<div class="pd-author">' + esc(bookAuthor(b)) + '</div>' : '') +

          '<div class="pd-price-box">' +
            '<div class="pd-price-main">' +
              '<span class="pd-price-now">₹' + b.price + '</span>' +
              (b.mrp > b.price ? '<span class="pd-price-mrp">₹' + b.mrp + '</span>' : '') +
              (saveAmt > 0 ? '<span class="save-inline">' + esc(t('saveRs')) + saveAmt + (off > 0 ? ' (' + off + t('offTag') + ')' : '') + '</span>' : '') +
            '</div>' +
            '<div class="pd-shipping-note">🚚 ' + esc(getShippingText()) + '</div>' +
          '</div>' +

          (bookCondNote(b) ? '<div class="pd-cond-box">📖 ' + esc(bookCondNote(b)) + '</div>' : '') +
          stockHtml +

          (!isOut
            ? '<div class="pd-qty-row">' +
                '<span style="font-size:0.86rem;font-weight:700;">' + esc(t('qtyLabel')) + '</span>' +
                '<div class="pd-qty-ctrl">' +
                  '<button type="button" onclick="changePdQty(-1, ' + st + ')">-</button>' +
                  '<span id="pdQtyVal">1</span>' +
                  '<button type="button" onclick="changePdQty(1, ' + st + ')">+</button>' +
                '</div>' +
              '</div>'
            : '') +

          '<div class="pd-actions">' +
            (isOut
              ? '<button type="button" class="add-btn" disabled>' + esc(t('outOfStockBtn')) + '</button>' +
                '<button type="button" class="pd-btn-buy" disabled>' + esc(t('outOfStockBtn')) + '</button>'
              : '<button type="button" class="add-btn" onclick="addToCart(\'' + esc(b.id) + '\', pdQty)">' + esc(t('addToCart')) + '</button>' +
                '<button type="button" class="pd-btn-buy" onclick="buyNowItem(\'' + esc(b.id) + '\')">' + esc(t('buyNow')) + '</button>') +
          '</div>' +

          comboListHtml +
          (bookDesc(b) ? '<div class="pd-desc">' + esc(bookDesc(b)) + '</div>' : '') +

          '<div class="pd-share-box">' +
            '<button type="button" class="share-btn" onclick="copyCurrentProductLink(\'' + esc(b.id) + '\')">' + esc(t('copyLinkBtn')) + '</button>' +
            '<a class="share-btn share-btn-wa" href="https://wa.me/?text=' + encodeURIComponent(waShareMsg) + '" target="_blank" rel="noopener noreferrer">💬 ' + esc(t('shareWa')) + '</a>' +
            '<a class="share-btn share-btn-fb" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(shareUrl) + '" target="_blank" rel="noopener noreferrer">📘 ' + esc(t('shareFb')) + '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>' +
    relatedHtml;
}

function setGalleryPhoto(idx) {
  if (!pdImages.length) return;
  pdPhotoIdx = (idx + pdImages.length) % pdImages.length;
  const img = document.getElementById('pdMainImg');
  if (img) img.src = pdImages[pdPhotoIdx];
  const counter = document.getElementById('pdPhotoCounter');
  if (counter) counter.textContent = (pdPhotoIdx + 1) + ' / ' + pdImages.length;
  const thumbs = document.querySelectorAll('#pdThumbs .pd-thumb');
  thumbs.forEach(function (el, i) {
    el.classList.toggle('active', i === pdPhotoIdx);
  });
}

function stepGalleryPhoto(delta) {
  setGalleryPhoto(pdPhotoIdx + delta);
}

function openLightbox() {
  if (!pdImages.length) return;
  document.getElementById('lightboxImg').src = pdImages[pdPhotoIdx];
  document.getElementById('lightboxModal').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightboxModal').classList.remove('open');
}

function changePdQty(delta, maxStock) {
  pdQty = Math.max(1, Math.min(maxStock, pdQty + delta));
  const el = document.getElementById('pdQtyVal');
  if (el) el.textContent = pdQty;
}

function copyCurrentProductLink(id) {
  const url = getShareUrlForItem(id);
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(function () {
      showToast(t('linkCopied'));
    });
  }
}

/* ---------------- Cart & Checkout ---------------- */

function addToCart(id, qtyToAdd) {
  const b = findItemById(id);
  if (!b) return;
  const st = getStock(b);
  if (st <= 0) { showToast(t('outOfStockBtn')); return; }
  const cur = cart[id] || 0;
  const addQty = Math.max(1, Number(qtyToAdd) || 1);
  if (cur + addQty > st) {
    cart[id] = st;
    saveCart();
    showToast(t('stockLimitToast').replace('{n}', st));
    return;
  }
  cart[id] = cur + addQty;
  saveCart();
  showToast(t('addedToast'));
}

function buyNowItem(id) {
  const b = findItemById(id);
  if (!b) return;
  const st = getStock(b);
  if (st <= 0) { showToast(t('outOfStockBtn')); return; }
  const cur = cart[id] || 0;
  cart[id] = Math.min(st, Math.max(cur, pdQty));
  saveCart();
  openCart();
}

function changeQty(id, delta) {
  const b = findItemById(id);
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
    const b = findItemById(id);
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
    const b = findItemById(e[0]);
    if (!b || getStock(b) <= 0) return;
    const qty = Math.min(e[1], getStock(b));
    subtotal += b.price * qty;
    mrpTotal += (b.mrp || b.price) * qty;
  });
  const freeAbove = Number(STORE_CONFIG.freeShippingAbove) || 0;
  const fee = Number(STORE_CONFIG.shippingFee) || 0;
  const delivery = subtotal === 0 ? 0 : (freeAbove > 0 && subtotal >= freeAbove ? 0 : fee);
  return { subtotal: subtotal, mrpTotal: mrpTotal, savings: Math.max(0, mrpTotal - subtotal), delivery: delivery, total: subtotal + delivery };
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const summaryEl = document.getElementById('cartSummary');
  const entries = Object.entries(cart).filter(function (e) {
    const b = findItemById(e[0]);
    return b && getStock(b) > 0;
  });

  if (entries.length === 0) {
    itemsEl.innerHTML = '<div class="empty-box">' + esc(t('cartEmpty')) + '</div>';
    footerEl.style.display = 'none';
    return;
  }

  footerEl.style.display = 'block';
  itemsEl.innerHTML = entries.map(function (e) {
    const b = findItemById(e[0]);
    const qty = Math.min(e[1], getStock(b));
    return '<div class="cart-item">' +
      '<div>' +
        '<div style="font-weight:700;font-size:0.9rem;">' + esc(bookTitle(b)) + '</div>' +
        '<div style="font-size:0.78rem;color:#64748b;">' + esc(condLabel(b.condition)) + ' • ₹' + b.price + '</div>' +
      '</div>' +
      '<div class="qty-box">' +
        '<button type="button" class="qty-btn" onclick="changeQty(\'' + esc(b.id) + '\', -1)">-</button>' +
        '<strong>' + qty + '</strong>' +
        '<button type="button" class="qty-btn" onclick="changeQty(\'' + esc(b.id) + '\', 1)">+</button>' +
      '</div>' +
    '</div>';
  }).join('');

  const c = calcCartTotals();
  summaryEl.innerHTML =
    '<div class="summary-line"><span>' + esc(t('subtotal')) + '</span><span>₹' + c.subtotal + '</span></div>' +
    (c.savings > 0 ? '<div class="summary-line" style="color:#15803d;"><span>' + esc(t('savings')) + '</span><span>-₹' + c.savings + '</span></div>' : '') +
    '<div class="summary-line"><span>' + esc(t('delivery')) + '</span><span>' + (c.delivery === 0 ? esc(t('free')) : '₹' + c.delivery) + '</span></div>' +
    '<div class="summary-line summary-total"><span>' + esc(t('total')) + '</span><span>₹' + c.total + '</span></div>';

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
      '<div style="font-size:0.82rem;font-weight:600;color:#0f766e;">' + esc(t('upiScan')) + '</div>' +
      '<img class="upi-qr" src="' + qrUrl + '" alt="UPI QR Code" onerror="this.style.display=\'none\'" />' +
      '<div class="upi-id-row">' +
        '<span>UPI ID: <strong>' + esc(STORE_CONFIG.upiId) + '</strong></span>' +
        '<button type="button" class="btn-copy-upi" onclick="copyUpiId()">' + esc(t('upiCopy')) + '</button>' +
      '</div>' +
      '<a class="btn-upi-pay" href="' + upiUri + '">' + esc(t('upiPayBtn').replace('{amt}', c.total)) + '</a>';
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
    const b = findItemById(entry[0]);
    if (!b || getStock(b) <= 0) return;
    const qty = Math.min(entry[1], getStock(b));
    const cond = condLabel(b.condition);
    let line = (idx + 1) + '. ' + bookTitle(b) + ' [' + cond + '] x ' + qty + ' = ₹' + (b.price * qty);
    if (Array.isArray(b.comboItems) && b.comboItems.length > 0) {
      const subNames = b.comboItems.map(function (it) {
        return typeof it === 'string' ? it : (it.titleTa || it.titleEn);
      }).join(', ');
      line += '\n   (' + subNames + ')';
    }
    lines.push(line);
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

  window.open('https://wa.me/' + getWaNumber() + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
}

function openSellOldBooks() {
  window.open('https://wa.me/' + getWaNumber() + '?text=' + encodeURIComponent(t('sellMsg')), '_blank', 'noopener');
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2300);
}

window.addEventListener('popstate', parseRoute);

syncCartWithStock();
applyLang();
renderSortSelect();
updateCartBadge();
parseRoute();