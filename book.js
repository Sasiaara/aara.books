// உங்கள் கடையின் அமைப்புகள் (Settings)
const STORE_CONFIG = {
  whatsappNumber: '919876543210', // 👈 91 உடன் உங்கள் 10 இலக்க WhatsApp எண்
  upiId: 'yourname@okicici',      // 👈 உங்கள் GPay / PhonePe UPI ID
  upiName: 'Aara Books',          // 👈 UPI-ல் காட்டும் பெயர்
  freeShippingAbove: 499,
  shippingFee: 40
};

// புத்தகங்களின் பட்டியல் (இதை admin.html மூலமாகவும் எளிதாக உருவாக்கலாம்)
const BOOKS = [
  {
    id: 'b1',
    condition: 'new',
    category: 'novel',
    titleTa: 'பொன்னியின் செல்வன் (முழு தொகுப்பு)',
    titleEn: 'Ponniyin Selvan (Complete Set)',
    authorTa: 'கல்கி',
    authorEn: 'Kalki',
    price: 750,
    mrp: 950,
    condNoteTa: 'புதிய பதிப்பு • கெட்டி அட்டை',
    condNoteEn: 'Brand New • Hardcover Edition',
    descTa: 'தமிழ் வரலாற்றுப் புதினங்களில் தலைசிறந்த கல்கியின் 5 பாகங்கள் கொண்ட முழுத் தொகுப்பு.',
    descEn: 'Kalki’s timeless Tamil historical fiction complete 5-volume collector set.',
    color: '#7c2d12',
    image: ''
  },
  {
    id: 'b2',
    condition: 'old',
    category: 'novel',
    titleTa: 'பார்த்திபன் கனவு (பழைய பதிப்பு)',
    titleEn: 'Parthiban Kanavu (Used Copy)',
    authorTa: 'கல்கி',
    authorEn: 'Kalki',
    price: 120,
    mrp: 240,
    condNoteTa: 'நல்ல நிலை • பக்கங்கள் கிழியவில்லை',
    condNoteEn: 'Good Condition • Clean Pages',
    descTa: 'பல்லவ மன்னன் நரசிம்மவர்மன் காலத்து அழகிய வரலாற்று நாவல். மிகச் சுத்தமான பழைய பிரதி.',
    descEn: 'Classic historical novel in very good pre-owned condition with intact binding.',
    color: '#92400e',
    image: ''
  },
  {
    id: 'b3',
    condition: 'new',
    category: 'selfhelp',
    titleTa: 'அணு அளவு பழக்கங்கள் (Atomic Habits)',
    titleEn: 'Atomic Habits (Tamil / English)',
    authorTa: 'ஜேம்ஸ் கிளியர்',
    authorEn: 'James Clear',
    price: 290,
    mrp: 399,
    condNoteTa: 'புதிய புத்தகம்',
    condNoteEn: 'Brand New Paperback',
    descTa: 'சிறிய தினசரி பழக்கங்கள் மூலம் வாழ்க்கையில் பெரிய மாற்றங்களை உருவாக்கும் வழிகாட்டி.',
    descEn: 'An easy & proven way to build good habits and break bad ones.',
    color: '#1e3a8a',
    image: ''
  },
  {
    id: 'b4',
    condition: 'old',
    category: 'education',
    titleTa: 'TNPSC குரூப் 2 & 4 பொதுத் தமிழ்',
    titleEn: 'TNPSC Group 2 & 4 General Tamil',
    authorTa: 'ஆரா தேர்வுக் குழு',
    authorEn: 'Exam Guide Series',
    price: 160,
    mrp: 350,
    condNoteTa: 'நல்ல நிலை • பென்சில் குறிப்பு இல்லை',
    condNoteEn: 'Very Good • No Markings',
    descTa: 'அரசுப் போட்டித் தேர்வுகளுக்கான முந்தைய ஆண்டு வினாத்தாள்களுடன் கூடிய பழைய வழிகாட்டி.',
    descEn: 'Previous year solved papers and syllabus guide in neat used condition.',
    color: '#065f46',
    image: ''
  },
  {
    id: 'b5',
    condition: 'new',
    category: 'history',
    titleTa: 'திருக்குறள் தெளிவுரை',
    titleEn: 'Thirukkural with Clear Commentary',
    authorTa: 'மு. வரதராசனார்',
    authorEn: 'Dr. Mu. Varadarasanar',
    price: 110,
    mrp: 150,
    condNoteTa: 'புதிய புத்தகம்',
    condNoteEn: 'Brand New',
    descTa: 'அனைத்து 1330 குறள்களுக்கும் எளிய தமிழில் விளக்க உரை கொண்ட கையடக்கப் பதிப்பு.',
    descEn: 'All 1330 couplets with simple and lucid commentary by Dr. Mu. Va.',
    color: '#581c87',
    image: ''
  }
];
// END_OF_BOOKS_JS
