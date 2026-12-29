const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SITE_URL = 'https://sasiaara.github.io/aara.books';
const BOOKS_DIR = path.join(__dirname, 'books');

const booksJsContent = fs.readFileSync(path.join(__dirname, 'books.js'), 'utf8');
const context = {};
vm.createContext(context);
vm.runInContext(booksJsContent + '\nthis.BOOKS = typeof BOOKS !== "undefined" ? BOOKS : [];', context);

const books = context.BOOKS;
if (!Array.isArray(books) || books.length === 0) {
  console.error('books.js கோப்பில் BOOKS தரவு கிடைக்கவில்லை.');
  process.exit(1);
}

if (!fs.existsSync(BOOKS_DIR)) {
  fs.mkdirSync(BOOKS_DIR, { recursive: true });
}

function makeSlug(book) {
  const raw = String(book.titleEn || book.id || 'book')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${raw}-${book.id}`.replace(/-+/g, '-');
}

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const sitemapUrls = [`${SITE_URL}/`];

books.forEach((book) => {
  const slug = makeSlug(book);
  const fileName = `${slug}.html`;
  const pageUrl = `${SITE_URL}/books/${fileName}`;
  sitemapUrls.push(pageUrl);

  const titleTa = book.titleTa || book.titleEn || 'புத்தகம்';
  const titleEn = book.titleEn || '';
  const authorTa = book.authorTa || book.authorEn || '';
  const authorEn = book.authorEn || '';
  const price = book.price || '';
  const mrp = book.mrp || '';
  const condition = book.condNoteTa || book.condition || '';
  const desc = book.descTa || `${titleTa} ${titleEn ? '(' + titleEn + ')' : ''} - ${authorTa}. ஆரா தமிழ் புத்தகங்கள் (AaRa Books) தளத்தில் கிடைக்கிறது. விலை: ₹${price}.`;

  let imageUrl = book.image || book.img || `${SITE_URL}/logo.png`;
  if (imageUrl && !imageUrl.startsWith('http')) {
    imageUrl = `${SITE_URL}/${imageUrl.replace(/^\/+/, '')}`;
  }

  const inStock = (book.stock === undefined || book.stock === true || Number(book.stock) > 0);
  const availabilityUrl = inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock';

  const schema = {
    "@context": "https://schema.org",
    "@type": "Book",
    "name": titleTa,
    "alternateName": titleEn || undefined,
    "author": authorTa ? { "@type": "Person", "name": authorTa } : undefined,
    "isbn": book.isbn || undefined,
    "datePublished": book.year ? String(book.year) : undefined,
    "image": imageUrl,
    "description": desc,
    "url": pageUrl,
    "offers": {
      "@type": "Offer",
      "url": pageUrl,
      "priceCurrency": "INR",
      "price": String(price),
      "availability": availabilityUrl,
      "seller": { "@type": "Organization", "name": "AaRa Books (ஆரா தமிழ் புத்தகங்கள்)" }
    }
  };

  const html = `<!DOCTYPE html>
<html lang="ta">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(titleTa)}${titleEn ? ' | ' + esc(titleEn) : ''} - ஆரா தமிழ் புத்தகங்கள்</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${pageUrl}">
  <meta property="og:title" content="${esc(titleTa)} — ₹${esc(price)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${esc(imageUrl)}">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:type" content="product">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 16px; background: #faf8f5; color: #222; }
    .card { max-width: 720px; margin: 20px auto; background: #fff; border-radius: 12px; padding: 20px; box-shadow: 0 2px 12px rgba(0,0,0,0.08); }
    .back { display: inline-block; margin-bottom: 16px; color: #6b4226; text-decoration: none; font-weight: 600; }
    .grid { display: flex; flex-wrap: wrap; gap: 20px; }
    .cover { width: 220px; max-width: 100%; border-radius: 8px; object-fit: cover; border: 1px solid #eee; }
    .info { flex: 1; min-width: 240px; }
    h1 { margin: 0 0 6px; font-size: 1.5rem; color: #1a1a1a; }
    .en-title { margin: 0 0 12px; color: #555; font-size: 1rem; }
    .price { font-size: 1.4rem; font-weight: bold; color: #1b5e20; margin: 12px 0; }
    .mrp { text-decoration: line-through; color: #888; font-size: 1rem; margin-left: 8px; font-weight: normal; }
    .meta { list-style: none; padding: 0; margin: 12px 0; line-height: 1.7; }
    .btn { display: inline-block; background: #25d366; color: #fff; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 10px; }
    .note { background: #fff8e1; padding: 10px 12px; border-radius: 6px; font-size: 0.92rem; margin-top: 12px; }
  </style>
</head>
<body>
  <div class="card">
    <a class="back" href="${SITE_URL}/">← அனைத்து புத்தகங்களையும் காண</a>
    <div class="grid">
      <img class="cover" src="${esc(imageUrl)}" alt="${esc(titleTa)} - ஆரா தமிழ் புத்தகங்கள்">
      <div class="info">
        <h1>${esc(titleTa)}</h1>
        ${titleEn ? `<p class="en-title">${esc(titleEn)}</p>` : ''}
        <div class="price">₹${esc(price)} ${mrp && mrp != price ? `<span class="mrp">₹${esc(mrp)}</span>` : ''}</div>
        <ul class="meta">
          ${authorTa ? `<li><strong>ஆசிரியர்:</strong> ${esc(authorTa)} ${authorEn && authorEn !== authorTa ? `(${esc(authorEn)})` : ''}</li>` : ''}
          ${book.translatorTa ? `<li><strong>மொழிபெயர்ப்பு:</strong> ${esc(book.translatorTa)}</li>` : ''}
          ${book.year ? `<li><strong>ஆண்டு:</strong> ${esc(book.year)}</li>` : ''}
          ${book.isbn ? `<li><strong>ISBN:</strong> ${esc(book.isbn)}</li>` : ''}
          ${book.category ? `<li><strong>வகை:</strong> ${esc(book.category)}</li>` : ''}
          <li><strong>நிலை:</strong> ${inStock ? 'கையிருப்பில் உள்ளது' : 'விற்றுவிட்டது'}</li>
        </ul>
        ${condition ? `<div class="note"><strong>புத்தக நிலை:</strong> ${esc(condition)}</div>` : ''}
        ${book.descTa ? `<p>${esc(book.descTa)}</p>` : ''}
        ${inStock ? `<a class="btn" href="${SITE_URL}/">ஆரா புக்ஸ் தளத்தில் ஆர்டர் செய்ய</a>` : ''}
      </div>
    </div>
  </div>
</body>
</html>`;

  fs.writeFileSync(path.join(BOOKS_DIR, fileName), html, 'utf8');
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((url) => `  <url>\n    <loc>${esc(url)}</loc>\n  </url>`).join('\n')}
</urlset>`;

fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), sitemap, 'utf8');
console.log(`வெற்றி! ${books.length} புத்தகப் பக்கங்கள் 'books/' கோப்புறையிலும், sitemap.xml கோப்பும் உருவாக்கப்பட்டன.`);
