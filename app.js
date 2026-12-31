'use strict';

const CART_KEY = 'aara_books_cart_v1';
const LANG_KEY = 'aara_books_lang_v1';
const BUNDLE_CACHE_KEY = 'aara_books_bundles_v1';
const ITEMS_PER_PAGE = 12;

const STR = {
  ta: {
    topBanner: '📚 புதிய & பழைய தமிழ் புத்தகங்கள் — தமிழ்நாடு முழுவதும் டெலிவரி வசதி!',
    brandName: 'ஆரா புத்தகங்கள்',
    brandTag: 'பழைய & புதிய புத்தகங்கள்',
    cartBtnLabel: 'கூடை',
    sellOldBtn: '📦 பழைய புத்தகங்கள் விற்க',
    searchPh: '🔍 புத்தகம், ஆசிரியர், பதிப்பகம், மொழிபெயர்ப்பாளர் தேடுங்கள்...',
    navHome: 'முகப்பு',
    condAll: 'அனைத்தும்',
    condNew: '✨ New',
    condOld: '📜 Used',
    condVintage: '🏛️ விண்டேஜ்',
    condCombo: '🎁 காம்போ சலுகை',
    sortLabel: 'வரிசை:',
    viewAll: 'அனைத்தும் →',
    shelfCombo: '🎁 காம்போ சலுகைகள்',
    shelfNew: '✨ புதிய வரவுகள்',
    shelfVintage: '🏛️ விண்டேஜ் பொக்கிஷங்கள்',
    shelfOld: '📜 பழைய புத்தகங்கள்',
    shelfAll: '📚 அனைத்துப் புத்தகங்களும்',
    allAuthors: '✍️ எழுத்தாளர் (அனைத்தும்)',
    allPublishers: '🏢 பதிப்பகம் (அனைத்தும்)',
    searchPrefix: 'தேடல்:',
    cats: {
      all: 'அனைத்துப் பிரிவுகள்',
      novel: 'நாவல் & இலக்கியம்',
      shortstories: 'சிறுகதைகள்',
      essays: 'கட்டுரைகள்',
      poetry: 'கவிதைகள்',
      translation: 'மொழிபெயர்ப்பு',
      spirituality: 'ஆன்மீகம்',
      selfhelp: 'சுயமுன்னேற்றம்',
      education: 'கல்வி & தேர்வு',
      history: 'வரலாறு & மரபு',
      biography: 'வாழ்க்கை வரலாறு',
      law: 'சட்டம்',
      kids: 'சிறுவர் நூல்கள்',
      vintage: 'விண்டேஜ்',
      english: 'English',
      malayalam: 'Malayalam'
    },
    results: 'புத்தகங்கள் உள்ளன',
    newTag: 'New',
    oldTag: 'Used',
    vintageTag: 'விண்டேஜ்',
    comboTag: 'காம்போ',
    saveTag: 'சேமிப்பு ₹',
    outOfStockTag: 'கையிருப்பு இல்லை',
    outOfStockBtn: '❌ Out of Stock',
    lowStock: '⚡ {n} பிரதி மட்டுமே உள்ளது!',
    inStock: '✅ கையிருப்பில் உள்ளது ({n})',
    stockLimitToast: 'கையிருப்பில் {n} பிரதி மட்டுமே உள்ளது!',
    addToCart: '🛒 கூடையில் சேர்',
    buyNow: '⚡ உடனே வாங்க (Buy it now)',
    addedToast: 'கூடையில் சேர்க்கப்பட்டது!',
    noBooks: 'பொருத்தமான புத்தகங்கள் எதுவும் இல்லை.',
    backStore: '← கடைக்குத் திரும்பு',
    shippingNote: '🚚 ST Courier & India Post மூலம் பாதுகாப்பான பேக்கிங்குடன் டெலிவரி. (கட்டணம் கூடையில் கணக்கிடப்படும்.)',
    qtyLabel: 'எண்ணிக்கை:',
    authorLabel: 'ஆசிரியர்:',
    translatorLabel: 'மொழிபெயர்ப்பாளர்:',
    publisherLabel: 'பதிப்பகம்:',
    yearLabel: 'பதிப்பு ஆண்டு:',
    includedBooksTitle: '📚 இந்த காம்போவில் உள்ள புத்தகங்கள்:',
    copyLink: '🔗 லிங்க் காப்பி',
    linkCopied: 'லிங்க் காப்பி செய்யப்பட்டது!',
    shareWa: '💬 WhatsApp பகிர்',
    shareFb: '📘 Facebook பகிர்',
    recommendTitle: 'நீங்கள் விரும்பக்கூடிய பிற புத்தகங்கள்',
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
    upiScan: 'QR கோடை Scan செய்யவும் அல்லது கீழே அழுத்திப் பணம் செலுத்தவும்:',
    upiPayBtn: '📱 ₹{amt} UPI ஆப்பில் செலுத்த',
    upiCopy: '📋 காப்பி',
    upiCopied: 'UPI ID காப்பி செய்யப்பட்டது!',
    ssNotice: '📸 பணம் செலுத்திய பிறகு, உங்கள் Screen shot-ஐ WhatsApp-ல் Share செய்யவும்.',
    waBtn: '💬 WhatsApp-ல் ஆர்டர் செய்யவும்',
    footerText: '© ஆரா புத்தகங்கள் — பழைய & புதிய புத்தக விற்பனையகம்',
    footerNote: 'அனைத்துப் படங்களும் புத்தகத்தின் மாதிரிப் படங்களாகும்.',
    footerWa: '💬 WhatsApp தொடர்பு',
    sellMsg: 'வணக்கம் ஆரா புத்தகங்கள்! என்னிடம் உள்ள பழைய புத்தகங்களை விற்க விரும்புகிறேன்.',
    contactMsg: 'வணக்கம் ஆரா புத்தகங்கள்! புத்தகம் குறித்து விவரம் தேவை.'
  },
  en: {
    topBanner: '📚 New & Pre-loved Tamil Books — Shipping across Tamil Nadu & India!',
    brandName: 'Aara Books',
    brandTag: 'Old & New Books Store',
    cartBtnLabel: 'Cart',
    sellOldBtn: '📦 Sell Old Books',
    searchPh: '🔍 Search by book, author, publisher, translator...',
    navHome: 'Home',
    condAll: 'All Books',
    condNew: '✨ New',
    condOld: '📜 Used',
    condVintage: '🏛️ Vintage',
    condCombo: '🎁 Combos',
    sortLabel: 'Sort by:',
    viewAll: 'View All →',
    shelfCombo: '🎁 Combo Offers',
    shelfNew: '✨ New Arrivals',
    shelfVintage: '🏛️ Vintage Treasures',
    shelfOld: '📜 Pre-loved / Used Books',
    shelfAll: '📚 All Books',
    allAuthors: '✍️ Author (All)',
    allPublishers: '🏢 Publisher (All)',
    searchPrefix: 'Search:',
    cats: {
      all: 'All Categories',
      novel: 'Novels & Literature',
      shortstories: 'Short Stories',
      essays: 'Essays',
      poetry: 'Poetry',
      translation: 'Translation',
      spirituality: 'Spirituality',
      selfhelp: 'Self-Help',
      education: 'Education & Exams',
      history: 'History & Heritage',
      biography: 'Biography',
      law: 'Law',
      kids: 'Kids Books',
      vintage: 'Vintage',
      english: 'English',
      malayalam: 'Malayalam'
    },
    results: 'products',
    newTag: 'New',
    oldTag: 'Used',
    vintageTag: 'VINTAGE',
    comboTag: 'COMBO',
    saveTag: 'Save Rs. ',
    outOfStockTag: 'OUT OF STOCK',
    outOfStockBtn: '❌ Out of Stock',
    lowStock: '⚡ Only {n} left!',
    inStock: '✅ In Stock ({n})',
    stockLimitToast: 'Only {n} available in stock!',
    addToCart: '🛒 Add to Cart',
    buyNow: '⚡ Buy it now',
    addedToast: 'Added to cart!',
    noBooks: 'No matching books found.',
    backStore: '← Back to Store',
    shippingNote: '🚚 Safe packing & delivery via ST Courier & India Post. (Shipping calculated at checkout.)',
    qtyLabel: 'Quantity:',
    authorLabel: 'Author:',
    translatorLabel: 'Translator:',
    publisherLabel: 'Publisher:',
    yearLabel: 'Published Year:',
    includedBooksTitle: '📚 Books Included in this Combo:',
    copyLink: '🔗 Copy Link',
    linkCopied: 'Link copied!',
    shareWa: '💬 Share on WhatsApp',
    shareFb: '📘 Share on Facebook',
    recommendTitle: 'We Also Recommend',
    cartTitle: '🛒 Your Cart',
    cartEmpty: 'Your cart is empty. Add some books!',
    subtotal: 'Subtotal',
    savings: 'Total Savings',
    delivery: 'Delivery Fee',
    free: 'FREE',
    total: 'Grand Total',
    checkoutTitle: 'Delivery Details',
    namePh: 'Your Name *',
    phonePh: 'Phone / WhatsApp Number *',
    addrPh: 'Full Address & Pincode *',
    upiScan: 'Scan QR Code or tap Pay Now using GPay / PhonePe:',
    upiPayBtn: '📱 Pay ₹{amt} via UPI App',
    upiCopy: '📋 Copy',
    upiCopied: 'UPI ID copied!',
    ssNotice: '📸 After paying, please share your payment screenshot on WhatsApp.',
    waBtn: '💬 Order on WhatsApp',
    footerText: '© Aara Books — Old & New Bookshop',
    footerNote: 'All images are representational.',
    footerWa: '💬 Chat on WhatsApp',
    sellMsg: 'Hello Aara Books! I would like to sell some of my old books.',
    contactMsg: 'Hello Aara Books! I have a question about a book.'
  }
};

let lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ta';
let activeCond = 'all';
let activeCat = 'all';
let activeSort = 'featured';
let activePage = 1;
let showAllBooks = false;
let cart = loadCart();
let runtimeBundles = loadBundles();
let currentDetail = null;

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function setPh(id, val) {
  const el = document.getElementById(id);
  if (el) el.placeholder = val;
}

function getBooksList() {
  return (typeof BOOKS !== 'undefined' && Array.isArray(BOOKS)) ? BOOKS : [];
}

function getStoreCfg() {
  return (typeof STORE_CONFIG !== 'undefined' && STORE_CONFIG) ? STORE_CONFIG : {
    whatsappNumber: '919876543210',
    upiId: '',
    upiName: 'Aara Books',
    freeShippingAbove: 0,
    shippingFee: 60
  };
}

function getWaNumber() {
  return String(getStoreCfg().whatsappNumber || '').replace(/[^0-9]/g, '');
}

function getAllCombos() {
  return (typeof COMBOS !== 'undefined' && Array.isArray(COMBOS)) ? COMBOS : [];
}

function getCatsMap() {
  const fallback = STR[lang].cats;
  const map = { all: fallback.all };
  if (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES) && CATEGORIES.length > 0) {
    CATEGORIES.forEach(function (item) {
      let key = '';
      let label = '';
      if (Array.isArray(item)) {
        key = String(item[0] || '').trim();
        label = String((lang === 'ta' ? item[1] : (item[2] || item[1])) || fallback[key] || key).trim();
      } else if (item && typeof item === 'object') {
        key = String(item.key || item.id || '').trim();
        label = String((lang === 'ta' ? (item.ta || item.label || item.nameTa) : (item.en || item.nameEn || item.ta || item.label)) || fallback[key] || key).trim();
      }
      key = key.toLowerCase().replace(/[^a-z0-9_-]/g, '');
      if (key && label) map[key] = label;
    });
    return map;
  }
  Object.keys(fallback).forEach(function (k) {
    map[k] = fallback[k];
  });
  return map;
}

function getBookCats(b) {
  const list = [];
  if (Array.isArray(b.categories)) {
    b.categories.forEach(function (c) {
      if (c && list.indexOf(c) === -1) list.push(c);
    });
  }
  if (b.category && list.indexOf(b.category) === -1) {
    list.push(b.category);
  }
  return list;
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

function loadBundles() {
  try {
    const raw = JSON.parse(localStorage.getItem(BUNDLE_CACHE_KEY) || '{}');
    return (raw && typeof raw === 'object') ? raw : {};
  } catch (e) { return {}; }
}

function saveBundles() {
  localStorage.setItem(BUNDLE_CACHE_KEY, JSON.stringify(runtimeBundles));
}

function esc(s) {
  const d = document.createElement('div');
  d.textContent = s || '';
  return d.innerHTML;
}

function escAttr(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function t(k) { return STR[lang][k]; }
function bookTitle(b) { return (lang === 'ta' ? b.titleTa : b.titleEn) || b.titleTa || b.titleEn || ''; }
function bookAuthor(b) { return (lang === 'ta' ? b.authorTa : b.authorEn) || b.authorTa || b.authorEn || ''; }
function bookTranslator(b) { return (lang === 'ta' ? b.translatorTa : b.translatorEn) || b.translatorTa || b.translatorEn || ''; }
function bookCondNote(b) { return (lang === 'ta' ? b.condNoteTa : b.condNoteEn) || b.condNoteTa || b.condNoteEn || ''; }
function bookDesc(b) { return (lang === 'ta' ? b.descTa : b.descEn) || b.descTa || b.descEn || ''; }

function cleanEntityName(raw) {
  return String(raw || '')
    .replace(/^(நூலாசிரியர்|பதிப்பாசிரியர்|தொகுப்பாசிரியர்|ஆசிரியர்|மொழிபெயர்ப்பாளர்|பதிப்பகம்|பதிப்பாளர்|Author|Editor|Translator|Publisher)\s*[:\-]\s*/i, '')
    .trim();
}

function extractPublisherFromDesc(desc, isTamil) {
  const text = String(desc || '');
  if (!text) return '';
  if (isTamil) {
    const m1 = text.match(/பதிப்பகம்\s*[:\-]\s*([^\n|]+)/i);
    if (m1) return m1[1].trim();
    const m2 = text.match(/(?:^|[.\n|,])\s*([^\n.,|]{2,45}?(?:பதிப்பகம்|பப்ளிகேஷன்ஸ்))\s*(?:வெளியீடு|வெளியிட்ட)/);
    if (m2) return m2[1].trim();
  } else {
    const m1 = text.match(/Publisher\s*[:\-]\s*([^\n|]+)/i);
    if (m1) return m1[1].trim();
    const m2 = text.match(/Published by\s+([^.,\n(]+)/i);
    if (m2) return m2[1].trim();
  }
  return '';
}

function bookPublisher(b) {
  if (!b || b.isCombo) return '';
  const explicit = (lang === 'ta' ? b.publisherTa : b.publisherEn) || b.publisherTa || b.publisherEn || '';
  if (String(explicit).trim()) return String(explicit).trim();
  return lang === 'ta'
    ? (extractPublisherFromDesc(b.descTa, true) || extractPublisherFromDesc(b.descEn, false))
    : (extractPublisherFromDesc(b.descEn, false) || extractPublisherFromDesc(b.descTa, true));
}

function getAuthorParts(b) {
  const raw = bookAuthor(b);
  if (!raw) return [];
  return raw.split('|').map(function (seg) {
    const display = seg.trim();
    return { display: display, term: cleanEntityName(display) };
  }).filter(function (p) { return p.display && p.term; });
}

function normalizeSearchText(s) {
  return String(s || '').toLowerCase().replace(/[.\s]+/g, ' ').trim();
}

function compactSearchText(s) {
  return String(s || '').toLowerCase().replace(/[\s.\-_:;,|()]+/g, '');
}

function textMatchesQuery(text, normQ, compactQ) {
  if (!text) return false;
  const normT = normalizeSearchText(text);
  if (normT.indexOf(normQ) !== -1) return true;
  if (compactQ.length >= 3 && compactSearchText(text).indexOf(compactQ) !== -1) return true;
  return false;
}

function getBookImages(b) {
  const list = [];
  if (Array.isArray(b.images)) {
    b.images.forEach(function (img) { if (img && list.indexOf(img) === -1) list.push(img); });
  }
  if (b.image && list.indexOf(b.image) === -1) {
    list.unshift(b.image);
  }
  if (b.isCombo && Array.isArray(b.bookIds)) {
    const books = getBooksList();
    b.bookIds.forEach(function (bid) {
      const sub = books.find(function (x) { return x.id === bid; });
      if (sub) {
        getBookImages(sub).forEach(function (img) {
          if (img && list.indexOf(img) === -1) list.push(img);
        });
      }
    });
  }
  return list;
}

function getItem(key) {
  const books = getBooksList();
  const b = books.find(function (x) { return x.id === key; });
  if (b) return b;
  const c = getAllCombos().find(function (x) { return x.id === key; });
  if (c) return Object.assign({}, c, { isCombo: true, condition: 'combo' });
  if (runtimeBundles[key]) return runtimeBundles[key];
  return null;
}

function getStock(item) {
  if (!item) return 0;
  if (item.isCombo && Array.isArray(item.bookIds) && item.bookIds.length > 0 && item.isRuntimeBundle) {
    const books = getBooksList();
    return item.bookIds.reduce(function (minS, bid) {
      const sub = books.find(function (x) { return x.id === bid; });
      return Math.min(minS, sub ? getStock(sub) : 0);
    }, 99);
  }
  return (typeof item.stock === 'number' && item.stock >= 0) ? item.stock : 1;
}

function condLabel(cond) {
  if (cond === 'combo') return t('comboTag');
  if (cond === 'new') return t('newTag');
  if (cond === 'vintage') return t('vintageTag');
  return t('oldTag');
}

function condBadgeClass(cond) {
  if (cond === 'combo') return 'badge-combo';
  if (cond === 'new') return 'badge-new';
  if (cond === 'vintage') return 'badge-vintage';
  return 'badge-old';
}

function toggleLang() {
  lang = lang === 'ta' ? 'en' : 'ta';
  localStorage.setItem(LANG_KEY, lang);
  applyLang();
  renderNavAndFilters();
  if (currentDetail) {
    renderProductDetail(currentDetail.item, currentDetail.galleryIdx);
  } else {
    renderBooks();
  }
  renderCart();
}

function applyLang() {
  document.documentElement.lang = lang;
  setText('topBanner', t('topBanner'));
  setText('langBtn', lang === 'ta' ? 'EN' : 'தமிழ்');
  setText('brandName', t('brandName'));
  setText('brandTag', t('brandTag'));
  setText('cartBtnLabel', t('cartBtnLabel'));
  setPh('searchInput', t('searchPh'));
  setText('sortLabel', t('sortLabel'));
  setText('backToStoreBtn', t('backStore'));
  setText('recommendTitle', t('recommendTitle'));
  setText('cartTitle', t('cartTitle'));
  setText('checkoutTitle', t('checkoutTitle'));
  setPh('custName', t('namePh'));
  setPh('custPhone', t('phonePh'));
  setPh('custAddress', t('addrPh'));
  setText('upiScreenshotNotice', t('ssNotice'));
  setText('whatsappOrderBtn', t('waBtn'));
  setText('footerText', t('footerText'));
  setText('footerNote', t('footerNote'));
  setText('sellOldFooterBtn', t('sellOldBtn'));
  const waLink = document.getElementById('footerWhatsApp');
  if (waLink) {
    waLink.textContent = t('footerWa');
    waLink.href = 'https://wa.me/' + getWaNumber() + '?text=' + encodeURIComponent(t('contactMsg'));
  }
}

function ensureSearchClearButton() {
  const searchEl = document.getElementById('searchInput');
  if (!searchEl || !searchEl.parentNode) return;
  let btn = document.getElementById('searchClearBtn');
  if (!btn) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'searchClearBtn';
    btn.className = 'search-clear-btn';
    btn.title = 'Clear';
    btn.textContent = '✕';
    btn.onclick = clearSearchFilter;
    searchEl.parentNode.appendChild(btn);
  }
  btn.classList.toggle('visible', Boolean(searchEl.value.trim()));
}

function renderEntityFilterBar() {
  const catBox = document.getElementById('catPills');
  if (!catBox || !catBox.parentNode) return;
  let bar = document.getElementById('entityFilterBar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'entityFilterBar';
    bar.className = 'entity-filter-bar';
    catBox.insertAdjacentElement('afterend', bar);
  }

  const authorCounts = {};
  const publisherCounts = {};
  getBooksList().forEach(function (b) {
    getAuthorParts(b).forEach(function (p) {
      if (p.display.indexOf('மொழிபெயர்ப்பாளர்') !== -1 || /^Translator/i.test(p.display)) return;
      authorCounts[p.term] = (authorCounts[p.term] || 0) + 1;
    });
    const pub = cleanEntityName(bookPublisher(b));
    if (pub) {
      publisherCounts[pub] = (publisherCounts[pub] || 0) + 1;
    }
  });

  const authors = Object.keys(authorCounts).sort(function (a, b) { return a.localeCompare(b); });
  const publishers = Object.keys(publisherCounts).sort(function (a, b) { return a.localeCompare(b); });

  const searchEl = document.getElementById('searchInput');
  const currentQ = searchEl ? searchEl.value.trim() : '';
  const normCurrentQ = normalizeSearchText(currentQ);

  const authorOpts = '<option value="">' + esc(t('allAuthors')) + '</option>' +
    authors.map(function (a) {
      const sel = (normCurrentQ && normalizeSearchText(a) === normCurrentQ) ? ' selected' : '';
      return '<option value="' + escAttr(a) + '"' + sel + '>' + esc(a) + ' (' + authorCounts[a] + ')</option>';
    }).join('');

  const pubOpts = '<option value="">' + esc(t('allPublishers')) + '</option>' +
    publishers.map(function (p) {
      const sel = (normCurrentQ && normalizeSearchText(p) === normCurrentQ) ? ' selected' : '';
      return '<option value="' + escAttr(p) + '"' + sel + '>' + esc(p) + ' (' + publisherCounts[p] + ')</option>';
    }).join('');

  const activeChipHtml = currentQ
    ? '<button type="button" class="active-search-chip" onclick="clearSearchFilter()">🔍 ' + esc(t('searchPrefix')) + ' "' + esc(currentQ) + '" ✕</button>'
    : '';

  bar.innerHTML =
    '<select id="authorFilterSelect" class="sort-select entity-select" onchange="onEntitySelectChange(this)">' + authorOpts + '</select>' +
    (publishers.length > 0
      ? '<select id="publisherFilterSelect" class="sort-select entity-select" onchange="onEntitySelectChange(this)">' + pubOpts + '</select>'
      : '') +
    activeChipHtml;
}

function onEntitySelectChange(selectEl) {
  const val = selectEl ? selectEl.value.trim() : '';
  if (!val) {
    clearSearchFilter();
    return;
  }
  searchByTerm(val);
}

function searchByTerm(term, pushState) {
  const cleanTerm = cleanEntityName(term);
  if (!cleanTerm) return;
  const searchEl = document.getElementById('searchInput');
  if (searchEl) searchEl.value = cleanTerm;

  currentDetail = null;
  activeCond = 'all';
  activeCat = 'all';
  activePage = 1;
  showAllBooks = true;

  document.getElementById('productView').style.display = 'none';
  document.getElementById('collectionView').style.display = 'block';

  if (pushState !== false) {
    history.pushState({ q: cleanTerm }, '', window.location.pathname + '?q=' + encodeURIComponent(cleanTerm));
  }

  ensureSearchClearButton();
  renderNavAndFilters();
  renderBooks();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function clearSearchFilter() {
  const searchEl = document.getElementById('searchInput');
  if (searchEl) searchEl.value = '';
  ensureSearchClearButton();
  activePage = 1;
  showAllBooks = (activeCond !== 'all' || activeCat !== 'all');
  if (activeCond === 'all' && activeCat === 'all') {
    history.pushState({}, '', window.location.pathname);
  }
  renderNavAndFilters();
  renderBooks();
}

function renderNavAndFilters() {
  const nav = document.getElementById('navBar');
  if (nav) {
    const navItems = [
      ['all', t('condAll')],
      ['new', t('condNew')],
      ['old', t('condOld')],
      ['vintage', t('condVintage')],
      ['combo', t('condCombo')]
    ];
    nav.innerHTML = navItems.map(function (c) {
      const isAct = !currentDetail && activeCond === c[0];
      return '<button type="button" class="nav-link ' + (isAct ? 'active' : '') + '" onclick="setCond(\'' + c[0] + '\')">' + c[1] + '</button>';
    }).join('') +
    '<button type="button" class="nav-link nav-sell" onclick="openSellOldBooks()">' + t('sellOldBtn') + '</button>';
  }

  const catsMap = getCatsMap();
  const catBox = document.getElementById('catPills');
  if (catBox) {
    const cats = Object.entries(catsMap);
    catBox.innerHTML = cats.map(function (c) {
      return '<button type="button" class="pill-btn ' + (activeCat === c[0] ? 'active' : '') + '" onclick="setCat(\'' + esc(c[0]) + '\')">' + esc(c[1]) + '</button>';
    }).join('');
  }

  ensureSearchClearButton();
  renderEntityFilterBar();

  const condTitleMap = {
    all: t('condAll'),
    new: t('condNew'),
    old: t('condOld'),
    vintage: t('condVintage'),
    combo: t('condCombo')
  };
  const catLabelText = (activeCat !== 'all' && catsMap[activeCat]) ? (' — ' + catsMap[activeCat]) : '';
  const searchEl = document.getElementById('searchInput');
  const qText = searchEl ? searchEl.value.trim() : '';
  const headingSuffix = qText ? (' — "' + qText + '"') : '';
  setText('collectionTitle', (condTitleMap[activeCond] || t('condAll')) + catLabelText + headingSuffix);
  const cb = document.getElementById('collectionBreadcrumb');
  if (cb) {
    cb.innerHTML = '<span class="crumb-link" onclick="navigateHome()">' + t('navHome') + '</span> › ' + esc((condTitleMap[activeCond] || t('condAll')) + catLabelText + headingSuffix);
  }
}

function navigateHome(pushState) {
  currentDetail = null;
  activeCond = 'all';
  activeCat = 'all';
  activePage = 1;
  showAllBooks = false;
  const searchEl = document.getElementById('searchInput');
  if (searchEl) searchEl.value = '';
  document.getElementById('productView').style.display = 'none';
  document.getElementById('collectionView').style.display = 'block';
  if (pushState !== false) {
    history.pushState({}, '', window.location.pathname);
  }
  renderNavAndFilters();
  renderBooks();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setCond(c) {
  currentDetail = null;
  activeCond = c;
  activePage = 1;
  showAllBooks = (c === 'all');
  document.getElementById('productView').style.display = 'none';
  document.getElementById('collectionView').style.display = 'block';
  const url = c === 'all' ? window.location.pathname + '?all=1' : (window.location.pathname + '?filter=' + c);
  history.pushState({ filter: c }, '', url);
  renderNavAndFilters();
  renderBooks();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setCat(c) {
  activeCat = c;
  activePage = 1;
  showAllBooks = (c === 'all');
  renderNavAndFilters();
  renderBooks();
}

function filterByCategory(catKey) {
  currentDetail = null;
  activeCond = 'all';
  activeCat = catKey;
  activePage = 1;
  showAllBooks = (catKey === 'all');
  document.getElementById('productView').style.display = 'none';
  document.getElementById('collectionView').style.display = 'block';
  const url = catKey === 'all' ? window.location.pathname + '?all=1' : (window.location.pathname + '?cat=' + encodeURIComponent(catKey));
  history.pushState({ cat: catKey }, '', url);
  renderNavAndFilters();
  renderBooks();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function onSearchInput() {
  activePage = 1;
  ensureSearchClearButton();
  if (currentDetail) {
    currentDetail = null;
    document.getElementById('productView').style.display = 'none';
    document.getElementById('collectionView').style.display = 'block';
  }
  renderNavAndFilters();
  renderBooks();
}

function onSortChange() {
  activeSort = document.getElementById('sortSelect').value;
  activePage = 1;
  renderBooks();
}

function goToPage(pageNum) {
  activePage = pageNum;
  renderBooks();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCoverHtml(item) {
  const imgs = getBookImages(item);
  if (imgs.length > 0) {
    return '<img class="book-cover-img" src="' + esc(imgs[0]) + '" alt="' + esc(bookTitle(item)) + '" loading="lazy" />';
  }
  return '<div class="book-cover-art" style="background:linear-gradient(145deg,' + (item.color || '#8c2d19') + ',#0f172a);">' +
    '<div style="font-size:1.5rem;opacity:0.65;">📖</div>' +
    '<div class="cover-art-title">' + esc(bookTitle(item)) + '</div>' +
    '<div class="cover-art-author">' + esc(bookAuthor(item)) + '</div>' +
  '</div>';
}

function getAllCatalogItems() {
  const combos = getAllCombos().map(function (c) {
    return Object.assign({}, c, { isCombo: true, condition: 'combo' });
  });
  return combos.concat(getBooksList());
}

function renderCardHtml(b) {
  const st = getStock(b);
  const isOut = st <= 0;
  const imgs = getBookImages(b);
  const saveAmt = (b.mrp && b.mrp > b.price) ? (b.mrp - b.price) : 0;
  const condBadge = '<span class="cond-badge ' + condBadgeClass(b.condition) + '">' + condLabel(b.condition) + '</span>';
  const photoBadge = imgs.length > 1 ? '<span class="photo-count-badge">📷 ' + imgs.length + '</span>' : '';
  const openArg = b.isCombo ? "openProductPage('combo','" + esc(b.id) + "')" : "openProductPage('book','" + esc(b.id) + "')";
  const catsMap = getCatsMap();
  const catNames = b.isCombo
    ? t('comboTag')
    : getBookCats(b).map(function (c) { return catsMap[c] || c; }).join(' • ');

  const authorParts = getAuthorParts(b);
  const authorLinksHtml = authorParts.map(function (p) {
    return '<button type="button" class="meta-link" data-term="' + escAttr(p.term) + '" onclick="event.stopPropagation(); searchByTerm(this.dataset.term)">' + esc(p.display) + '</button>';
  }).join(' | ');
  const yearText = b.year ? String(b.year).trim() : '';
  const authorMetaHtml = authorLinksHtml
    ? (authorLinksHtml + (yearText ? ' • ' + esc(yearText) : ''))
    : esc(yearText);

  const pubName = cleanEntityName(bookPublisher(b));
  const pubHtml = pubName
    ? '<div class="book-publisher">🏢 <button type="button" class="meta-link" data-term="' + escAttr(pubName) + '" onclick="event.stopPropagation(); searchByTerm(this.dataset.term)">' + esc(pubName) + '</button></div>'
    : '';

  return '<div class="book-card ' + (isOut ? 'out-of-stock' : '') + '">' +
    '<div class="book-cover-wrap" onclick="' + openArg + '">' +
      renderCoverHtml(b) + condBadge + photoBadge +
      (isOut
        ? '<div class="stock-overlay">' + t('outOfStockTag') + '</div>'
        : (saveAmt > 0 ? '<span class="off-badge">-' + Math.round((saveAmt / b.mrp) * 100) + '%</span>' : '')) +
    '</div>' +
    '<div class="book-info">' +
      '<span class="book-cat">' + esc(catNames) + '</span>' +
      '<div class="book-title" onclick="' + openArg + '">' + esc(bookTitle(b)) + '</div>' +
      (authorMetaHtml ? '<div class="book-author">' + authorMetaHtml + '</div>' : '') +
      pubHtml +
      '<div class="price-row">' +
        '<span class="price-now">Rs. ' + b.price + '</span>' +
        (saveAmt > 0 ? '<span class="price-mrp">Rs. ' + b.mrp + '</span><span class="save-pill">' + t('saveTag') + saveAmt + '</span>' : '') +
      '</div>' +
      (isOut
        ? '<button type="button" class="add-btn" disabled>' + t('outOfStockBtn') + '</button>' +
          '<a class="wa-order-btn" style="background:#d97706 !important;margin-top:6px;" target="_blank" rel="noopener" href="https://wa.me/' + getWaNumber() + '?text=' + encodeURIComponent('வணக்கம் ஆரா புத்தகங்கள்!\nபுத்தகம்: ' + bookTitle(b) + '\n\nஇந்தப் புத்தகம் மீண்டும் கிடைத்தால் எனக்குத் தகவல் தரவும்.') + '">📩 கிடைத்தால் சொல்ல</a>'
        : '<button type="button" class="add-btn" onclick="addToCart(\'' + esc(b.id) + '\', 1)">' + t('addToCart') + '</button>' +
          '<a class="wa-order-btn" target="_blank" rel="noopener" href="https://wa.me/' + getWaNumber() + '?text=' + encodeURIComponent('வணக்கம் ஆரா புத்தகங்கள்!\nபுத்தகம்: ' + bookTitle(b) + '\nவிலை: ₹' + b.price + '\n\nஇந்தப் புத்தகம் கிடைக்குமா?') + '">💬 WhatsApp-ல் ஆர்டர்</a>') +
    '</div>' +
  '</div>';
}

function renderShelfSection(title, items, onMoreAction) {
  if (!items || items.length === 0) return '';
  return '<section class="shelf-section">' +
    '<div class="shelf-header">' +
      '<h2 class="shelf-title">' + esc(title) + '</h2>' +
      '<button type="button" class="shelf-more-btn" onclick="' + onMoreAction + '">' + esc(t('viewAll')) + '</button>' +
    '</div>' +
    '<div class="book-grid">' + items.map(renderCardHtml).join('') + '</div>' +
  '</section>';
}

function renderHomeShelves(catalog) {
  const shelvesEl = document.getElementById('homeShelves');
  if (!shelvesEl) return;

  const combos = catalog.filter(function (b) { return b.condition === 'combo'; }).slice(0, 4);
  const newBooks = catalog.filter(function (b) { return b.condition === 'new' && getStock(b) > 0; }).slice(0, 4);
  const vintageBooks = catalog.filter(function (b) { return b.condition === 'vintage' && getStock(b) > 0; }).slice(0, 4);
  const oldBooks = catalog.filter(function (b) { return b.condition === 'old' && getStock(b) > 0; }).slice(0, 4);
  const allSample = catalog.filter(function (b) { return !b.isCombo; }).slice(0, 4);

  const html = [
    renderShelfSection(t('shelfCombo'), combos, "setCond('combo')"),
    renderShelfSection(t('shelfNew'), newBooks, "setCond('new')"),
    renderShelfSection(t('shelfVintage'), vintageBooks, "setCond('vintage')"),
    renderShelfSection(t('shelfOld'), oldBooks, "setCond('old')"),
    renderShelfSection(t('shelfAll') + ' (' + catalog.length + ')', allSample, "setCond('all')")
  ].filter(Boolean).join('');

  shelvesEl.innerHTML = html;
}

function renderPagination(totalItems, totalPages) {
  const bar = document.getElementById('paginationBar');
  if (!bar) return;
  if (totalPages <= 1) {
    bar.innerHTML = '';
    return;
  }

  let html = '<button type="button" class="page-btn" ' + (activePage <= 1 ? 'disabled' : 'onclick="goToPage(' + (activePage - 1) + ')"') + '>←</button>';
  for (let i = 1; i <= totalPages; i++) {
    html += '<button type="button" class="page-btn ' + (i === activePage ? 'active' : '') + '" onclick="goToPage(' + i + ')">' + i + '</button>';
  }
  html += '<button type="button" class="page-btn" ' + (activePage >= totalPages ? 'disabled' : 'onclick="goToPage(' + (activePage + 1) + ')"') + '>→</button>';
  bar.innerHTML = html;
}

function renderBooks() {
  const searchEl = document.getElementById('searchInput');
  const q = searchEl ? searchEl.value.trim() : '';
  const normQ = normalizeSearchText(q);
  const compactQ = compactSearchText(q);
  const catalog = getAllCatalogItems();

  const shelvesEl = document.getElementById('homeShelves');
  const headerEl = document.getElementById('collectionHeader');
  const grid = document.getElementById('bookGrid');
  const paginationEl = document.getElementById('paginationBar');
  if (!grid) return;

  const isHomeMode = activeCond === 'all' && activeCat === 'all' && !normQ && !showAllBooks;

  if (isHomeMode && shelvesEl) {
    renderHomeShelves(catalog);
    shelvesEl.style.display = 'grid';
    if (headerEl) headerEl.style.display = 'none';
    grid.style.display = 'none';
    if (paginationEl) paginationEl.innerHTML = '';
    return;
  }

  if (shelvesEl) shelvesEl.style.display = 'none';
  if (headerEl) headerEl.style.display = 'flex';
  grid.style.display = 'grid';

  let list = catalog.filter(function (b) {
    const mc = activeCond === 'all' || b.condition === activeCond;
    const itemCats = getBookCats(b);
    const mcat = activeCat === 'all' || itemCats.indexOf(activeCat) !== -1 || (b.isCombo && activeCond === 'combo');
    const mq = !normQ ||
      textMatchesQuery(b.titleTa, normQ, compactQ) ||
      textMatchesQuery(b.titleEn, normQ, compactQ) ||
      textMatchesQuery(b.authorTa, normQ, compactQ) ||
      textMatchesQuery(b.authorEn, normQ, compactQ) ||
      textMatchesQuery(b.translatorTa, normQ, compactQ) ||
      textMatchesQuery(b.translatorEn, normQ, compactQ) ||
      textMatchesQuery(b.publisherTa, normQ, compactQ) ||
      textMatchesQuery(b.publisherEn, normQ, compactQ) ||
      textMatchesQuery(bookPublisher(b), normQ, compactQ) ||
      textMatchesQuery(b.descTa, normQ, compactQ) ||
      textMatchesQuery(b.descEn, normQ, compactQ) ||
      textMatchesQuery(b.code, normQ, compactQ) ||
      textMatchesQuery(b.isbn, normQ, compactQ) ||
      textMatchesQuery(b.year, normQ, compactQ);
    return mc && mcat && mq;
  });

  if (activeSort === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
  else if (activeSort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
  else if (activeSort === 'alpha-asc') list.sort(function (a, b) { return bookTitle(a).localeCompare(bookTitle(b)); });
  else if (activeSort === 'newest') list.sort(function (a, b) { return String(b.id).localeCompare(String(a.id)); });

  setText('resultsCount', list.length + ' ' + t('results'));

  if (list.length === 0) {
    grid.innerHTML = '<div class="empty-box">' + t('noBooks') + '</div>';
    if (paginationEl) paginationEl.innerHTML = '';
    return;
  }

  const totalPages = Math.ceil(list.length / ITEMS_PER_PAGE);
  if (activePage > totalPages) activePage = totalPages;
  if (activePage < 1) activePage = 1;
  const startIdx = (activePage - 1) * ITEMS_PER_PAGE;
  const pageItems = list.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  grid.innerHTML = pageItems.map(renderCardHtml).join('');
  renderPagination(list.length, totalPages);
}

function openProductPage(type, id, pushState) {
  const item = getItem(id);
  if (!item) {
    navigateHome(false);
    return;
  }
  if (pushState !== false) {
    const param = type === 'combo' ? ('?combo=' + encodeURIComponent(id)) : ('?book=' + encodeURIComponent(id));
    history.pushState({ type: type, id: id }, '', window.location.pathname + param);
  }
  renderProductDetail(item, 0);
}

function renderProductDetail(item, startImgIdx) {
  const gallery = getBookImages(item);
  currentDetail = { item: item, gallery: gallery, galleryIdx: startImgIdx || 0, qty: 1 };

  document.getElementById('collectionView').style.display = 'none';
  document.getElementById('productView').style.display = 'block';
  renderNavAndFilters();

  const st = getStock(item);
  const isOut = st <= 0;
  const saveAmt = (item.mrp && item.mrp > item.price) ? (item.mrp - item.price) : 0;

  document.getElementById('productBreadcrumb').innerHTML =
    '<span class="crumb-link" onclick="navigateHome()">' + t('navHome') + '</span> › ' +
    '<span>' + esc(bookTitle(item)) + '</span>';

  let mainVisualHtml = '';
  if (gallery.length > 0) {
    mainVisualHtml = '<img id="detailMainImg" src="' + esc(gallery[currentDetail.galleryIdx]) + '" alt="' + esc(bookTitle(item)) + '" />';
  } else {
    mainVisualHtml = '<div class="book-cover-art" style="background:linear-gradient(145deg,' + (item.color || '#8c2d19') + ',#0f172a);">' +
      '<div style="font-size:2rem;opacity:0.65;">📖</div>' +
      '<div class="cover-art-title" style="font-size:1.3rem;">' + esc(bookTitle(item)) + '</div>' +
      '<div class="cover-art-author">' + esc(bookAuthor(item)) + '</div>' +
    '</div>';
  }

  const arrowsHtml = gallery.length > 1
    ? '<button type="button" class="gallery-arrow gallery-prev" onclick="stepGalleryImage(-1)">‹</button>' +
      '<button type="button" class="gallery-arrow gallery-next" onclick="stepGalleryImage(1)">›</button>'
    : '';

  const thumbsHtml = gallery.length > 1
    ? '<div class="gallery-thumbs" id="galleryThumbs">' +
        gallery.map(function (src, i) {
          return '<button type="button" class="thumb-btn ' + (i === currentDetail.galleryIdx ? 'active' : '') + '" onclick="selectGalleryImage(' + i + ')">' +
            '<img src="' + esc(src) + '" alt="Photo ' + (i + 1) + '" />' +
          '</button>';
        }).join('') +
      '</div>'
    : '';

  const stockHtml = isOut
    ? '<div class="stock-out">' + t('outOfStockBtn') + '</div>'
    : (st <= 5
      ? '<div class="stock-urgency">' + t('lowStock').replace('{n}', st) + '</div>'
      : '<div class="stock-ok">' + t('inStock').replace('{n}', st) + '</div>');

  let includedHtml = '';
  if (item.isCombo && Array.isArray(item.bookIds) && item.bookIds.length > 0) {
    const books = getBooksList();
    includedHtml = '<div class="combo-included-box"><h4>' + t('includedBooksTitle') + ' (' + item.bookIds.length + ')</h4>' +
      item.bookIds.map(function (bid) {
        const sub = books.find(function (x) { return x.id === bid; });
        if (!sub) return '';
        const imgs = getBookImages(sub);
        const thumb = imgs.length > 0 ? '<img class="combo-book-thumb" src="' + esc(imgs[0]) + '" alt="" />' : '<div class="combo-book-thumb" style="display:flex;align-items:center;justify-content:center;">📖</div>';
        return '<div class="combo-book-item" onclick="openProductPage(\'book\',\'' + esc(sub.id) + '\')">' +
          thumb +
          '<div style="flex:1;min-width:0;">' +
            '<div style="font-weight:700;font-size:0.88rem;">' + esc(bookTitle(sub)) + '</div>' +
            '<div style="font-size:0.76rem;color:#6b7280;">' + esc(bookAuthor(sub)) + ' • Rs. ' + sub.price + '</div>' +
          '</div>' +
        '</div>';
      }).join('') +
    '</div>';
  }

  const catsMap = getCatsMap();
  const catTagsHtml = !item.isCombo
    ? getBookCats(item).map(function (c) {
        return '<span onclick="filterByCategory(\'' + esc(c) + '\')" style="font-size:0.76rem;color:#0f766e;background:#f0fdfa;border:1px solid #99f6e4;padding:3px 9px;border-radius:99px;font-weight:700;cursor:pointer;">' + esc(catsMap[c] || c) + '</span>';
      }).join('')
    : '';

  const authorParts = getAuthorParts(item);
  const authorDetailHtml = authorParts.length > 0
    ? '<div class="detail-author" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
        authorParts.map(function (p) {
          return '<button type="button" class="detail-meta-pill" data-term="' + escAttr(p.term) + '" onclick="searchByTerm(this.dataset.term)">✍️ ' + esc(p.display) + '</button>';
        }).join('') +
      '</div>'
    : '';

  const translatorName = cleanEntityName(bookTranslator(item));
  const publisherName = cleanEntityName(bookPublisher(item));
  const pubYear = item.year ? String(item.year).trim() : '';
  let metaDetailsHtml = '';
  if (translatorName || publisherName || pubYear) {
    metaDetailsHtml = '<div style="display:flex;flex-wrap:wrap;gap:8px;font-size:0.86rem;color:#475569;background:#f8fafc;padding:10px 12px;border-radius:8px;border:1px solid #e5e7eb;">' +
      (translatorName ? '<button type="button" class="detail-meta-pill" data-term="' + escAttr(translatorName) + '" onclick="searchByTerm(this.dataset.term)">🌐 <strong>' + t('translatorLabel') + '</strong> ' + esc(translatorName) + '</button>' : '') +
      (publisherName ? '<button type="button" class="detail-meta-pill" data-term="' + escAttr(publisherName) + '" onclick="searchByTerm(this.dataset.term)">🏢 <strong>' + t('publisherLabel') + '</strong> ' + esc(publisherName) + '</button>' : '') +
      (pubYear ? '<button type="button" class="detail-meta-pill" data-term="' + escAttr(pubYear) + '" onclick="searchByTerm(this.dataset.term)">📅 <strong>' + t('yearLabel') + '</strong> ' + esc(pubYear) + '</button>' : '') +
    '</div>';
  }

  document.getElementById('productMainContent').innerHTML =
    '<div class="gallery-box">' +
      '<div class="gallery-main">' + mainVisualHtml + arrowsHtml + '</div>' +
      thumbsHtml +
    '</div>' +
    '<div class="product-details">' +
      '<div class="detail-badges">' +
        '<span class="detail-badge ' + condBadgeClass(item.condition) + '">' + condLabel(item.condition) + '</span>' +
        catTagsHtml +
      '</div>' +
      '<h1 class="detail-title">' + esc(bookTitle(item)) + '</h1>' +
      authorDetailHtml +
      metaDetailsHtml +
      '<div class="detail-price-box">' +
        '<span class="detail-price-now">Rs. ' + item.price + '.00</span>' +
        (saveAmt > 0 ? '<span class="detail-price-mrp">Rs. ' + item.mrp + '.00</span><span class="detail-save">' + t('saveTag') + saveAmt + '</span>' : '') +
      '</div>' +
      '<div class="shipping-note">' + t('shippingNote') + '</div>' +
      (bookCondNote(item) ? '<div style="font-size:0.86rem;color:#b45309;font-weight:600;">📌 ' + esc(bookCondNote(item)) + '</div>' : '') +
      stockHtml +
      (!isOut ?
        '<div class="detail-qty-row">' +
          '<span style="font-size:0.88rem;font-weight:600;">' + t('qtyLabel') + '</span>' +
          '<div class="detail-qty-box">' +
            '<button type="button" onclick="changeDetailQty(-1)">-</button>' +
            '<span id="detailQtyVal">1</span>' +
            '<button type="button" onclick="changeDetailQty(1)">+</button>' +
          '</div>' +
        '</div>' : '') +
      '<div class="detail-actions">' +
        '<button type="button" class="btn-add-primary" ' + (isOut ? 'disabled' : 'onclick="addDetailToCart()"') + '>' + (isOut ? t('outOfStockBtn') : t('addToCart')) + '</button>' +
        '<button type="button" class="btn-buy-now" ' + (isOut ? 'disabled' : 'onclick="buyNowDetail()"') + '>' + (isOut ? t('outOfStockBtn') : t('buyNow')) + '</button>' +
      '</div>' +
      (!isOut
        ? '<a class="wa-order-btn" style="font-size:0.95rem !important;padding:11px 16px !important;margin-top:8px;" target="_blank" rel="noopener" href="https://wa.me/' + getWaNumber() + '?text=' + encodeURIComponent('வணக்கம் ஆரா புத்தகங்கள்!\nபுத்தகம்: ' + bookTitle(item) + '\nவிலை: ₹' + item.price + '\nலிங்க்: ' + window.location.href + '\n\nஇந்தப் புத்தகம் கிடைக்குமா?') + '">💬 WhatsApp-ல் நேரடியாக ஆர்டர் செய்ய</a>'
        : '<a class="wa-order-btn" style="background:#d97706 !important;font-size:0.95rem !important;padding:11px 16px !important;margin-top:8px;" target="_blank" rel="noopener" href="https://wa.me/' + getWaNumber() + '?text=' + encodeURIComponent('வணக்கம் ஆரா புத்தகங்கள்!\nபுத்தகம்: ' + bookTitle(item) + '\nலிங்க்: ' + window.location.href + '\n\nஇந்தப் புத்தகம் மீண்டும் கிடைத்தால் எனக்குத் தகவல் தரவும்.') + '">📩 கிடைத்தால் தகவல் தரவும்</a>') +
      includedHtml +
      (bookDesc(item) ? '<div class="detail-desc">' + esc(bookDesc(item)) + '</div>' : '') +
      '<div class="share-row">' +
        '<button type="button" class="btn-share" onclick="copyCurrentLink()">' + t('copyLink') + '</button>' +
        '<button type="button" class="btn-share" onclick="shareOnWhatsApp()">' + t('shareWa') + '</button>' +
        '<button type="button" class="btn-share" onclick="shareOnFacebook()">' + t('shareFb') + '</button>' +
      '</div>' +
    '</div>';

  renderRecommendations(item);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectGalleryImage(idx) {
  if (!currentDetail || !currentDetail.gallery[idx]) return;
  currentDetail.galleryIdx = idx;
  const img = document.getElementById('detailMainImg');
  if (img) img.src = currentDetail.gallery[idx];
  const thumbs = document.querySelectorAll('#galleryThumbs .thumb-btn');
  thumbs.forEach(function (el, i) {
    el.classList.toggle('active', i === idx);
  });
}

function stepGalleryImage(delta) {
  if (!currentDetail || currentDetail.gallery.length < 2) return;
  const len = currentDetail.gallery.length;
  const next = (currentDetail.galleryIdx + delta + len) % len;
  selectGalleryImage(next);
}

function changeDetailQty(delta) {
  if (!currentDetail) return;
  const maxSt = getStock(currentDetail.item);
  const next = currentDetail.qty + delta;
  if (next < 1) return;
  if (next > maxSt) {
    showToast(t('stockLimitToast').replace('{n}', maxSt));
    return;
  }
  currentDetail.qty = next;
  setText('detailQtyVal', next);
}

function addDetailToCart() {
  if (!currentDetail) return;
  addToCart(currentDetail.item.id, currentDetail.qty);
}

function buyNowDetail() {
  if (!currentDetail) return;
  if (addToCart(currentDetail.item.id, currentDetail.qty, true)) {
    openCart();
  }
}

function renderRecommendations(currentItem) {
  const excludeId = currentItem.id;
  const curCats = getBookCats(currentItem);
  const recs = getAllCatalogItems().filter(function (x) {
    return x.id !== excludeId && getStock(x) > 0;
  }).sort(function (a, b) {
    const aMatch = getBookCats(a).some(function (c) { return curCats.indexOf(c) !== -1; }) ? 1 : 0;
    const bMatch = getBookCats(b).some(function (c) { return curCats.indexOf(c) !== -1; }) ? 1 : 0;
    return bMatch - aMatch;
  }).slice(0, 4);

  const sec = document.getElementById('recommendSection');
  if (!sec) return;
  if (recs.length === 0) {
    sec.style.display = 'none';
    return;
  }
  sec.style.display = 'block';
  document.getElementById('recommendGrid').innerHTML = recs.map(renderCardHtml).join('');
}

function copyCurrentLink() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href).then(function () {
      showToast(t('linkCopied'));
    });
  }
}

function shareOnWhatsApp() {
  if (!currentDetail) return;
  const text = bookTitle(currentDetail.item) + ' - Rs. ' + currentDetail.item.price + '\n' + window.location.href;
  window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
}

function shareOnFacebook() {
  window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(window.location.href), '_blank', 'noopener');
}

function addToCart(id, qtyToAdd, silent) {
  const item = getItem(id);
  if (!item) return false;
  const st = getStock(item);
  if (st <= 0) { showToast(t('outOfStockBtn')); return false; }
  const cur = cart[id] || 0;
  const addQty = qtyToAdd || 1;
  if (cur + addQty > st) {
    showToast(t('stockLimitToast').replace('{n}', st));
    return false;
  }
  cart[id] = cur + addQty;
  saveCart();
  if (!silent) showToast(t('addedToast'));
  return true;
}

function changeQty(id, delta) {
  const item = getItem(id);
  const st = item ? getStock(item) : 0;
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
    const item = getItem(id);
    const st = item ? getStock(item) : 0;
    if (st <= 0) { delete cart[id]; changed = true; }
    else if (cart[id] > st) { cart[id] = st; changed = true; }
  });
  if (changed) saveCart();
}

function updateCartBadge() {
  const totalQty = Object.values(cart).reduce(function (s, q) { return s + q; }, 0);
  setText('cartCount', totalQty);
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
  const cfg = getStoreCfg();
  let subtotal = 0, mrpTotal = 0;
  Object.entries(cart).forEach(function (e) {
    const item = getItem(e[0]);
    if (!item || getStock(item) <= 0) return;
    const qty = Math.min(e[1], getStock(item));
    subtotal += item.price * qty;
    mrpTotal += (item.mrp || item.price) * qty;
  });
  const freeAbove = Number(cfg.freeShippingAbove) || 0;
  const shipFee = Number(cfg.shippingFee) || 0;
  const delivery = subtotal === 0 ? 0 : ((freeAbove > 0 && subtotal >= freeAbove) ? 0 : shipFee);
  return { subtotal: subtotal, mrpTotal: mrpTotal, savings: Math.max(0, mrpTotal - subtotal), delivery: delivery, total: subtotal + delivery };
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const summaryEl = document.getElementById('cartSummary');
  if (!itemsEl || !footerEl || !summaryEl) return;

  const entries = Object.entries(cart).filter(function (e) {
    const item = getItem(e[0]);
    return item && getStock(item) > 0;
  });

  if (entries.length === 0) {
    itemsEl.innerHTML = '<div class="empty-box">' + t('cartEmpty') + '</div>';
    footerEl.style.display = 'none';
    return;
  }

  footerEl.style.display = 'block';
  itemsEl.innerHTML = entries.map(function (e) {
    const item = getItem(e[0]);
    const qty = Math.min(e[1], getStock(item));
    return '<div class="cart-item">' +
      '<div>' +
        '<div style="font-weight:700;font-size:0.9rem;">' + esc(bookTitle(item)) + '</div>' +
        '<div style="font-size:0.78rem;color:#64748b;">' + condLabel(item.condition) + ' • ₹' + item.price + '</div>' +
      '</div>' +
      '<div class="qty-box">' +
        '<button type="button" class="qty-btn" onclick="changeQty(\'' + esc(item.id) + '\', -1)">-</button>' +
        '<strong>' + qty + '</strong>' +
        '<button type="button" class="qty-btn" onclick="changeQty(\'' + esc(item.id) + '\', 1)">+</button>' +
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
  const cfg = getStoreCfg();
  const payEl = document.getElementById('custPay');
  const pay = payEl ? payEl.value : '';
  const upiBox = document.getElementById('upiBox');
  const ssNotice = document.getElementById('upiScreenshotNotice');
  const c = calcCartTotals();

  if (pay === 'GPay / UPI' && c.total > 0 && cfg.upiId) {
    const upiUri = 'upi://pay?pa=' + encodeURIComponent(cfg.upiId) +
      '&pn=' + encodeURIComponent(cfg.upiName || 'Aara Books') +
      '&am=' + c.total + '&cu=INR&tn=' + encodeURIComponent('Aara Books Order');
    const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent(upiUri);

    upiBox.style.display = 'grid';
    if (ssNotice) ssNotice.style.display = 'block';
    upiBox.innerHTML =
      '<div style="font-size:0.8rem;font-weight:600;color:#0f766e;">' + t('upiScan') + '</div>' +
      '<img class="upi-qr" src="' + qrUrl + '" alt="UPI QR Code" onerror="this.style.display=\'none\'" />' +
      '<div class="upi-id-row">' +
        '<span>UPI ID: <strong>' + esc(cfg.upiId) + '</strong></span>' +
        '<button type="button" class="btn-copy-upi" onclick="copyUpiId()">' + t('upiCopy') + '</button>' +
      '</div>' +
      '<a class="btn-upi-pay" href="' + upiUri + '">' + t('upiPayBtn').replace('{amt}', c.total) + '</a>';
  } else {
    upiBox.style.display = 'none';
    if (ssNotice) ssNotice.style.display = 'none';
  }
}

function copyUpiId() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(getStoreCfg().upiId).then(function () { showToast(t('upiCopied')); });
  }
}

function submitWhatsAppOrder(e) {
  e.preventDefault();
  syncCartWithStock();
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const addr = document.getElementById('custAddress').value.trim();
  const pay = document.getElementById('custPay').value;
  const books = getBooksList();

  const lines = [];
  Object.entries(cart).forEach(function (entry, idx) {
    const item = getItem(entry[0]);
    if (!item || getStock(item) <= 0) return;
    const qty = Math.min(entry[1], getStock(item));
    const cond = condLabel(item.condition);
    let line = (idx + 1) + '. ' + bookTitle(item) + ' [' + cond + '] x ' + qty + ' = ₹' + (item.price * qty);
    if (item.isCombo && Array.isArray(item.bookIds) && item.bookIds.length > 0) {
      const subTitles = item.bookIds.map(function (bid) {
        const sub = books.find(function (x) { return x.id === bid; });
        return sub ? bookTitle(sub) : bid;
      });
      line += '\n   ↳ (' + subTitles.join(' + ') + ')';
    }
    lines.push(line);
  });

  if (lines.length === 0) return;
  const c = calcCartTotals();

  const ssLine = (pay === 'GPay / UPI')
    ? '\n*📸 Payment Screenshot:* (WhatsApp-ல் Share செய்கிறேன்)'
    : '';

  const msg =
    '📚 *' + t('brandName') + ' - New Order*\n\n' +
    lines.join('\n') + '\n\n' +
    '*' + t('delivery') + ':* ' + (c.delivery === 0 ? t('free') : '₹' + c.delivery) + '\n' +
    '*' + t('total') + ':* ₹' + c.total + '\n' +
    '*Payment:* ' + pay + ssLine + '\n\n' +
    '👤 *Name:* ' + name + '\n' +
    '📞 *Phone:* ' + phone + '\n' +
    '📍 *Address:* ' + addr;

  const waUrl = 'https://wa.me/' + getWaNumber() + '?text=' + encodeURIComponent(msg);
  const win = window.open(waUrl, '_blank', 'noopener');
  if (!win) window.location.href = waUrl;
}

function openSellOldBooks() {
  window.open('https://wa.me/' + getWaNumber() + '?text=' + encodeURIComponent(t('sellMsg')), '_blank', 'noopener');
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
}

function handleRouteFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const bookId = params.get('book');
  const comboId = params.get('combo');
  const bundleIds = params.get('bundle');
  const filter = params.get('filter');
  const catParam = params.get('cat');
  const allParam = params.get('all');
  const qParam = params.get('q');
  const books = getBooksList();

  if (bundleIds) {
    const ids = bundleIds.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
    const validBooks = ids.map(function (id) { return books.find(function (b) { return b.id === id; }); }).filter(Boolean);
    if (validBooks.length > 0) {
      const sumPrice = validBooks.reduce(function (s, b) { return s + b.price; }, 0);
      const sumMrp = validBooks.reduce(function (s, b) { return s + (b.mrp || b.price); }, 0);
      const price = Number(params.get('p')) || sumPrice;
      const mrp = Number(params.get('m')) || Math.max(sumMrp, price);
      const titleTa = params.get('t') || validBooks.map(function (b) { return b.titleTa; }).join(' + ');
      const titleEn = params.get('te') || params.get('t') || validBooks.map(function (b) { return b.titleEn; }).join(' + ');
      const descTa = params.get('d') || '';
      const key = 'bundle_' + ids.join('_') + '_' + price;

      const bundleObj = {
        id: key,
        isCombo: true,
        isRuntimeBundle: true,
        condition: 'combo',
        category: 'combo',
        bookIds: validBooks.map(function (b) { return b.id; }),
        titleTa: titleTa,
        titleEn: titleEn,
        authorTa: validBooks.length + ' புத்தகங்கள் காம்போ',
        authorEn: validBooks.length + ' Books Combo Pack',
        price: price,
        mrp: mrp,
        descTa: descTa,
        descEn: descTa
      };
      runtimeBundles[key] = bundleObj;
      saveBundles();
      renderProductDetail(bundleObj, 0);
      return;
    }
  }

  if (comboId && getItem(comboId)) {
    openProductPage('combo', comboId, false);
    return;
  }

  if (bookId && getItem(bookId)) {
    openProductPage('book', bookId, false);
    return;
  }

  const catsMap = getCatsMap();
  currentDetail = null;
  activeCond = (filter && ['new', 'old', 'vintage', 'combo'].indexOf(filter) !== -1) ? filter : 'all';
  activeCat = (catParam && catsMap[catParam]) ? catParam : 'all';
  activePage = 1;
  const searchEl = document.getElementById('searchInput');
  if (searchEl) searchEl.value = qParam || '';
  showAllBooks = (allParam === '1') || Boolean(qParam);
  document.getElementById('productView').style.display = 'none';
  document.getElementById('collectionView').style.display = 'block';
  renderNavAndFilters();
  renderBooks();
}

window.addEventListener('popstate', handleRouteFromUrl);

try {
  syncCartWithStock();
  applyLang();
  updateCartBadge();
  handleRouteFromUrl();
} catch (err) {
  const grid = document.getElementById('bookGrid');
  if (grid) {
    grid.innerHTML = '<div class="empty-box" style="color:#dc2626;">Error loading store: ' + esc(err.message) + '</div>';
  }
}