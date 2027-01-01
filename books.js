// உங்கள் கடையின் அமைப்புகள் (Settings)
const STORE_CONFIG = {
  "whatsappNumber": "916381734745",
  "upiId": "sasithangaswamy@okhdfcbank",
  "upiName": "Aara Books",
  "freeShippingAbove": 1000,
  "shippingFee": 60,
  "siteUrl": "https://sasiaara.github.io/aara.books/index.html"
};

// புத்தக வகைகள் (Categories)
const CATEGORIES = [
  {
    "key": "novel",
    "ta": "நாவல் & இலக்கியம்",
    "en": "Novel & Literature"
  },
  {
    "key": "shortstories",
    "ta": "சிறுகதைகள்",
    "en": "Short Stories"
  },
  {
    "key": "essays",
    "ta": "கட்டுரைகள்",
    "en": "Essays"
  },
  {
    "key": "poetry",
    "ta": "கவிதைகள்",
    "en": "Poetry"
  },
  {
    "key": "translation",
    "ta": "மொழிபெயர்ப்பு",
    "en": "Translation"
  },
  {
    "key": "spirituality",
    "ta": "ஆன்மீகம்",
    "en": "Spirituality"
  },
  {
    "key": "selfhelp",
    "ta": "சுயமுன்னேற்றம்",
    "en": "Self-Help"
  },
  {
    "key": "education",
    "ta": "கல்வி & தேர்வு",
    "en": "Education & Exams"
  },
  {
    "key": "history",
    "ta": "வரலாறு & மரபு",
    "en": "History & Heritage"
  },
  {
    "key": "biography",
    "ta": "வாழ்க்கை வரலாறு",
    "en": "Biography"
  },
  {
    "key": "law",
    "ta": "சட்டம்",
    "en": "Law"
  },
  {
    "key": "kids",
    "ta": "சிறுவர் நூல்கள்",
    "en": "Kids Books"
  },
  {
    "key": "vintage",
    "ta": "விண்டேஜ்",
    "en": "Vintage"
  },
  {
    "key": "english",
    "ta": "English",
    "en": "English"
  },
  {
    "key": "malayalam",
    "ta": "Malayalam",
    "en": "Malayalam"
  },
  {
    "key": "magazines",
    "ta": "இதழ்கள்",
    "en": "Magazines"
  },
  {
    "key": "explanation",
    "ta": "உரை",
    "en": "Explanation"
  },
  {
    "key": "politics",
    "ta": "அரசியல்",
    "en": "Politics"
  },
  {
    "key": "collectoritem",
    "ta": "சேகரிப்புப் பொருள்",
    "en": "Collector Item"
  },
  {
    "key": "technical",
    "ta": "தொழில்நுட்பம்",
    "en": "Technical"
  },
  {
    "key": "science",
    "ta": "அறிவியல்",
    "en": "Science"
  }
];

// புத்தகங்களின் பட்டியல்
const BOOKS = [
  {
    "id": "b_1798789367450",
    "code": "V14",
    "isbn": "",
    "condition": "vintage",
    "category": "magazines",
    "categories": [
      "magazines",
      "collectoritem",
      "politics",
      "vintage"
    ],
    "year": "1987",
    "titleTa": "தினமலர் 1987 டிசம்பர் நாளிதழ் தொகுப்பு - எம்.ஜி.ஆர் மறைவு சிறப்புப் பக்கங்கள்",
    "titleEn": "Dinamalar December 1987 Vintage Newspaper Collection - MGR Demise Special Pages",
    "authorTa": "தினமலர்",
    "authorEn": "Dhinamalar",
    "translatorTa": "",
    "translatorEn": "",
    "publisherTa": "தினமலர், திருநெல்வேலி",
    "publisherEn": "Dinamalar, Tirunelveli",
    "price": 1500,
    "mrp": 1500,
    "stock": 0,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Very good condition",
    "descTa": "தமிழக முன்னாள் முதல்வர் எம்.ஜி.ஆர் மறைந்த (டிசம்பர் 24, 1987) உடனடிப் பின்னணியில், தினமலர் திருநெல்வேலிப் பதிப்பில் டிசம்பர் 27, 28, 29, 30 (1987) ஆகிய தேதிகளில் வெளியான அசல் நாளிதழ் பக்கங்களின் அரிய தொகுப்பு. எம்.ஜி.ஆர் உடலை கண்ணாடிப் பேழையில் பாதுகாக்கும் திட்டம் கைவிடப்பட்ட பின்னணி, ஜானகி – ஜெயலலிதா அரசியல் நகர்வுகள், \"விழிகளில் நிறைந்தவன் நீ\" மற்றும் \"நினைந்து நினைந்து நெஞ்சம் உருகுதே\" சிறப்பு அஞ்சலிப் பக்கங்கள், மேலும் குல்தீப் நய்யார் எழுதிய ரஷ்ய அணு உலை இறக்குமதிக் கட்டுரை ஆகிய வரலாற்றுச் செய்திகள் இதில் இடம்பெற்றுள்ளன. சுமார் 39 ஆண்டுகள் பழமையான அசல் செய்தித்தாள் என்பதால் காகிதம் மஞ்சள் நிறமாக மாறியுள்ளது; மடிப்புக் கோடுகளும் சில ஓரங்களில் லேசான கிழிசல்களும் காணப்பட்டாலும், எழுத்துகளும் புகைப்படங்களும் தெளிவாகப் படிக்கக் கூடிய நிலையில் உள்ளன.",
    "descEn": "A rare original vintage newspaper collection from the Dinamalar Tirunelveli edition dated December 27, 28, 29, and 30, 1987, published in the immediate aftermath of former Tamil Nadu Chief Minister M.G. Ramachandran's demise (December 24, 1987). The pages feature historic coverage including why the plan to preserve MGR's body in a glass casket was dropped, Janaki–Jayalalithaa political developments, special tribute photo pages (\"Vizhigalil Nirainthavan Nee\" and \"Ninainthu Ninainthu Nenjam Uruguthe\"), and Kuldip Nayar's article on India importing nuclear reactors from Russia. As an original 39-year-old newsprint archive, the paper shows natural yellowing with fold lines and minor edge tears, while all text and photographs remain clear and readable.",
    "color": "#8c2d19",
    "image": "./images/b_1798789367450_1.jpg",
    "images": [
      "./images/b_1798789367450_1.jpg"
    ]
  },
  {
    "id": "b_1798779232972",
    "code": "V13",
    "isbn": "",
    "condition": "vintage",
    "category": "history",
    "categories": [
      "history",
      "essays",
      "vintage",
      "magazines",
      "politics",
      "collectoritem"
    ],
    "year": "1990",
    "titleTa": "அரசு அதிகாரியின் டைரிக் குறிப்பு - முழுத் தொகுப்பு",
    "titleEn": "Arasu Adhikariyin Diary Kurippu -Series",
    "authorTa": "டாக்டர் பி.சி. அலெக்சாண்டர்",
    "authorEn": "Dr. P.C. Alexander",
    "translatorTa": "",
    "translatorEn": "",
    "publisherTa": "தினமலர்",
    "publisherEn": "Dinamalar",
    "price": 950,
    "mrp": 950,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Very good condition",
    "descTa": "முன்னாள் பிரதமரின் முதன்மைச் செயலாளரும் முன்னாள் தமிழக ஆளுநருமான டாக்டர் பி.சி. அலெக்சாண்டர் 1990-ஆம் ஆண்டு தினமலர் (நெல்லை பதிப்பு) நாளிதழில் வாரம்தோறும் எழுதிய வரலாற்றுத் தொடர் கட்டுரைகளின் முழுத் தொகுப்பு (ஆகஸ்ட் 12, 1990 – நவம்பர் 18, 1990). இந்திரா காந்தி ஆட்சிக்காலம், மொரார்ஜி தேசாய், இந்திரா மறைவுக்குப் பிந்தைய நிகழ்வுகள் மற்றும் ராஜீவ் காந்தி பதவியேற்பு பற்றிய 1 முதல் 15 வரையிலான அனைத்துக் கட்டுரைகளும் ஒன்றுகூட விடுபடாமல் உள்ளன. நிலை: 36 ஆண்டுகள் பழமையான அசல் நியூஸ்பிரிண்ட் காகிதம்; இயற்கையான மஞ்சள் நிறம், மடிப்புத் தடங்கள் மற்றும் லேசான ஓரத் தேய்மானம் உள்ளது. எழுத்துகளும் கருப்பு-வெள்ளைப் புகைப்படங்களும் தெளிவாகப் படிக்கக்கூடிய நிலையில் உள்ளன.",
    "descEn": "Complete 15-part vintage newspaper series titled \"Arasu Adhikariyin Diary Kurippu\" written by Dr. P.C. Alexander (former Principal Secretary to the Prime Minister and former Governor of Tamil Nadu), originally published weekly in Dinamalar (Nellai edition) from August 12, 1990 to November 18, 1990. Includes all 15 articles covering Indira Gandhi's era, Morarji Desai, the aftermath of Indira Gandhi's assassination, and Rajiv Gandhi taking office. Condition: 36-year-old original newsprint pages with natural yellowing, fold creases, and minor edge wear; text and black-and-white photographs remain clear and readable.",
    "color": "#8c2d19",
    "image": "./images/b_1798779232972_1.jpg",
    "images": [
      "./images/b_1798779232972_1.jpg"
    ]
  },
  {
    "id": "b_1798713355399",
    "code": "U29",
    "isbn": "9788193635421",
    "condition": "old",
    "category": "spirituality",
    "categories": [
      "spirituality"
    ],
    "year": "2019",
    "titleTa": "உள்ளங்கள் உவக்கும் உரைகள்",
    "titleEn": "Ullangal Uvakkum Uraigal",
    "authorTa": "த.இ.செ. பத்ஹுர் ரப்பானி",
    "authorEn": "T.I.S. Fathur Rabbani",
    "translatorTa": "",
    "translatorEn": "",
    "publisherTa": "செய்யது ஹோம் பப்ளிஷர்ஸ்",
    "publisherEn": "Seyad Home Publishers",
    "price": 180,
    "mrp": 190,
    "stock": 1,
    "condNoteTa": "புதிய நிலையில் உள்ளது",
    "condNoteEn": "Very good condition",
    "descTa": "சமூக நிகழ்ச்சிகள், சமய விழாக்கள், பள்ளி, கல்லூரி மற்றும் பாராட்டு விழாக்கள் உள்ளிட்ட பல்வேறு மேடைகளில் த.இ.செ. பத்ஹுர் ரப்பானி அவர்கள் ஆற்றிய நெஞ்சினிக்கும் உரைகளின் தொகுப்பு. ஜனவரி 2019 முதல் பதிப்பு, 298 பக்கங்கள் கொண்ட கடின அட்டைப் பதிப்பு. பதிப்பகம்: செய்யது ஹோம் பப்ளிஷர்ஸ், திருநெல்வேலி. புத்தக நிலை: வெளி அட்டையில் லேசான உராய்வுகள் மற்றும் கீழ் மூலைகளில் சிறு தேய்மானம் உள்ளது; உள் பக்கங்கள் அனைத்தும் கறை, கிழிதல் இன்றி மிகவும் சுத்தமாகவும், நல்ல கட்டமைப்புடனும் உள்ளன.",
    "descEn": "A collection of speeches delivered by T.I.S. Fathur Rabbani across social events, religious gatherings, school and college functions, and felicitation ceremonies. January 2019 first edition, 298-page hardcover. Publisher: Seyad Home Publishers, Tirunelveli. Condition: Light surface scuffs and minor wear along the bottom corners of the outer cover; interior pages are clean, bright, intact, and well-bound with no tears or stains.",
    "color": "#8c2d19",
    "image": "./images/b_1798713355399_1.jpg",
    "images": [
      "./images/b_1798713355399_1.jpg"
    ]
  },
  {
    "id": "b_1798701817446",
    "code": "U28",
    "isbn": "",
    "condition": "old",
    "category": "explanation",
    "categories": [
      "explanation"
    ],
    "year": "2025",
    "titleTa": "திருக்குறள்",
    "titleEn": "Thirukkural",
    "authorTa": "நாமக்கல் கவிஞர் வெ. இராமலிங்கம் பிள்ளை",
    "authorEn": "Namakkal Kavignar V. Ramalingam Pillai",
    "translatorTa": "",
    "translatorEn": "",
    "price": 80,
    "mrp": 149,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "உலகப் பொதுமறையான திருக்குறளின் 1330 குறட்பாக்களுக்கும் நாமக்கல் கவிஞர் வெ. இராமலிங்கம் பிள்ளை எழுதிய எளிய, தெளிவான உரை நூல். 288 பக்கங்கள்.",
    "descEn": "Publisher: Munnetra Pathippagam\n\nComplete Thirukkural with simple and clear commentary by Namakkal Kavignar V. Ramalingam Pillai. 288 pages.",
    "color": "#8c2d19",
    "image": "./images/b_1798701817446_1.jpg",
    "images": [
      "./images/b_1798701817446_1.jpg"
    ]
  },
  {
    "id": "b_1798699401495",
    "code": "V12",
    "isbn": "",
    "condition": "vintage",
    "category": "translation",
    "categories": [
      "translation"
    ],
    "year": "1964",
    "titleTa": "இங்கிலாந்தின் பொருளாதார வரலாறு - முதல் பகுதி",
    "titleEn": "English Economic History - Part I",
    "authorTa": "ஜார்ஜ் டபிள்யூ. சௌத்கேட்",
    "authorEn": "George W. Southgate",
    "translatorTa": "கே. எஸ். இராமசாமி",
    "translatorEn": "K. S. Ramaswamy",
    "price": 400,
    "mrp": 400,
    "stock": 1,
    "condNoteTa": "பழைய நூல் (Vintage). அட்டையின் ஓரங்கள் மற்றும் முதுகுப் பகுதியில் தேய்மானம், சிறிய கிழிவுகள், ஸ்டிக்கர்கள் மற்றும் மங்கிய நூலக முத்திரைகள் உள்ளன. உட்பக்கங்கள் வயதால் சற்று மஞ்சள் நிறமாக இருந்தாலும், எழுத்துகள் தெளிவாகவும் முழுமையாகவும் உள்ளன.",
    "condNoteEn": "Vintage copy. Cover edges and spine show wear, small tears, stickers, and faded library stamps. Interior pages have age-related yellowing but are complete and clearly readable.",
    "descTa": "தமிழ்நாடு அரசின் தமிழ் வெளியீட்டுக் கழகத்தின் 35-ஆவது வெளியீடான (பிப்ரவரி 1964) அசல் முதல் பதிப்பு. அன்றைய தமிழக முதலமைச்சர் திரு. எம். பக்தவத்ஸலம் அவர்களின் அணிந்துரையுடன் வெளிவந்த அரிய வரலாற்று நூல்.",
    "descEn": "Original February 1964 first edition (B.T.P. No. 35) published by the Bureau of Tamil Publications, Government of Tamil Nadu, featuring a foreword by then Chief Minister M. Bhaktavatsalam",
    "color": "#8c2d19",
    "image": "./images/b_1798699401495_1.jpg",
    "images": [
      "./images/b_1798699401495_1.jpg"
    ]
  },
  {
    "id": "b_1798693419687",
    "code": "N31",
    "isbn": "9789361107528",
    "condition": "new",
    "category": "translation",
    "categories": [
      "translation"
    ],
    "year": "",
    "titleTa": "உன் கதை என் கதை",
    "titleEn": "Un Kathai En Kathai",
    "authorTa": "கோனி பால்மன்",
    "authorEn": "Connie Palmen",
    "translatorTa": "அரவிந்தன்",
    "translatorEn": "D. I. Aravindan",
    "price": 315,
    "mrp": 350,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "பதிப்பகம்: காலச்சுவடு பதிப்பகம்",
    "descEn": "Publisher: Kalachuvadu Publications",
    "color": "#8c2d19",
    "image": "./images/b_1798693419687_1.jpg",
    "images": [
      "./images/b_1798693419687_1.jpg"
    ]
  },
  {
    "id": "b_1766820660001",
    "condition": "vintage",
    "category": "vintage",
    "categories": [
      "vintage",
      "technical"
    ],
    "year": "1989",
    "titleTa": "எலெக்ட்ரிக் ஒயரிங் (படமும், விளக்கமும்)",
    "titleEn": "Electric Wiring",
    "authorTa": "இரா. வெங்கடகிருஷ்ணன்",
    "authorEn": "A. R. Venkatakrishnan",
    "translatorTa": "",
    "translatorEn": "",
    "price": 180,
    "mrp": 20,
    "stock": 1,
    "condNoteTa": "பழைய பிரதி; முதுகுப் பகுதி டேப் பைண்டிங் செய்யப்பட்டுள்ளது, அட்டை விளிம்புகளில் தேய்மானம், பக்கங்களில் வயதுக்குரிய மஞ்சள் நிறம் மற்றும் முகப்புப் பக்கத்தில் பழைய நிறுவன முத்திரை உள்ளது.",
    "condNoteEn": "Vintage used copy; cloth/tape-reinforced spine, edge wear on covers, age-toned pages, and an old technical institute stamp on the title page.",
    "descTa": "நியூ செஞ்சுரி புக் ஹவுஸ் (NCBH) வெளியீடான அரிய பழைய தமிழ் மின்சாரப் பொறியியல் வழிகாட்டி நூல் (முதற்பதிப்பு 1972, நான்காம் அச்சு 1989). குறியீடுகள், குழாய் விளக்கு, எர்த் இணைப்பு, சப்ஸ்டேஷன், H.T. பிரேக்கர், மோட்டார் மற்றும் ரிலே இணைப்புகள் உள்ளிட்ட 16 அத்தியாயங்களைப் படங்களுடன் விளக்குகிறது.",
    "descEn": "A rare 1989 fourth printing (first published 1972) by New Century Book House (NCBH) explaining electrical wiring in Tamil with diagrams across 16 chapters covering symbols, tube lights, earthing, substations, H.T. breakers, motors, relays, and fault troubleshooting.",
    "color": "#8c2d19",
    "image": "",
    "images": [],
    "code": "V1"
  },
  {
    "id": "b_1766820660002",
    "condition": "used",
    "category": "spirituality",
    "categories": [
      "spirituality"
    ],
    "year": "",
    "titleTa": "ஸகல காரிய ஸித்தியும் ஸ்ரீமத் ராமாயண பாராயணமும் ஸ்ரீமத் திராவிட வேதங்களும் (ஸ்தோத்திரமாலையுடன்)",
    "titleEn": "Sakala Karya Siddhiyum Srimad Ramayana Parayanamum Srimad Dravida Vedangalum",
    "authorTa": "ஸ்ரீ உ.வே. C. R. ஸ்ரீநிவாஸ அய்யங்கார்",
    "authorEn": "Sri U.Ve. C. R. Srinivasa Iyengar",
    "translatorTa": "",
    "translatorEn": "",
    "price": 140,
    "mrp": 35,
    "stock": 1,
    "condNoteTa": "பழைய பிரதி; துணி முதுகு கொண்டு மறுபைண்டிங் செய்யப்பட்டுள்ளது, முன்பக்க அட்டையில் மடிப்புகளும் பின்பக்க அட்டையில் கறைகளும் தேய்மானமும் உள்ளன, உள்ளே வண்ணப் படம் நல்ல நிலையில் உள்ளது.",
    "condNoteEn": "Used copy with cloth-spine rebinding; creases and edge wear on front cover, staining and wear on back cover, interior color illustration intact and readable pages.",
    "descTa": "தி லிட்டில் ப்ளவர் கம்பெனி (LIFCO) வெளியீடான பிரபல ஆன்மிகப் பாராயண நூல். சேங்காலிபுரம் ப்ரஹ்மஸ்ரீ அனந்தராம தீக்ஷிதர் ஆசியுரையுடன், ஸ்ரீ ராமர் ஜாதகம், 21 ராமாயண பாராயணப் பகுதிகள், நாலாயிர திவ்யப் பிரபந்தத் தனியன்கள், ஸ்ரீ ஸூக்தம் மற்றும் ஸ்தோத்திரமாலை ஆகியவற்றை உள்ளடக்கியது.",
    "descEn": "A classic devotional parayanam compilation published by The Little Flower Company (LIFCO) with blessings from Sengalipuram Sri Anantharama Dikshitar, featuring Sri Rama's horoscope, 21 Ramayana parayanam chapters, Dravida Veda selections, Sri Suktam, and Stotramala.",
    "color": "#8c2d19",
    "image": "",
    "images": [],
    "code": "U1"
  },
  {
    "id": "b_1766820660003",
    "condition": "vintage",
    "category": "vintage",
    "categories": [
      "vintage",
      "spirituality"
    ],
    "year": "1970",
    "titleTa": "கீதா வாஹினி (பிரச்னோத்தர வாஹினி உட்பட)",
    "titleEn": "Githa Vahini (Including Prasnottara Vahini)",
    "authorTa": "பகவான் ஸ்ரீ சத்ய சாய் பாபா",
    "authorEn": "Bhagavan Sri Sathya Sai Baba",
    "translatorTa": "",
    "translatorEn": "",
    "price": 350,
    "mrp": 0,
    "stock": 1,
    "condNoteTa": "பழைய சேகரிப்புப் பிரதி; வெற்று வெளி அட்டையின் ஓரங்களில் நீர் கறைகளும் இடது மேல் மூலையில் சிறிய கிழிவும் உள்ளன, உட்பக்கங்கள் தெளிவாக உள்ளன.",
    "condNoteEn": "Vintage 1970 copy; plain outer card cover shows water staining along edges and a small tear at top-left, with clean, legible thread-sewn interior pages.",
    "descTa": "1970-ஆம் ஆண்டு மும்பை (Dharmakshetra) Sri Sathya Sai Education Foundation வெளியிட்ட பழைய இரண்டாம் பதிப்பு. மூல தெலுங்கிலிருந்து ஆங்கிலத்தில் மொழிபெயர்க்கப்பட்ட இந்நூலில் Githa Vahini மற்றும் Prasnottara Vahini ஆகிய இரண்டும் இடம்பெற்றுள்ளன.",
    "descEn": "A vintage 1970 Second Edition published by Sri Sathya Sai Education Foundation, Bombay (Dharmakshetra). Translated from the original Telugu into English, combining both Githa Vahini and Prasnottara Vahini in a single volume.",
    "color": "#8c2d19",
    "image": "",
    "images": [],
    "code": "V2"
  },
  {
    "id": "b_1766820660004",
    "condition": "vintage",
    "category": "vintage",
    "categories": [
      "vintage",
      "spirituality"
    ],
    "year": "1980",
    "titleTa": "யோகதா - செல்ஃப் ரியலைசேஷன் இதழ் (1980 பைண்டிங் தொகுப்பு)",
    "titleEn": "Yogoda - Self-Realization Magazine (1980 Bound Volume)",
    "authorTa": "ஸ்ரீ ஸ்ரீ பரமஹம்ச யோகானந்தர் (நிறுவனர்)",
    "authorEn": "Sri Sri Paramahansa Yogananda (Founder)",
    "translatorTa": "",
    "translatorEn": "",
    "price": 450,
    "mrp": 0,
    "stock": 1,
    "condNoteTa": "பழைய சேகரிப்புப் பிரதி; நீலத் துணி முதுகு மற்றும் பூ வடிவமைப்பு கொண்ட கெட்டி அட்டையுடன் பைண்டிங் செய்யப்பட்டுள்ளது, உள்ளே இதழ் அட்டைகளில் கையெழுத்தும் சிறிய டிக் குறியீடுகளும் உள்ளன.",
    "condNoteEn": "Vintage custom-hardbound volume with blue cloth spine and floral boards; includes handwritten owner name and small tick marks on magazine covers and contents.",
    "descTa": "Yogoda Satsanga Society of India வெளியிட்ட 1980-ஆம் ஆண்டின் பழைய காலாண்டு இதழ்களின் (July-September 1980, October-December 1980 உள்ளிட்டவை) அரிய பைண்டிங் தொகுப்பு. பரமஹம்ச யோகானந்தர் மற்றும் ஸ்ரீ ஸ்ரீ தயா மாதாவின் கட்டுரைகள், கவிதைகள் மற்றும் பகவத் கீதை விளக்கங்களைக் கொண்டது.",
    "descEn": "A rare vintage custom-bound collection of 1980 quarterly issues (including July-September and October-December 1980) of Yogoda Self-Realization Magazine, featuring writings by Sri Sri Paramahansa Yogananda and Sri Sri Daya Mata.",
    "color": "#8c2d19",
    "image": "",
    "images": [],
    "code": "V3"
  },
  {
    "id": "b_1766820660005",
    "condition": "vintage",
    "category": "vintage",
    "categories": [
      "vintage",
      "spirituality"
    ],
    "year": "1981",
    "titleTa": "யோகதா - செல்ஃப் ரியலைசேஷன் இதழ் (1981 பைண்டிங் தொகுப்பு)",
    "titleEn": "Yogoda - Self-Realization Magazine (1981 Bound Volume)",
    "authorTa": "ஸ்ரீ ஸ்ரீ பரமஹம்ச யோகானந்தர் (நிறுவனர்)",
    "authorEn": "Sri Sri Paramahansa Yogananda (Founder)",
    "translatorTa": "",
    "translatorEn": "",
    "price": 450,
    "mrp": 0,
    "stock": 1,
    "condNoteTa": "பழைய சேகரிப்புப் பிரதி; நீலத் துணி முதுகு மற்றும் சிவப்புப் புள்ளி வடிவமைப்பு கொண்ட கெட்டி அட்டையுடன் பைண்டிங் செய்யப்பட்டுள்ளது, உள்ளே நீல இதழ் அட்டையின் இடது ஓரம் கிழிந்தும் அட்டைகளில் கையெழுத்தும் உள்ளன.",
    "condNoteEn": "Vintage custom-hardbound volume with blue cloth spine and red polka-dot boards; inner blue issue cover has a rough tear along the left edge and handwritten inscriptions on covers.",
    "descTa": "Yogoda Satsanga Society of India வெளியிட்ட 1981-ஆம் ஆண்டின் பழைய காலாண்டு இதழ்களின் அரிய பைண்டிங் தொகுப்பு. தாமரை நினைவுச் சின்னம், பரமஹம்ச யோகானந்தர் மற்றும் ஸ்ரீ ஸ்ரீ தயா மாதா ஆகியோரின் அட்டைப் பட இதழ்களை உள்ளடக்கியது.",
    "descEn": "A rare vintage custom-bound collection of 1981 quarterly issues of Yogoda Self-Realization Magazine published by Yogoda Satsanga Society of India, featuring cover portraits of Sri Sri Paramahansa Yogananda and Sri Sri Daya Mata.",
    "color": "#8c2d19",
    "image": "",
    "images": [],
    "code": "V4"
  },
  {
    "id": "b_1766820660006",
    "condition": "vintage",
    "category": "vintage",
    "categories": [
      "vintage",
      "spirituality"
    ],
    "year": "1964",
    "titleTa": "யோகிக் பவர்ஸ் அண்ட் காட் ரியலைசேஷன்",
    "titleEn": "Yogic Powers and God Realisation",
    "authorTa": "டாக்டர் வி. எம். பட்",
    "authorEn": "V. M. Bhat",
    "translatorTa": "",
    "translatorEn": "",
    "price": 350,
    "mrp": 2.5,
    "stock": 1,
    "condNoteTa": "பழைய சேகரிப்புப் பிரதி; நீல நிற அட்டை நன்றாக உள்ளது, உட்புற இணைப்பு (inner hinge) சற்று தளர்ந்தும் ஓரங்களில் நீர் கறைகளும் தலைப்புப் பக்கத்தில் கையெழுத்தும் உள்ளன.",
    "condNoteEn": "Vintage 1964 copy with intact blue cover; inner hinge is split/loosened with water staining along inner margins and a previous owner signature on the title page.",
    "descTa": "பாரதிய வித்யா பவன் (Bhavan's Book University Series No. 76) 1964-இல் வெளியிட்ட திருத்தப்பட்ட இரண்டாம் பதிப்பு (முதற்பதிப்பு 1960). சுதந்திரப் போராட்ட வீரரும் மருத்துவருமான டாக்டர் வி. எம். பட் யோக சித்திகள் மற்றும் இறையனுபவம் குறித்து எழுதிய அரிய ஆங்கில நூல்.",
    "descEn": "A vintage January 1964 Second Revised Edition (first published 1960) in Bharatiya Vidya Bhavan's Book University series (No. 76), exploring yogic siddhis and spiritual realization by freedom fighter and physician Dr. V. M. Bhat.",
    "color": "#8c2d19",
    "image": "",
    "images": [],
    "code": "V5"
  },
  {
    "id": "b_1766820660007",
    "condition": "vintage",
    "category": "vintage",
    "categories": [
      "vintage",
      "spirituality"
    ],
    "year": "1970",
    "titleTa": "சத்ய சாய் ஸ்பீக்ஸ் (தொகுதி ஒன்று)",
    "titleEn": "Sathya Sai Speaks (Volume One)",
    "authorTa": "பகவான் ஸ்ரீ சத்ய சாய் பாபா (தொகுப்பு: என். கஸ்தூரி)",
    "authorEn": "Bhagavan Sri Sathya Sai Baba (Compiled by N. Kasturi)",
    "translatorTa": "",
    "translatorEn": "",
    "price": 220,
    "mrp": 0,
    "stock": 1,
    "condNoteTa": "பழைய பிரதி; நீலத் துணி முதுகு மற்றும் வண்ண வடிவமைப்பு கொண்ட கெட்டி அட்டையுடன் பைண்டிங் செய்யப்பட்டுள்ளது, உள்ளே அசல் முகப்புப் பட அட்டையின் இடது ஓரம் கிழிந்தும் முதுகு இணைப்பில் தேய்மானமும் உள்ளன.",
    "condNoteEn": "Vintage 1970 copy in custom patterned hardbound boards; original front wrapper inside has tears along left and bottom edges and inner hinge wear, with clean readable text pages.",
    "descTa": "1970-ஆம் ஆண்டு மும்பை (Dharmakshetra) Sri Sathya Sai Education Foundation வெளியிட்ட நான்காம் பதிப்பு. சனாதன சாரதி ஆசிரியர் என். கஸ்தூரி தொகுத்த பகவான் ஸ்ரீ சத்ய சாய் பாபாவின் 32 அருளுரைகளைக் கொண்ட பழைய ஆங்கிலப் பதிப்பு.",
    "descEn": "A vintage 1970 Fourth Edition published by Sri Sathya Sai Education Foundation, Bombay (Dharmakshetra), compiling 32 discourses of Bhagavan Sri Sathya Sai Baba recorded by Sanathana Sarathi editor N. Kasturi.",
    "color": "#8c2d19",
    "image": "",
    "images": [],
    "code": "V6"
  },
  {
    "id": "b_1766820660008",
    "condition": "used",
    "category": "spirituality",
    "categories": [
      "spirituality"
    ],
    "year": "2001",
    "titleTa": "கடைசி வெற்றி (வெளிப்படுத்தினவிசேஷப் புத்தகத்தின் ஆழ்ந்த விளக்கவுரை அகராதி)",
    "titleEn": "Kadaisi Vetri (The Final Triumph)",
    "authorTa": "சகரியா பூணன்",
    "authorEn": "Zac Poonen",
    "translatorTa": "",
    "translatorEn": "",
    "price": 110,
    "mrp": 75,
    "stock": 1,
    "condNoteTa": "பழைய பிரதி; முன்பக்க அட்டையில் தேய்மானம் மற்றும் சிறிய துளை உள்ளது, தலைப்புப் பக்கத்தில் கையெழுத்தும் நிறுவன முத்திரையும் பக்கங்களில் மஞ்சள் நிறப் புள்ளிகளும் உள்ளன.",
    "condNoteEn": "Used 2001 copy; cover wear and a small pinhole on front cover, handwritten name and distributor stamp on title page, and light age foxing on pages.",
    "descTa": "சகரியா பூணன் அவர்களின் 2001-ஆம் ஆண்டு திருத்தப்பட்ட 2-ம் பதிப்பு. பைபிளின் வெளிப்படுத்தினவிசேஷப் புத்தகத்திற்கான ஆழமான விளக்கவுரையை 22 அதிகாரங்களிலும் சுருக்கவுரையிலும் எளிய தமிழில் வழங்கும் கிறிஸ்தவ வேதபாட நூல்.",
    "descEn": "A 2001 revised second edition in Tamil of Zac Poonen's 'The Final Triumph', providing an in-depth verse-by-verse exposition of the Book of Revelation across 22 chapters and a summary.",
    "color": "#8c2d19",
    "image": "",
    "images": [],
    "code": "U2"
  },
  {
    "id": "b_1766820660009",
    "condition": "vintage",
    "category": "vintage",
    "categories": [
      "vintage",
      "science"
    ],
    "year": "1972",
    "titleTa": "துகள் முடுக்கும் பொறிகள்",
    "titleEn": "Particle Accelerators",
    "authorTa": "டாக்டர் பி. திருஞானசம்பந்தம், ப. சிவகுமார்",
    "authorEn": "Dr. P. Thirugnanasambandam, P. Sivakumar",
    "translatorTa": "",
    "translatorEn": "",
    "price": 220,
    "mrp": 11.5,
    "stock": 1,
    "condNoteTa": "பழைய நூலகப் பிரதி; நீலத் துணி முதுகு மற்றும் பூ வடிவமைப்பு கொண்ட கெட்டி அட்டையுடன் பைண்டிங் செய்யப்பட்டுள்ளது, அட்டை விளிம்புத் தேய்மானம், நூலக முத்திரை, எண்கள் மற்றும் லேசான நீர் கறைகள் உள்ளன.",
    "condNoteEn": "Vintage 1972 ex-library copy in custom floral hardbound boards with cloth spine; shows edge wear, library stamps and numbers, light water staining, and clean readable pages.",
    "descTa": "தமிழ்நாட்டுப் பாடநூல் நிறுவனம் (வரிசை எண் 353) 1972-இல் வெளியிட்ட அரிய உயர்கல்வி இயற்பியல் தமிழ் நூல். அமைச்சர் இரா. நெடுஞ்செழியன் அணிந்துரையுடன், 10 இயற்பியல் அத்தியாயங்கள் மற்றும் தமிழ்–ஆங்கிலக் கலைச்சொற்களைக் கொண்டுள்ளது.",
    "descEn": "A rare 1972 Tamil college physics textbook (Series No. 353) published by the Tamil Nadu Text Book Society, featuring a foreword by Education Minister V. R. Nedunchezhiyan, 10 chapters on particle accelerators, and bilingual technical glossaries.",
    "color": "#8c2d19",
    "image": "",
    "images": [],
    "code": "V7"
  },
  {
    "id": "b_1766759520000",
    "condition": "vintage",
    "category": "vintage",
    "categories": [
      "vintage",
      "history"
    ],
    "year": "1991-1992",
    "titleTa": "சாணக்யா டி.வி. தொடர் (தினமலர் முழுத் தொகுப்பு)",
    "titleEn": "Chanakya TV Serial (Dinamalar Complete Clipping Compilation)",
    "authorTa": "தினமலர் (படைப்பு: பிரகாஷ் த்வேதி)",
    "authorEn": "Dinamalar (Created by Prakash Dwivedi)",
    "translatorTa": "சௌரி வரதராஜன்",
    "translatorEn": "Souri Varadarajan",
    "price": 4500,
    "mrp": 4500,
    "stock": 1,
    "condNoteTa": "1991–1992 தினமலர் நெல்லை பதிப்பின் அசல் செய்தித்தாள் வெட்டுத் தொகுப்பு; பழமையான காகிதம் என்பதால் லேசான பழுப்பு நிறம் உள்ளது, எழுத்துக்கள் தெளிவாக வாசிக்கக் கூடிய நிலையில் உள்ளன.",
    "condNoteEn": "Original 1991–1992 Dinamalar (Tirunelveli edition) newspaper clipping compilation; naturally yellowed aged paper, fully readable text.",
    "descTa": "1991 செப்டம்பர் முதல் 1992 ஆகஸ்ட் வரை தூர்தர்ஷனில் ஒளிபரப்பான புகழ்பெற்ற 'சாணக்யா' டி.வி. தொடரின் முழுக் கதை வசனத் தொகுப்பு. தினமலர் நாளிதழின் சனி மலரில் சௌரி வரதராஜன் தமிழாக்கத்தில் வெளிவந்த முன்னோட்டம் (1-9-91), முதல் பகுதி முதல் இறுதி வாரப் பகுதி (8-8-92) வரையிலான அரிய பொக்கிஷம்.",
    "descEn": "A rare vintage compilation of the iconic Doordarshan TV serial 'Chanakya', translated into Tamil by Souri Varadarajan and serialized in Dinamalar between September 1991 and August 1992. Includes the special preview (1-9-91), the first episode script, character introductions, Hindi-Tamil glossary, and the final episode (8-8-92).",
    "color": "#8c2d19",
    "image": "./images/b_1766759520000_1.jpg",
    "images": [
      "./images/b_1766759520000_1.jpg"
    ],
    "code": "V8"
  },
  {
    "id": "b_1766729760001",
    "condition": "old",
    "category": "law",
    "categories": [
      "law"
    ],
    "year": "2021",
    "titleTa": "தமிழ்நாடு ஊராட்சிகள் சட்டம் 1994",
    "titleEn": "Tamilnadu Panchayats Act 1994",
    "authorTa": "வடகரை செல்வராஜ்",
    "authorEn": "Vadakarai Selvaraj",
    "translatorTa": "",
    "translatorEn": "",
    "price": 450,
    "mrp": 525,
    "stock": 1,
    "condNoteTa": "நல்ல நிலை; அட்டையின் ஓரங்களில் லேசான தேய்மானம் மட்டுமே, உட்பக்கங்கள் தெளிவாகவும் சுத்தமாகவும் உள்ளன.",
    "condNoteEn": "Good condition; minor edge wear on the cover, interior pages are clean and clear.",
    "descTa": "டிசம்பர் 2020 வரை திருத்தப்பட்ட தமிழ்நாடு ஊராட்சிகள் சட்டம் 1994 மற்றும் நில ஆக்கிரமிப்புச் சட்டம் 1905, குளங்கள் பாதுகாப்புச் சட்டம் 2007, ஊராட்சிகள் கட்டட விதிகள் 1997 உள்ளிட்ட 8 தொடர்புடைய உள்ளாட்சிச் சட்டங்கள் அடங்கிய 616 பக்கக் கையேடு. ரேவதி பப்ளிகேஷன்ஸ் வெளியீடு.",
    "descEn": "Comprehensive 616-page Tamil legal handbook containing the Tamilnadu Panchayats Act 1994 (amended up to December 2020) along with 8 related local body and land laws including the Land Encroachment Act 1905, Protection of Tanks Act 2007, and Panchayat Building Rules 1997. Published by Revathi Publications.",
    "color": "#8c2d19",
    "image": "./images/b_1766729760001_1.jpg",
    "images": [
      "./images/b_1766729760001_1.jpg"
    ],
    "code": "U3"
  },
  {
    "id": "b_1766729760002",
    "condition": "old",
    "category": "essays",
    "categories": [
      "essays"
    ],
    "year": "2016",
    "titleTa": "சங்கத் தமிழில் அறிவியல் (தேசியக் கருத்தரங்கக் கட்டுரைகள்)",
    "titleEn": "Sangath Thamizhil Ariviyal (National Seminar Articles)",
    "authorTa": "பேரா. மு. துர்காதேவி (பதிப்பாசிரியர்)",
    "authorEn": "Prof. M. Durgadevi (Editor)",
    "translatorTa": "",
    "translatorEn": "",
    "price": 350,
    "mrp": 350,
    "stock": 1,
    "condNoteTa": "நல்ல நிலை; அட்டையும் உட்பக்கங்களும் சுத்தமாகவும் தெளிவாகவும் உள்ளன.",
    "condNoteEn": "Good condition; clean cover and clear interior pages.",
    "descTa": "கன்னிராசபுரம் தியாகி தர்மக்கண் அமிர்தம் கலை மற்றும் அறிவியல் கல்லூரி தமிழ்த்துறை சார்பில் தொகுக்கப்பட்ட 416 பக்க தேசியக் கருத்தரங்க ஆய்வுக் கட்டுரைத் தொகுப்பு. பாலபாரதி பதிப்பகம் (2016) முதற்பதிப்பு.",
    "descEn": "A 416-page national seminar research article collection exploring science in Sangam Tamil literature, compiled by the Department of Tamil, Thiyagi Dharmakkan Amirtham College of Arts and Science, Kannirajapuram. First edition by Balabharathi Pathippagam (2016).",
    "color": "#8c2d19",
    "image": "./images/b_1766729760002_1.jpg",
    "images": [
      "./images/b_1766729760002_1.jpg"
    ],
    "code": "U4"
  },
  {
    "id": "b_1766729760003",
    "condition": "old",
    "category": "biography",
    "categories": [
      "biography"
    ],
    "year": "2025",
    "titleTa": "சுயசரிதை: என் வாழ்க்கைக் காலங்களின் நினைவுகள்",
    "titleEn": "Autobiography: En Vazhkkai Kaalangalin Ninaivugal",
    "authorTa": "டாக்டர். பா. சாம்ராஜ்",
    "authorEn": "Dr. P. Samraj",
    "translatorTa": "",
    "translatorEn": "",
    "price": 300,
    "mrp": 400,
    "stock": 0,
    "condNoteTa": "மிக நல்ல நிலை; புதியது போன்ற சுத்தமான அட்டை மற்றும் உட்பக்கங்கள்.",
    "condNoteEn": "Very good condition; like-new clean cover and interior pages.",
    "descTa": "இந்திய வேளாண் ஆராய்ச்சி கழகத்தின் (ICAR, உதகை) முன்னாள் வனவியல் தலைமை விஞ்ஞானி முனைவர் பா. சாம்ராஜின் 90வது பிறந்தநாள் வெளியீடான 444 பக்கச் சுயசரிதை நூல். அசிசி பதிப்பகம், நாகர்கோவில் (செப்டம்பர் 2025) முதற்பதிப்பு.",
    "descEn": "A 444-page autobiography of Dr. P. Samraj, former Principal Scientist (Forestry) at ICAR, Ooty, released on his 90th birthday. First edition published by Assisi Pathippagam, Nagercoil (September 2025).",
    "color": "#8c2d19",
    "image": "./images/b_1766729760003_1.jpg",
    "images": [
      "./images/b_1766729760003_1.jpg"
    ],
    "code": "U5"
  },
  {
    "id": "b_1766729760004",
    "condition": "old",
    "category": "history",
    "categories": [
      "history"
    ],
    "year": "",
    "titleTa": "கிறித்தவமும் சாதியும்",
    "titleEn": "Christhavamum Saathiyum",
    "authorTa": "ஆ. சிவசுப்பிரமணியன்",
    "authorEn": "A. Sivasubramanian",
    "translatorTa": "",
    "translatorEn": "",
    "price": 240,
    "mrp": 240,
    "stock": 1,
    "condNoteTa": "நல்ல நிலை; அட்டைப் படம் சுத்தமாக உள்ளது, ஓரங்களில் மிக லேசான தேய்மானம் மட்டுமே.",
    "condNoteEn": "Good condition; clean cover with very light edge wear.",
    "descTa": "தமிழகக் கிறித்தவச் சமூகத்தில் நிலவிய சாதி அமைப்பு மற்றும் சமத்துவப் போராட்டங்களை ஆராயும் ஆ. சிவசுப்பிரமணியனின் முக்கிய சமூக வரலாற்று நூல். காலச்சுவடு பதிப்பகம் வெளியீடு.",
    "descEn": "A notable social history study by A. Sivasubramanian examining caste structures and struggles for equality within Tamil Nadu's Christian communities. Published by Kalachuvadu Publications.",
    "color": "#8c2d19",
    "image": "./images/b_1766729760004_1.jpg",
    "images": [
      "./images/b_1766729760004_1.jpg"
    ],
    "code": "U6"
  },
  {
    "id": "b_1766729760005",
    "condition": "old",
    "category": "spirituality",
    "categories": [
      "spirituality"
    ],
    "year": "2009",
    "titleTa": "ஜீவன் முக்தி",
    "titleEn": "Jeevan Mukthi",
    "authorTa": "பரமஹம்ஸ நித்யானந்தர்",
    "authorEn": "Paramahamsa Nithyananda",
    "translatorTa": "",
    "translatorEn": "",
    "price": 250,
    "mrp": 300,
    "stock": 1,
    "condNoteTa": "பயன்படுத்தப்பட்ட நிலை; அட்டை ஓரங்களில் மடிப்பு மற்றும் தேய்மானம் உள்ளது, உட்பக்கங்கள் பழுப்பு நிறமாக இருந்தாலும் எழுத்துக்கள் தெளிவாக உள்ளன.",
    "condNoteEn": "Used condition; creases and wear along cover edges, age-yellowed interior pages with clear, readable text.",
    "descTa": "வாழ்க்கை, தியானம், ஆரோக்கியம் மற்றும் ஆன்மீகத் தலைப்புகள் குறித்த 780 பக்க உரைத் தொகுப்பு. தமிழ் மற்றும் ஆங்கிலப் பொருளடக்கத்துடன் கூடிய நித்யானந்த தியானபீடம் முதற்பதிப்பு (மார்ச் 2009).",
    "descEn": "A 780-page spiritual discourse compilation covering life, meditation, and health, featuring bilingual Tamil and English contents. First edition published by Nithyananda Dhyanapeetam (March 2009).",
    "color": "#8c2d19",
    "image": "./images/b_1766729760005_1.jpg",
    "images": [
      "./images/b_1766729760005_1.jpg"
    ],
    "code": "U7"
  },
  {
    "id": "b_1798183877866",
    "condition": "vintage",
    "category": "novel",
    "categories": [
      "novel"
    ],
    "year": "1947",
    "titleTa": "நாடக உலகம்",
    "titleEn": "Nadaga Ulagam",
    "authorTa": "கொத்தமங்கலம் சுப்பு",
    "authorEn": "Kotthamangalam subbu",
    "translatorTa": "",
    "translatorEn": "",
    "price": 1100,
    "mrp": 1100,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "கலைமணி கொத்தமங்கலம் சுப்பு எழுதிய ‘நாடக உலகம்’ (Nadaga Ulagam by Kothamangalam Subbu) – 1947-ஆம் ஆண்டு புதுமைப் பதிப்பகம் வெளியிட்ட அரிய முதல் பதிப்பு (1947 First Edition). பஞ்சாமிர்தம், தன்வினை, குமரகுருபரர், விஷவித்து, இடைக்காடர், திருச்செந்தூர் வேலன், மேல் பூச்சு, பொன் மாலை ஆகிய 8 நாடகங்கள் அடங்கிய பழமையான (Vintage Tamil Book) சேகரிப்புப் பிரதி.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_001.jpg",
    "images": [
      "./images/book_001.jpg"
    ],
    "code": "V9"
  },
  {
    "id": "b_1797958072949",
    "condition": "old",
    "category": "essays",
    "categories": [
      "essays"
    ],
    "year": "2021",
    "titleTa": "பகுத்தறிவின் சிகரம் பெரியார்",
    "titleEn": "Pakuttharivin sigaram periyar",
    "authorTa": "ஏ.எஸ்.கே",
    "authorEn": "A.S.K",
    "translatorTa": "",
    "translatorEn": "",
    "price": 120,
    "mrp": 150,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_002.jpg",
    "images": [
      "./images/book_002.jpg"
    ],
    "code": "U8"
  },
  {
    "id": "b_1797957821816",
    "condition": "old",
    "category": "essays",
    "categories": [
      "essays"
    ],
    "year": "2011",
    "titleTa": "பண்பாட்டு அரசியல்",
    "titleEn": "Panpattu Arasiyal",
    "authorTa": "சி. சொக்கலிங்கம்",
    "authorEn": "S. Chockalingam",
    "translatorTa": "",
    "translatorEn": "",
    "price": 125,
    "mrp": 125,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_003.jpg",
    "images": [
      "./images/book_003.jpg"
    ],
    "code": "U9"
  },
  {
    "id": "b_1797740103463",
    "condition": "old",
    "category": "novel",
    "categories": [
      "novel"
    ],
    "year": "2005",
    "titleTa": "சங்கர்லால் துப்பறியும் மர்ம நாவல்கள் பாகம் 2",
    "titleEn": "Sankarlal thuppariyum marma navalakal part 2",
    "authorTa": "தமிழ்வாணன்",
    "authorEn": "Thamzhvanan",
    "translatorTa": "",
    "translatorEn": "",
    "price": 450,
    "mrp": 450,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "கெட்டி அட்டை \n736 பக்கம்",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_004.jpg",
    "images": [
      "./images/book_004.jpg",
      "./images/book_005.jpg"
    ],
    "code": "U10"
  },
  {
    "id": "b_1797522298794",
    "condition": "old",
    "category": "novel",
    "categories": [
      "novel"
    ],
    "year": "2019",
    "titleTa": "பச்சை மஞ்சள் சிவப்பு",
    "titleEn": "Pachai manjal sivappu",
    "authorTa": "சப்னா",
    "authorEn": "Sapna",
    "translatorTa": "",
    "translatorEn": "",
    "price": 135,
    "mrp": 150,
    "stock": 1,
    "condNoteTa": "புதிய நிலையில் உள்ளது",
    "condNoteEn": "Very good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_006.jpg",
    "images": [
      "./images/book_006.jpg"
    ],
    "code": "U11"
  },
  {
    "id": "b_1797522215380",
    "condition": "old",
    "category": "essays",
    "categories": [
      "essays"
    ],
    "year": "2007",
    "titleTa": "வாழ்வியல் சிந்தனைகள் பாகம் 3",
    "titleEn": "Vazhviyal Sinthanaikal part 3",
    "authorTa": "கி. வீரமணி",
    "authorEn": "Ki. Veeramani",
    "translatorTa": "",
    "translatorEn": "",
    "price": 130,
    "mrp": 130,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_007.jpg",
    "images": [
      "./images/book_007.jpg"
    ],
    "code": "U12"
  },
  {
    "id": "b_1797514859451",
    "condition": "old",
    "category": "shortstories",
    "categories": [
      "shortstories"
    ],
    "year": "2015",
    "titleTa": "குதிரை இல்லாத ராஜகுமாரன்",
    "titleEn": "Kuthirai illatha Rajakumaran",
    "authorTa": "ராஜாஜி ராஜகோபாலன்",
    "authorEn": "Rajaji Rajagobalan",
    "translatorTa": "",
    "translatorEn": "",
    "price": 180,
    "mrp": 200,
    "stock": 1,
    "condNoteTa": "புதிய நிலையில் உள்ளது",
    "condNoteEn": "Very good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_008.jpg",
    "images": [
      "./images/book_008.jpg",
      "./images/book_009.jpg"
    ],
    "code": "U13"
  },
  {
    "id": "b_1797513393022",
    "condition": "new",
    "category": "essays",
    "categories": [
      "essays"
    ],
    "year": "",
    "titleTa": "தமிழ் மொழி அரசியல்",
    "titleEn": "Thamizh Mozhi Arasiyal",
    "authorTa": "சு. இராசாராம்",
    "authorEn": "Su. Rasaram",
    "translatorTa": "",
    "translatorEn": "",
    "price": 468,
    "mrp": 520,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "மொழி ஒரு சமூகத்தின் உற்பத்திப் பொருள். எனவே, சமூக அரசியல் நிலைகளில் அதன் தகுதி குறித்த பிரச்சனைகளுக்கு உள்ளாவது, பொருளாதார அடுக்குகளில் சாதிய, வட்டார வேறுபாடுகளைப் புலப்படுத்தி நிற்பது, கல்வித்துறையில் உரிய பங்கைப் போராடிப் பெறுவது, புலம் பெயர்ந்த நாடுகளில் இனஅடையாளத்தைத் தக்கவைத்துக்கொள்ள மல்லாடுவது, மொழி அழிவை எதிர்கொள்வது என அனைத்தும் அரசியல் அதிகாரத்திற்கு உட்பட்டவை. ‘காலச்சுவடு’, கடந்த இருபத்தைந்து ஆண்டுகளாகத் தமிழகத்திலும் அயல்நாடுகளிலுமாகப் பல்வேறு தளங்களில் நிலவும் தமிழ்மொழி அரசியலை விவாதிக்கக் களம் அமைத்துத் தந்துள்ளது. இக்களத்தில் சமூக மொழியியற் புல அறிவு மிகுந்த சிந்தனையாளர்களால் எழுதி விவாதிக்கப்பட்ட 44 கட்டுரைகளின் தொகுப்பு இது.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_010.jpg",
    "images": [
      "./images/book_010.jpg",
      "./images/book_011.jpg"
    ],
    "code": "N1"
  },
  {
    "id": "b_1797493516748",
    "condition": "new",
    "category": "essays",
    "categories": [
      "essays"
    ],
    "year": "",
    "titleTa": "தமிழ் நவீனமயமாக்கம்",
    "titleEn": "Thamizh Naveenamayanaakkam",
    "authorTa": "பதிப்பாசிரியர்: சு. இராசாராம்",
    "authorEn": "Su. Rasaram",
    "translatorTa": "",
    "translatorEn": "",
    "price": 338,
    "mrp": 375,
    "stock": 5,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_012.jpg",
    "images": [
      "./images/book_012.jpg"
    ],
    "code": "N2"
  },
  {
    "id": "b_1797492960837",
    "condition": "old",
    "category": "history",
    "categories": [
      "history",
      "shortstories",
      "essays",
      "poetry",
      "novel"
    ],
    "year": "2000",
    "titleTa": "சுந்தர ராமசாமி படைப்புலகம்",
    "titleEn": "Sundaramsami padaipulagam",
    "authorTa": "தொகுப்பாசிரியர்: ராஜமார்த்தாண்டன்",
    "authorEn": "Edited by Rajamardhandan",
    "translatorTa": "",
    "translatorEn": "",
    "price": 250,
    "mrp": 250,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_013.jpg",
    "images": [
      "./images/book_013.jpg"
    ],
    "code": "U14"
  },
  {
    "id": "b_1797492708919",
    "condition": "old",
    "category": "history",
    "categories": [
      "history"
    ],
    "year": "2009",
    "titleTa": "அய்யாவின் அடிச்சுவட்டில் முதல் பாகம்",
    "titleEn": "Ayyavin adichuvathil first part",
    "authorTa": "கி. வீரமணி",
    "authorEn": "Veeramani",
    "translatorTa": "",
    "translatorEn": "",
    "price": 125,
    "mrp": 125,
    "stock": 1,
    "condNoteTa": "புதிய நிலையில் உள்ளது",
    "condNoteEn": "Very good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_014.jpg",
    "images": [
      "./images/book_014.jpg"
    ],
    "code": "U15"
  },
  {
    "id": "b_1797492563186",
    "condition": "old",
    "category": "translation",
    "categories": [
      "translation"
    ],
    "year": "2011",
    "titleTa": "ஆழ்மனத்தின் அற்புத சக்தி",
    "titleEn": "The power of your Subconscious mind",
    "authorTa": "டாக்டர் ஜோசப் மர்ஃபி",
    "authorEn": "Dr Joseph Murphy",
    "translatorTa": "நாகலட்சுமி சண்முகம்",
    "translatorEn": "NagaLakshmi shanmugam",
    "price": 175,
    "mrp": 175,
    "stock": 1,
    "condNoteTa": "ஓரளவு நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_015.jpg",
    "images": [
      "./images/book_015.jpg"
    ],
    "code": "U16"
  },
  {
    "id": "b_1797486603374",
    "condition": "new",
    "category": "translation",
    "categories": [
      "translation"
    ],
    "year": "",
    "titleTa": "கரு மிளகுத் கொடி",
    "titleEn": "Karumilakukodi",
    "authorTa": "டாக்டர் வி. சந்திரசேகர ராவ்",
    "authorEn": "Dr. V. Chandhirasekara rov",
    "translatorTa": "க. மாரியப்பன்",
    "translatorEn": "K. Mariyappan",
    "price": 234,
    "mrp": 260,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "டாக்டர் வி. சந்திரசேகர ராவின் ‘கருமிளகுக் கொடி’ தலித் வாழ்வை மாறுபட்ட பார்வைக் கோணத்தில், வித்தியாசமான முறையில் கூறும் நாவல்.\n\nதலித்துகள் தமக்கான விடுதலையைப்பெற எதிரிகளுடன் போராடுவதற்கு முன், குடும்ப அமைப்பிலுள்ள அதிகாரத்தையும் இறுக்கத்தையும் உடைத்தாக வேண்டிய நிர்ப்பந்தத்தைக் கவனப்படுத்தும் நாவல் இது.\n\nதமிழுக்குப் புதிய குரல்களை அறிமுகப்படுத்த வேண்டும் என்னும் முனைப்புடன் செயலாற்றிவரும் க. மாரியப்பன் இதைச் சிறந்த முறையில் தமிழில் தந்துள்ளார்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_016.jpg",
    "images": [
      "./images/book_016.jpg"
    ],
    "code": "N3"
  },
  {
    "id": "b_1797486380899",
    "condition": "new",
    "category": "shortstories",
    "categories": [
      "shortstories"
    ],
    "year": "",
    "titleTa": "பனிமுடிமீது ஒரு கண்ணகி",
    "titleEn": "Panimidimeethu oru kannaki",
    "authorTa": "எம்.வி. வெங்கட்ராம்",
    "authorEn": "M.V. Venkatram",
    "translatorTa": "",
    "translatorEn": "",
    "price": 225,
    "mrp": 250,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "எம்.வி. வெங்கட்ராமின் தேர்ந்தெடுத்த பதினொரு சிறுகதைகளும் ‘பெட்கி’, ‘குற்றமும் தண்டனையும்’ என்னும் இரண்டு குறுநாவல்களும் அடங்கிய தொகுதி. மனிதனின் அகத்தூண்டுதலுக்குக் காரணமான உணர்வுகளை அடையாளப்படுத்த விழையும் முயற்சிகளாக இந்தக் கதைகள் அமைந்துள்ளன. “எம்.வி.வி.யின் சில முக்கியமான சிறுகதைகளைக் கொண்ட இத்தொகுதி வாசகர்களுக்கு மனநிறைவை அளிக்கும் என்பது என் நம்பிக்கை” என்கிறார் முன்னுரையில் பாவண்ணன்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_017.jpg",
    "images": [
      "./images/book_017.jpg",
      "./images/book_018.jpg"
    ],
    "code": "N4"
  },
  {
    "id": "b_1797486265128",
    "condition": "new",
    "category": "essays",
    "categories": [
      "essays",
      "translation"
    ],
    "year": "",
    "titleTa": "அகதியின் துயரம்",
    "titleEn": "Agathiyin Thuyaram",
    "authorTa": "வி. சூரியநாராயண்",
    "authorEn": "V. Sooriyanaarayanan",
    "translatorTa": "பெர்னார்ட் சந்திரா",
    "translatorEn": "Bernard Chanthira",
    "price": 144,
    "mrp": 160,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "இலங்கையின் இனச்சண்டை முடிவுக்குவந்து பன்னிரண்டு ஆண்டுகள் ஆகிவிட்டன. இலங்கைத் தமிழ் அகதிகள் தங்களது நாட்டுக்குத் திரும்பிவிடுவார்கள் என்ற நம்பிக்கை பொய்த்துப் போய்விட்டது. இந்திய-இலங்கை உறவில் ஏற்பட்டுக்கொண்டிருந்த திருப்பங்களின் பின்னணியில் இலங்கைத் தமிழ் அகதியின் துயரங்களை இந்நூல் விவரிக்கின்றது. உலக அகதிகள் நிலவரம், இந்தியா எதிர்கொண்ட அகதி அனுபவங்கள், இனப் பிரச்சினையால் உலகெங்கும் பெயர்ந்து சென்ற இலங்கைத் தமிழ் அகதிகள், இனங்களின் நல்லிணக்கத்துக்கு இடையூறாக இருக்கின்ற சிங்களவர்களின் போட்டி அரசியல் எனப் பல விடயங்கள் இந்நூலில் தெளிவாக ஆராயப்பட்டுள்ளன. இந்திய வம்சாவளி அகதிகள் எதிர்கொள்ளும் தனித்துவமான பிரச்சினைகள் விவரிக்கப்பட்டுள்ளன. இலங்கைத் தமிழ் அகதிகள் உட்பட அனைத்து தஞ்சம் புகுவோரின் வாழ்வுரிமைத் தேவைகளையும் இந்தியாவின் பாதுகாப்புக் கவனத்தையும் ஒருசேர உறுதிசெய்கின்ற ஒரு தேசிய அகதிகள் சட்டம் இயற்றப்படவேண்டும் என்றும் நூலாசிரியர் இந்நூலில் வலியுறுத்துகிறார்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_019.jpg",
    "images": [
      "./images/book_019.jpg",
      "./images/book_020.jpg"
    ],
    "code": "N5"
  },
  {
    "id": "b_1797486011282",
    "condition": "new",
    "category": "novel",
    "categories": [
      "novel"
    ],
    "year": "",
    "titleTa": "காதுகள்",
    "titleEn": "Kathugal",
    "authorTa": "எம்.வி. வெங்கட்ராம்",
    "authorEn": "M.V. Venkatram",
    "translatorTa": "",
    "translatorEn": "",
    "price": 198,
    "mrp": 220,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "எம்.வி.வி. தன் வாழ்க்கையின் சுமார் 20 ஆண்டுகால அனுபவத்தைக் ‘காதுகள்’ என்ற பெயரில் எழுதினார். இந்த நாவலின் கதாநாயகன் மகாலிங்கத்தின் மத்திய வயதில் அவன் உள்ளிருந்தும் வெட்ட வெளியிலிருந்தும் பல ஓசைகளை, குரல்களை அவன் காதுகளுக்குள் கேட்க நேர்கிறது. கெட்ட வார்த்தைகள் கூட அவருக்குள் கேட்டன. அவர் உடல் ஒரு குருக்ஷேத்ரமாக வடிவமைக்கப்படுகிறது. இரண்டு அணியினர் போரிடுகிறார்கள். அவர் தெய்வத்தைச் சார்ந்து நிற்கிறார். நன்மைக்கும் தீமைக்குமான போரில், தெய்வம்கூடச் சுலபமாக ஜெயிக்க முடிவதில்லை. ஆனாலும் தன் குரு, அந்தக் கெட்டவைகளை வெற்றி கொள்வார் என்று நம்புகிறார் மகாலிங்கம். அந்த நம்பிக்கைதான் நாவலின் பக்கங்கள். இதை எம்.வி.வி. தன் வாழ்க்கை வரலாற்று நாவல் என்கிறார். விமர்சகர்கள் சிலர் இது மேஜிக்கல் ரியலிச நாவல் என்கிறார்கள். மனநல மருத்துவக் காரர்கள் இது ஒரு ஆடிட்ரி ஹாலுயூசினேஷன் சார்ந்த நாவல் என்கிறார்கள். தமிழ் நாவல் சரிதத்தில இது ஒரு முக்கியமான, வாசிக்கப் பட வேண்டிய நாவல் என்பது ஒரு நிச்சயமான உண்மை. பிரபஞ்சன்",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_021.jpg",
    "images": [
      "./images/book_021.jpg",
      "./images/book_022.jpg"
    ],
    "code": "N6"
  },
  {
    "id": "b_1797485910310",
    "condition": "new",
    "category": "novel",
    "categories": [
      "novel"
    ],
    "year": "",
    "titleTa": "நித்திய கன்னி",
    "titleEn": "Nithiya Kanni",
    "authorTa": "எம்.வி. வெங்கட்ராம்",
    "authorEn": "M.V. Venkatram",
    "translatorTa": "",
    "translatorEn": "",
    "price": 225,
    "mrp": 250,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "நாவலின் கதாபாத்திரங்களும் காலமும் அரண்மனைகளும் குதிரைகளும் எத்தனை எழுதினாலும் விவரித்தாலும் விரிவுகொள்ளவும் கதை சொல்லவும் காத்துக் கொண்டிருக்கின்றன. தன்னை மீண்டும் ஒரு புனைவுக்குள்ளும் மீண்டும் ஒரு தளத்திற்குள்ளும் அனுமதிக்கும் ஒரு படைப்பு நிச்சயம் எக்காலத்திற்குமான படைப்புதான். அவை உருவாக்கும் இடைவெளிகளையும் புதிய சிந்தனைகளையும் விருப்பமுள்ளவர்களும் சக்தி படைத்தவர்களும் நிச்சயம் கண்டடைவார்கள்.\n\nஎம்.வி. வெங்கட்ராம்\n\nஎம். வி. வெங்கட்ராம் (1920 - 2000) மணிக்கொடி எழுத்தாளரான எம்.வி.வி. கும்பகோணத்தில் 18 மே 1920இல் பிறந்தார். தந்தை வெங்கடாசலம், தாயார் சரஸ்வதி. பி.ஏ. (பொருளாதாரம்) மற்றும் ஹிந்தியில் விஷாரத் படித்தார். ‘சிட்டுக்குருவி’ என்ற முதல் சிறுகதை அவரது 16ஆம் வயதில் மணிக்கொடியில் வெளியாயிற்று. அப்போது அவர் கல்லூரியில் முதல் வருடம் படித்துக்கொண்டிருந்தார். அதன் பிறகு தொடர்ந்து கதைகள், நாவல்கள், குறுநாவல்கள், ஓரங்க நாடகங்கள், கவிதைகள், கட்டுரைகள் முதலியன எழுதினார். பிரபல பத்திரிகைகளிலும் சிற்றிதழ்களிலும் அவை வெளிவந்தன. 1948இல் தேனீ என்ற இலக்கிய இதழைத் தொடங்கி நடத்தினார். தமிழின் சிறந்த எழுத்தாளர்கள் அனைவரும் அதற்குப் பங்களித்தனர். பாலம் என்ற தமிழ் இலக்கிய இதழுக்கும் எம்.வி.வி. கௌரவ ஆசிரியராகப் பணியாற்றினார். ‘காதுகள்’ என்ற அவரது நாவல் அதில் தொடராக வெளியாயிற்று. சொந்தப் படைப்புகள் தவிர ஆங்கிலத்திலிருந்தும் ஹிந்தியிலிருந்தும் நிறைய மொழிபெயர்த்திருக்கிறார். இந்தியாவின் புகழ்பெற்ற மனிதர்கள் பற்றிய வாழ்க்கை வரலாறுகள் பலவற்றைக் குழந்தைகளுக்காக எழுதியிருக்கிறார். அவருடைய நூல்கள் இருநூறுக்கு மேல் இருக்கும். 1993இல் சாகித்திய அக்காதெமி விருது பெற்றார். 14.1.2000 அன்று கும்பகோணத்தில் காலமானார்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_023.jpg",
    "images": [
      "./images/book_023.jpg",
      "./images/book_024.jpg"
    ],
    "code": "N7"
  },
  {
    "id": "b_1797485764333",
    "condition": "new",
    "category": "shortstories",
    "categories": [
      "shortstories"
    ],
    "year": "",
    "titleTa": "எம்.வி. வெங்கட்ராம் சிறுகதைகள்",
    "titleEn": "M.V. Venkatram short stories",
    "authorTa": "எம்.வி. வெங்கட்ராம்",
    "authorEn": "M.V. Venkatram",
    "translatorTa": "",
    "translatorEn": "",
    "price": 1125,
    "mrp": 1250,
    "stock": 0,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "நவம்பர் 1936 முதல் டிசம்பர் 1984 வரையில், ‘மணிக்கொடி’ முதல் ‘எழுச்சி’வரையில் எம்.வி. வெங்கட்ராம் எழுதிய நூற்று ஆறு சிறுகதைகளின் காலவரிசைத் தொகுப்பாக இந்நூல் வெளிவருகிறது. பல்வேறு பழைய பத்திரிகைகளிலிருந்து புதிதாகக் கண்டறியப்பட்ட எம்.வி.வி.யின் முப்பத்து மூன்று சிறுகதைகள், இப்போதுதான் முதல்முறையாக இத்தொகுப்பில் பிரசுரம்பெறுகின்றன. எண்ண வெள்ளமாய்ப் பொங்கும் இயல்புணர்வுகளின் பெருங்காடே, இம்முழுத் தொகுப்பு. லௌகீகத்தின் இரைச்சலும் தத்துவத்தின் அமைதியும் பளிச்சிடும் உணர்வோடைக் கதைஞராகவும், ‘பரிசோதனை எழுத்தாளராகவும்’ எம்.வி.வி. அடைந்த கலை வெற்றியின் படைப்பாவணமாகிறது இந்நூல்",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_025.jpg",
    "images": [
      "./images/book_025.jpg",
      "./images/book_026.jpg"
    ],
    "code": "N8"
  },
  {
    "id": "b_1797485351487",
    "condition": "new",
    "category": "shortstories",
    "categories": [
      "shortstories"
    ],
    "year": "",
    "titleTa": "ராதாபாயின் சத்திரம்",
    "titleEn": "Rathabaayin Sarithiram",
    "authorTa": "தூயன்",
    "authorEn": "Thooyan",
    "translatorTa": "",
    "translatorEn": "",
    "price": 260,
    "mrp": 290,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "ராதாபாயின் சத்திரம்\n\nதூயனின் கதைகள் மனித வாழ்வின் புதிரான கணங்களைப் பேசுகின்றன. அவை விலக முடியாத விதியின் நிழல்களைப் புனைவு மொழியில் சித்திரிக்கின்றன. இத்தொகுப்பில் உள்ள கதைகள் ஒவ்வொன்றும் தனித்துவமான நிலப்பரப்பை காண்பிக்கின்றன. \n\nஅந்த நிலப்பரப்பைச் சேர்ந்த மனிதர்களின் தொன்மங்களும் நம்பிக்கைகளும் மனத்தின் விசித்திரங்களோடு உரையாடுகின்றன. விதியின் புதிர்ப்பாதைகளைக் காட்டுகின்றன. இக்கதைகள் யதார்த்தத்தின் அடித்தளத்திலிருந்து தொடங்கி, அங்கிருந்து மாயமும் படிமங்களும் அடர்ந்த புனைவுலகை நோக்கி நகர்கின்றன.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_027.jpg",
    "images": [
      "./images/book_027.jpg",
      "./images/book_028.jpg"
    ],
    "code": "N9"
  },
  {
    "id": "b_1797485206558",
    "condition": "new",
    "category": "essays",
    "categories": [
      "essays"
    ],
    "year": "",
    "titleTa": "கதம்பம்",
    "titleEn": "Kathambam",
    "authorTa": "கார்த்திக் ராமச்சந்திரன்",
    "authorEn": "Karthik Ramachandran",
    "translatorTa": "",
    "translatorEn": "",
    "price": 180,
    "mrp": 200,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "கதம்பம்\n\nஇலக்கியம், வரலாறு, சிந்தனைத் துறைகளில் தமிழ் அறிவுலகம் எந்தப் பாதையில் பயணித்துக்கொண்டிருக்கிறது என்பதை எளிமையாகவும் தெளிவாகவும் அறிமுகப்படுத்துகிறது இந்நூல். தமிழ் மொழியில் ‘மெய்’ என்ற சொல் உடலையும் உண்மையையும் ஒரே நேரத்தில் குறிக்கும் தத்துவ அழகை விளக்குவது, பழைய புராணக் கதைகளை இன்றைய நவீன எழுத்தாளர்கள் எப்படிப் புதிய கோணங்களில் மறுவாசிப்பு செய்கிறார்கள் என்று ஆராய்வது, சிறுகதைகளில் வரலாற்றுத் தகவல்கள் எல்லை மீறும்போது கதைத்தன்மை எப்படிப் பாதிக்கப்படுகிறது என்பதைச் சுட்டிக்காட்டுவது எனப் பல சுவாரசியமான விவாதங்கள் அடங்கியுள்ளன. \n\nஎளிய மக்களின் குரல்கள் சமூகத்தில் எப்படி ஒடுக்கப்படுகின்றன, சோழமண்டலக் கடற்கரையில் நெசவாளர்கள் எவ்வாறு பெரிய வணிகர்களாக வளர்ந்தார்கள், தமிழ்ச் சமூகத்தில் சாதி அமைப்புகளும் துறவற மரபுகளும் எவ்வாறு உருவெடுத்தன எனப் பல வரலாற்று உண்மைகளையும் இந்நூல் பேசுகிறது. இக்கட்டுரைகள், தமிழ்ப் பண்பாட்டையும் இலக்கியத்தையும் புதிய கண்ணோட்டத்தில் அணுகுவதற்குச் சிறந்த வழிகாட்டியாக அமையும்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_029.jpg",
    "images": [
      "./images/book_029.jpg",
      "./images/book_030.jpg"
    ],
    "code": "N10"
  },
  {
    "id": "b_1797485049457",
    "condition": "new",
    "category": "shortstories",
    "categories": [
      "shortstories"
    ],
    "year": "",
    "titleTa": "ஈரம்",
    "titleEn": "Earam",
    "authorTa": "ஸ்ரீகாந்தன்",
    "authorEn": "Srikanthan",
    "translatorTa": "",
    "translatorEn": "",
    "price": 225,
    "mrp": 250,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "ஈரம்\n\n \n\nபயம், பக்தி, முட்டாள்தனம், ஏக்கம் முதலியன இக்கதைகளின் முக்கியமான\n\nகருப்பொருட்கள். உளவியல் அதிர்வுகள் மனதிற்குத் தாக்கம் விளைவிக்கும்.\n\nகூர்ப்பார்வையில் காட்சிகள் விரிகின்றன. நகைச்சுவையும் கசப்பும் கலந்த கதைகள்\n\nவாசித்துச் சிலநாட்களுக்கு ஈரம் நீடிக்கும். மலேசியப் பண்பாட்டின் சிதறல்கள்\n\nஸ்ரீகாந்தனின் கதைகளுக்குள் ஒளிந்திருக்கின்றன.\n\n \n\n- சரவணன் மாணிக்கவாசகம்",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_031.jpg",
    "images": [
      "./images/book_031.jpg",
      "./images/book_032.jpg"
    ],
    "code": "N11"
  },
  {
    "id": "b_1797484872375",
    "condition": "new",
    "category": "novel",
    "categories": [
      "novel"
    ],
    "year": "",
    "titleTa": "தத்வமசி",
    "titleEn": "Thathvamasi",
    "authorTa": "கிரிசாந்",
    "authorEn": "Kirisanth",
    "translatorTa": "",
    "translatorEn": "",
    "price": 450,
    "mrp": 500,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "தத்வமசி\n\n \n\n17ஆம் நூற்றாண்டின் சோழமண்டலக் கரையிலும் யாழ்ப்பாணக் குடாநாட்டிலும் டச்சுக்காரர்களின் காலனிய நிழல் படர்கிறது. குருதியும் அடிமை வணிகமும் பேரழிவும் மலிந்த பெருநிலத்தில், வாழ்வின் நிலையாமையை முகத்திலடித்தாற்போல் உணர்ந்து மனை துறக்கிறான் ஒருவன். அகத்தின் வெளிச்சத்தைத் தேடி அலையும் அவனுக்குக்காலம் சூட்டும் பெயர் ‘தத்வமசி’.\n\nகிரிசாந்தின் பிரம்மாண்டமான புனைவெழுத்து, வரலாற்றின் அந்தகார உண்மைகளையும்\n\nதத்துவத்தின் ஆழங்களையும் ஒன்றிணைக்கிறது. மானுட இருப்பைப் பற்றியும், அதன்\n\nநித்தியமான ஆன்மீகத் தேடலைப் பற்றியும் துணிச்சலாகக் கேள்வி எழுப்பும் ஒரு\n\nகாலத்தின் பெருஞ்சித்திரம்.\n\nஅதிகாரத்தின் வாள்முனையில் அடியோடு வீழும் வாழ்விலிருந்து, ஆத்மா தன்\n\nவிமோசனத்தைக் கண்டடையும் தத்துவப் பயணம் இந்நாவல்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_033.jpg",
    "images": [
      "./images/book_033.jpg",
      "./images/book_034.jpg"
    ],
    "code": "N12"
  },
  {
    "id": "b_1797484611258",
    "condition": "new",
    "category": "essays",
    "categories": [
      "essays"
    ],
    "year": "",
    "titleTa": "மம்மர் அறுக்கும் மருந்து",
    "titleEn": "Mammar arukkum Marunthu",
    "authorTa": "பெருமாள் முருகன்",
    "authorEn": "Perumal Murugan",
    "translatorTa": "",
    "translatorEn": "",
    "price": 315,
    "mrp": 350,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "கல்விப் பிரச்சினைகள் பலவாக இருப்பினும் அவற்றைப் பற்றி பொதுவெளியில் பேசுவோர் குறைவு. ஒப்பீட்டளவில் பள்ளிக்கல்வியைப் பற்றிய எழுத்துக்களும் பேச்சுக்களும் கணிசமாக இருந்த போதிலும் உயர்கல்வி குறித்தவை அவ்வளவு இல்லை. அக்குறையைப் போக்கும் வகையில் தொடர்ந்து உயர்கல்விச் சிக்கல்களைப் பேசியும் எழுதியும் வருபவர் பெருமாள்முருகன். தமிழ் இலக்கிய மாணவராகப் பல நிறுவனங்களில் பயின்று அரசு கலைக்கல்லூரியில் தமிழ்ப் பேராசிரியராகவும் முதல்வராகவும் பணியாற்றி ஓய்வு பெற்ற அவர் தம் அனுபவத்தைக் கலந்து உயர்கல்வி குறித்து வெளிப்படப் பேசியுள்ள நீண்ட நேர்காணல் தொகுப்பு இந்நூல். ஜப்பான் தோக்கியோ அறிவியல் நிறுவனத்தில் வேதியியல் ஆராய்ச்சியாளராக இருக்கும் சா. விஜயகுமார் இதற்கான கேள்விகளை உருவாக்கி உள்ளார்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_035.jpg",
    "images": [
      "./images/book_035.jpg",
      "./images/book_036.jpg"
    ],
    "code": "N13"
  },
  {
    "id": "b_1797484467819",
    "condition": "new",
    "category": "essays",
    "categories": [
      "essays"
    ],
    "year": "",
    "titleTa": "பிடிக்காத ஆசிரியர்",
    "titleEn": "Pidikkatha Aasiriyar",
    "authorTa": "பதிப்பாசிரியர்: பெருமாள்முருகன்",
    "authorEn": "Publisher: Perumal Murugan",
    "translatorTa": "",
    "translatorEn": "",
    "price": 340,
    "mrp": 380,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "பெரும்பாலான ஆசிரியர்களை மாணவர்களுக்குப் பிடிப்பதில்லை. அவர்களைப் பற்றித் தமக்குள் பேசிக் கொள்வது உண்டே தவிர பொதுவெளியில் பேசுவதும் இல்லை, எழுதுவதும் இல்லை. 'எழுத்தறிவித்தவன் இறைவன்' என்னும் பொதுமனக் கருத்தால் ஆசிரியரைப் புனிதப்படுத்தும் நம் மரபே இதற்குக் காரணம். பிடித்த ஆசிரியரைப் போற்றும் அதேசமயம் பிடிக்காத ஆசிரியரைப் பற்றியும் பொதுவெளியில் விவாதிக்க வேண்டியது அவசியம். மாணவர்களின் உளவியலைப் புரிந்துகொள்ளாமல் அதிகாரம், சாதி, பழிவாங்கும் உணர்வு, பணத்தாசை எனப் பல ஆசிரியர்கள் படுமோசமாக இருக்கின்றனர். இவற்றை அனுபவம் சார்ந்து வெளிப்படுத்தும் கட்டுரைத் தொகுப்பு இந்நூல் முப்பத்தாறு பேர் தம் மனக்குமுறல்களைக் கொட்டி எழுதியுள்ள இக்கட்டுரைகள் புழுங்கிக் கொண்டிருக்கும் பலரது உணர்வுகளைப் பிரதிநிதித்துவப்படுத்தும் வகைமாதிரிகள்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_037.jpg",
    "images": [
      "./images/book_037.jpg"
    ],
    "code": "N14"
  },
  {
    "id": "b_1797481768704",
    "condition": "old",
    "category": "novel",
    "categories": [
      "novel"
    ],
    "year": "2009",
    "titleTa": "அக்கரைப்பச்சை (ஒரு H1-B கணினிக் கூலியின் கனவு தேச வாழ்க்கை)",
    "titleEn": "Akkaraipachai",
    "authorTa": "டாக்டர். எஸ். சிங்கார வடிவேல்",
    "authorEn": "Dr. S. Singara vadivel",
    "translatorTa": "",
    "translatorEn": "",
    "price": 250,
    "mrp": 250,
    "stock": 3,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_038.jpg",
    "images": [
      "./images/book_038.jpg"
    ],
    "code": "U17"
  },
  {
    "id": "b_1797433781691",
    "condition": "new",
    "category": "translation",
    "categories": [
      "translation"
    ],
    "year": "",
    "titleTa": "சீனாவின் சுருக்கமான வரலாறு",
    "titleEn": "Chinavin surukkamana varalaru",
    "authorTa": "லின்டா ஜெய்வின்",
    "authorEn": "Linda jaivin",
    "translatorTa": "மா. அண்ணாதுரை",
    "translatorEn": "Ma. Annathurai",
    "price": 350,
    "mrp": 390,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "பெரும்பான்மையான போர்களுக்குச் சர்வாதிகாரமே மூலவித்தாக அமைந்திருக்கிறது என்பதற்குச் சீனாவின் வரலாறே சிறந்த சான்று. பண்டைய அரச வம்சங்களின் ஆட்சி முதல் சமகாலக் கொரோனா பெருந்தொற்றுக் காலம் வரை அந்நாட்டின் வரலாற்றை முழுமையாக விரிக்கிறது இந்நூல்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_039.jpg",
    "images": [
      "./images/book_039.jpg"
    ],
    "code": "N15"
  },
  {
    "id": "b_1797433493620",
    "condition": "new",
    "category": "translation",
    "categories": [
      "translation"
    ],
    "year": "",
    "titleTa": "ஜனநாயகத்தின் சுருக்கமான வரலாறு",
    "titleEn": "The Shortest History of Democracy",
    "authorTa": "ஜான் கீன்",
    "authorEn": "John Keane",
    "translatorTa": "கயல்",
    "translatorEn": "Kayal",
    "price": 330,
    "mrp": 297,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "மனிதகுலம் கண்டறிந்த அதிகாரப் பகிர்வு முறையின் 4000 ஆண்டுகால வரலாற்றை மிக எளிய, விறுவிறுப்பான நடையில் நமக்கு வழங்குகிறது இந்தப் புத்தகம். ஆரம்பகால  ‘பொதுச்சபை முறை’ தொடங்கி ஐரோப்பிய ‘தேர்தல் ஜனநாயகம்‘, டிஜிட்டல் யுகத்தின் ‘கண்காணிப்பு ஜனநாயகம்’ வரை அதன் பரிணாம வளர்ச்சியைப் படம்பிடித்துக் காட்டுகிறது.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_040.jpg",
    "images": [
      "./images/book_040.jpg"
    ],
    "code": "N16"
  },
  {
    "id": "b_1797425858644",
    "condition": "new",
    "category": "novel",
    "categories": [
      "novel"
    ],
    "year": "",
    "titleTa": "வேள்வித் தீ",
    "titleEn": "Velvi thee",
    "authorTa": "எம்.வி. வெங்கட்ராம்",
    "authorEn": "M.V. Venkatram",
    "translatorTa": "",
    "translatorEn": "",
    "price": 207,
    "mrp": 230,
    "stock": 5,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "எம். வி. வெங்கட்ராமின் ‘வேள்வித் தீ’, தமிழ் நாவல்களில் மிக அரிதாகவே பேசப்பட்ட சௌராஷ்டிரா என்ற ஒரு சமூகத்தைப் பற்றிய நாவல். ஒரு திறமையான நெசவாளியாக கண்ணன் உருவானவிதத்தை நினைவோட்ட உத்தியில் சொல்லும்போதே, சௌராஷ்டிர சமூகத்தைப் பற்றிய ஒரு விரிவான சித்திரத்தையும் எம்.வி.வி. தந்துவிடுகிறார். ஒரு நெசவாளியின் கஷ்ட ஜீவனத்தை ஆழ அகலங்களுடன் சொல்லும் நாவலாக மட்டும் இது நின்றிருந்தால் காலவோட்டத்தில் காணாமல்போன நாவல்களில் ஒன்றாகக் கரைந்து போயிருக்கும். அப்படியின்றி, புறவாழ்வின் சவால்களுக்கு நடுவிலும் மூன்று கதாபாத்திரங்களுக்கும் இடையிலான மனப் போராட்டத்தை நுட்பமாகவும் நேர்த்தியாகவும் குறிப்பாக யதார்த்தமாகவும் கொண்டிருப்பதன் காரணமாக இந்த நாவல் இன்றும் பொருட்படுத்தத்தக்கதாக அமைந்துள்ளது.\n\nஎம்.வி. வெங்கட்ராம்\n\nஎம். வி. வெங்கட்ராம் (1920 - 2000) மணிக்கொடி எழுத்தாளரான எம்.வி.வி. கும்பகோணத்தில் 18 மே 1920இல் பிறந்தார். தந்தை வெங்கடாசலம், தாயார் சரஸ்வதி. பி.ஏ. (பொருளாதாரம்) மற்றும் ஹிந்தியில் விஷாரத் படித்தார். ‘சிட்டுக்குருவி’ என்ற முதல் சிறுகதை அவரது 16ஆம் வயதில் மணிக்கொடியில் வெளியாயிற்று. அப்போது அவர் கல்லூரியில் முதல் வருடம் படித்துக்கொண்டிருந்தார். அதன் பிறகு தொடர்ந்து கதைகள், நாவல்கள், குறுநாவல்கள், ஓரங்க நாடகங்கள், கவிதைகள், கட்டுரைகள் முதலியன எழுதினார். பிரபல பத்திரிகைகளிலும் சிற்றிதழ்களிலும் அவை வெளிவந்தன. 1948இல் தேனீ என்ற இலக்கிய இதழைத் தொடங்கி நடத்தினார். தமிழின் சிறந்த எழுத்தாளர்கள் அனைவரும் அதற்குப் பங்களித்தனர். பாலம் என்ற தமிழ் இலக்கிய இதழுக்கும் எம்.வி.வி. கௌரவ ஆசிரியராகப் பணியாற்றினார். ‘காதுகள்’ என்ற அவரது நாவல் அதில் தொடராக வெளியாயிற்று. சொந்தப் படைப்புகள் தவிர ஆங்கிலத்திலிருந்தும் ஹிந்தியிலிருந்தும் நிறைய மொழிபெயர்த்திருக்கிறார். இந்தியாவின் புகழ்பெற்ற மனிதர்கள் பற்றிய வாழ்க்கை வரலாறுகள் பலவற்றைக் குழந்தைகளுக்காக எழுதியிருக்கிறார். அவருடைய நூல்கள் இருநூறுக்கு மேல் இருக்கும். 1993இல் சாகித்திய அக்காதெமி விருது பெற்றார். 14.1.2000 அன்று கும்பகோணத்தில் காலமானார்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_041.jpg",
    "images": [
      "./images/book_041.jpg",
      "./images/book_042.jpg"
    ],
    "code": "N17"
  },
  {
    "id": "b_1797425587672",
    "condition": "new",
    "category": "novel",
    "categories": [
      "novel"
    ],
    "year": "",
    "titleTa": "உயிரின் யாத்திரை",
    "titleEn": "Uyirin Yaathirai",
    "authorTa": "எம்.வி. வெங்கட்ராம்",
    "authorEn": "M.V. Venkatram",
    "translatorTa": "",
    "translatorEn": "",
    "price": 90,
    "mrp": 100,
    "stock": 5,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "அதி யதார்த்தமான துயரில் தொடங்கும் இந்நாவல், பின்னர் இந்திய ஆன்மிக மனங்களுக்குள் உறைந்து கிடக்கும் தீவினைப் பயன்கள், முற்பிறவிச் சிந்தனைகள், பிறப்பறுத்தல் போன்றவற்றின் நிகழ்ச்சிப் பிரதியாக மாறுகிறது.\n\n\nமாயை மறைய / வெளிப்படும் அப்பொருள்/\nமாயை மறைய / மறைய வல்லார்கட்குக் /\nகாயமும் இல்லை, கருத்தில்லை தானே\n\n\nஎன்ற திருமூலரின் தேடலை சதாசிவம், ராஜா, ராணி, லீலா, கோபு என்கிற பாத்திரங்களின் வாழ்க்கைக்குள் தேடிய முயற்சி ‘உயிரின் யாத்திரை’.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_043.jpg",
    "images": [
      "./images/book_043.jpg",
      "./images/book_044.jpg"
    ],
    "code": "N18"
  },
  {
    "id": "b_1797384973953",
    "condition": "new",
    "category": "translation",
    "categories": [
      "translation"
    ],
    "year": "",
    "titleTa": "இஸ்ரேல் – பாலஸ்தீனத்தின் சுருக்கமான வரலாறு",
    "titleEn": "The Shortest History of Israel and Palestine",
    "authorTa": "மைக்கல் ஸ்காட்-பாமன்",
    "authorEn": "Michael Scott-Baumann",
    "translatorTa": "மு. குமரேசன்",
    "translatorEn": "Mu. Kumaresan",
    "price": 315,
    "mrp": 350,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "ஐரோப்பிய யூதர்களின் இடம்பெயர்வில் தொடங்கி 2023 மோதல்கள் வரை இஸ்ரேல் - பாலஸ்தீனப் பிரச்சினையின் முழு வரலாற்றையும் சமநிலையான தரவுகளுடன் பேசும் நூல். வரலாற்றுச் சம்பவங்கள், தனிநபர் அனுபவங்கள் ஊடாக பாலஸ்தீனியர்களின் துயரத்தையும் இஸ்ரேலியர்களின் அச்சத்தையும் நேர்மையாகப் பதிவுசெய்கிறது.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_045.jpg",
    "images": [
      "./images/book_045.jpg"
    ],
    "code": "N19"
  },
  {
    "id": "b_1797384677737",
    "condition": "new",
    "category": "translation",
    "categories": [
      "translation"
    ],
    "year": "",
    "titleTa": "பேரண்டத்தின் சுருக்கமான வரலாறு",
    "titleEn": "A Brief History of the Universe",
    "authorTa": "டேவிட் பேக்கர்",
    "authorEn": "David Baker",
    "translatorTa": "த. சற்குணம் ஸ்டீவன்",
    "translatorEn": "",
    "price": 297,
    "mrp": 330,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "காலம் எப்படித் தொடங்கியது? முதல் அணு எப்போது தோன்றியது? நாம் வாழும் இந்த பூமி எப்படி உருவானது? இதுபோன்ற கேள்விகளுக்கு மிக எளிய வடிவில் விடை தருகிறது இந்த நூல். பெருவெடிப்பில் தொடங்கி, விண்மீன் மண்டலங்களின் உருவாக்கம், பூமியின் தோற்றம், ஒரு செல் உயிரினத்திலிருந்து மனிதன் தோன்றியது வரையிலான நெடிய பிரபஞ்ச வரலாற்றை விறுவிறுப்பான கதையாகச் சொல்கிறது.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_046.jpg",
    "images": [
      "./images/book_046.jpg"
    ],
    "code": "N20"
  },
  {
    "id": "b_1797384283835",
    "condition": "new",
    "category": "history",
    "categories": [
      "history",
      "translation"
    ],
    "year": "",
    "titleTa": "கீழடி அகழ்வு",
    "titleEn": "Keezhadi Agazhvu",
    "authorTa": "சௌமியா அசோக்",
    "authorEn": "Soumiya Asok",
    "translatorTa": "மு. குமரேசன்",
    "translatorEn": "Mu. Kumaresan",
    "price": 247,
    "mrp": 275,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "2014இல் கண்டறியப்பட்டதிலிருந்து, தமிழகத்தின் கீழடி அகழ்வாராய்ச்சி இந்தியாவின் மிகவும் விவாதிக்கப்படுகிற அகழ்வாராய்ச்சிகளில் ஒன்றாக மாறியுள்ளது. கூர்மையான பார்வையுடனும் நகைச்சுவை உணர்வுடனும் அறிவியலையும் வரலாற்றையும் சுற்றியுள்ள அரசியல், இந்தியாவின் கடந்தகாலத்தைப் பற்றிய நமது புரிதலை எவ்வாறு மாற்றியமைக்கிறது என்பதை விளக்கமாக எழுதியிருக்கிறார் இதழியலாளர் சௌமியா அஷோக்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_047.jpg",
    "images": [
      "./images/book_047.jpg"
    ],
    "code": "N21"
  },
  {
    "id": "b_1797348295767",
    "condition": "new",
    "category": "essays",
    "categories": [
      "essays"
    ],
    "year": "",
    "titleTa": "அம்பை 80",
    "titleEn": "Ambai 80",
    "authorTa": "தொகுப்பாசிரியர்: லாவண்யா சுந்தரராஜன்",
    "authorEn": "Editor: Lavanya Sundararajan",
    "translatorTa": "",
    "translatorEn": "",
    "price": 170,
    "mrp": 190,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "ஐம்பது ஆண்டுகளுக்கும் மேலாகத் தமிழ் இலக்கியப் பரப்பில் தனித்துவமான பெண்ணியக் குரலாகவும், சமரசமற்ற ஆளுமையாகவும் விளங்கிவருபவர் அம்பை. எழுத்துலகிலும் செயல்பாட்டுத் தளத்திலும் அவரது பங்களிப்புகளைக் கொண்டாடும் வகையில் மதுரையில் நடைபெற்ற 'அம்பை 80' கருத்தரங்கின் உரைகளும் கட்டுரைகளும் இந்நூலில் தொகுக்கப்பட்டுள்ளன. மாறுபட்ட வாசிப்புகளை முன்வைக்கும் கட்டுரைகள் அடங்கிய இத்தொகுப்பு அம்பையின் படைப்புகளை அடுத்த தலைமுறை வாசகர்களிடம் கொண்டுசேர்க்கும் காத்திரமான ஆவணம்.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_048.jpg",
    "images": [
      "./images/book_048.jpg",
      "./images/book_049.jpg"
    ],
    "code": "N22"
  },
  {
    "id": "b_1797345138351",
    "condition": "new",
    "category": "shortstories",
    "categories": [
      "shortstories"
    ],
    "year": "",
    "titleTa": "பிங்க் போய்விட்டான்",
    "titleEn": "Ping poivittan",
    "authorTa": "மாஜிதா",
    "authorEn": "Maajitha",
    "translatorTa": "",
    "translatorEn": "",
    "price": 180,
    "mrp": 200,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "அடிக்கடி சந்தித்திராத மனிதர்களை மாஜிதாவின் கதைகளில் சந்திக்கலாம். பல கதைகள் இங்கிலாந்தில் நிகழ்கின்றன; அவற்றில் வரும் கதாபாத்திரங்கள் நாம் அவ்வளவாகக் கேள்விப்படாதவர்கள். நவீன உலக ஒழுங்கின் நடைமுறைகளால் நசுக்கப்படும் அவர்களின் சிக்கல்களை ஆச்சரியப்படும் வகையில் கதைகளாக்கியுள்ளார்.\n\nபுலம்பெயர்ந்த சூழல் அளிக்கும் விந்தையான வாழ்வனுபவங்களை மாஜிதா துல்லியமாக அவதானிக்கிறார்.\n\nஇக்கதைகளில் தென்படும் பெரியவர்களின் உலகமும் குழந்தைகளின் உலகமும் ஒன்றோடு ஒன்று உரசி நம்மைத் திகைக்க வைக்கின்றன. லாகவமாகச் சொல்லும் மொழியின் தனித்தன்மையால் இக்கதைகள் மேலும் பலமடைகின்றன.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_050.jpg",
    "images": [
      "./images/book_050.jpg",
      "./images/book_051.jpg"
    ],
    "code": "N23"
  },
  {
    "id": "b_1797344219391",
    "condition": "new",
    "category": "novel",
    "categories": [
      "novel",
      "translation"
    ],
    "year": "",
    "titleTa": "படகு எண் ஐந்து",
    "titleEn": "Boat Number Five",
    "authorTa": "மோனிகா கொம்பானிகோவா",
    "authorEn": "Monika Kompaníková",
    "translatorTa": "கலைவாணி கருணாகரன்",
    "translatorEn": "Kalaivani karunakaran",
    "price": 225,
    "mrp": 250,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "படகு எண் ஐந்து' மோனிகா கொம்பானிகோவா வின் உணர்ச்சிமிக்க நாவல். ஸ்லோவாக்கியா வில் கம்யூனிச ஆட்சி முடிவுக்கு வந்தபின் குழந்தைகள் சந்திக்கும் பிரச்சினைகளையும் அன்புக்கான தேவையையும் பற்றி இந்த நாவல் பேசுகிறது.\n\nயார்க்கா பன்னிரண்டு வயதுச் சிறுமி. அவளது தாய் அவளைக் கவனிக்கவில்லை. அவள் தனது பாட்டியைப் பார்த்துக்கொள்ள வேண்டியுள்ளது. யார்க்கா அன்பும் பாதுகாப்பும் நிறைந்த குடும்ப வாழ்க்கையை விரும்புகிறாள்.\n\nஒருநாள் யார்க்கா ரயில் நிலையத்தில் இரண்டு கைக்குழந்தை களைக் கண்டெடுக்கிறாள். அவர்களைத் தன் பழைய தோட்டக் குடிசைக்குத் தூக்கிச்சென்று மறைத்துவைக்கிறாள். பின்னர் கிறிஸ்டியான் என்ற சிறுவனும் அவளுடன் சேர்கிறான். இவர்கள் குடும்பமாக வாழ முயல்கிறார்கள். இந்தக் கதை குழந்தைகளின் உணர்வுகளை, தனிமையை, அன்புக்கான ஆவலை நுட்பமாகவும் அழகாகவும் கூறுகிறது.\n\nகலைவாணி கருணாகரனின் மொழியாக்கம் நாவலின் உணர்வை மிகவும் பொருத்தமாகத் தமிழுக்குக் கொண்டுவந்திருக்கிறது.\n\nநீங்கள் விரும்பும் புத்தகங்கள்\nதொடர்புக்கு\nfooter logo\n1995இல் தொடங்கப்பட்ட காலச்சுவடு பதிப்பகம் இன்று தமிழின் முன்னணி இலக்கியப் பதிப்பகம். 1995இலிருந்து, தமிழ் நவீன இலக்கியத்தின் தற்காலப் போக்குகள் காலச்சுவடு பதிப்பகத்தின் நூல்களிலும் இதழிலும் உருப்பெற்றும் மெருகேற்றப்பட்டும் வருகின்றன. உலக இலக்கியத்தில் சிறந்த படைப்புகளைத் தேர்ந்த தமிழ் வாசகருக்காக காலச்சுவடு தொடர்ந்து மொழிபெயர்த்து வருகிறது. இதுவரை ஆயிரம் தலைப்புகளில் நூல்களை வெளியிட்டுள்ள காலச்சுவடு பதிப்பகம் முன்னணி தமிழ்ப் பதிப்பகங்களின் வரிசையில் இடம்பெற்றுள்ளது.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_052.jpg",
    "images": [
      "./images/book_052.jpg",
      "./images/book_053.jpg"
    ],
    "code": "N24"
  },
  {
    "id": "b_1797343162698",
    "condition": "new",
    "category": "novel",
    "categories": [
      "novel",
      "translation"
    ],
    "year": "",
    "titleTa": "அப்பாவின் நிழல்",
    "titleEn": "Appavin Nizhal",
    "authorTa": "நெஜாத்தி ஒஸ்ஸிரி",
    "authorEn": "Necati Özsu",
    "translatorTa": "கௌரி",
    "translatorEn": "Gauri",
    "price": 315,
    "mrp": 350,
    "stock": 1,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "-தனது அடையாளத்தைக் கண்டடைவதே ஒரு மனிதனின் தேடல். அந்த அடையாளம் புலப்படாதபோது அவன் சந்திக்கும் உளச் சிக்கல்களே இந்த நாவலின் பேசுபொருள். தன்னைத் தேடி வராத தந்தைக்கு மருத்துவமனையில் அனுமதிக்கப்பட்டிருக்கும் அர்தா கடிதம் எழுதத் தொடங்குகிறான். அவனுக்கும் அவன் தந்தைக்கும் இருக்கும் ஒரே தொடர்பு இடது கண்ணுக்குக் கீழே இருவருக்கும் இருக்கும் மச்சம் மட்டும்தான். வேறு எந்த அடையாளத்தையும் அவன் தந்தை அவன் வாழ்வில் விட்டுச் செல்லவில்லை.\n\nதுருக்கியிலிருந்து ஜெர்மனி வரை பரந்து விரிந்திருக்கும் தன் குடும்ப வரலாற்றை நம் கண்முன்னே நிறுத்துகிறான் அர்தா. இரண்டு நாடுகளிலுமே தங்களுக்குரிய இடத்தைக் கண்டடைய முடியாத தவிப்பு, நட்பின் வழியே கிடைத்த புகலிடம், இளைஞனாக அவன் எதிர்கொள்ளும் ஆபத்துகள் ஆகியவற்றை இந்த நாவல் விரிவாகப் பேசுகிறது. சில நேரங்களில் நகைச்சுவையாகவும், பல நேரங்களில் நெஞ்சை உலுக்கும் வகையிலும் கோபமும் தத்துவமும் நிறைந்த செழுமையான நாவலாக இது மிளிர்கிறது. எல்லாவற்றிற்கும் மேலாக, மொழியால் நம்மையும் நாம் நேசிப்பவர்களையும் எவ்வாறு தாங்கிப்பிடிக்க முடியும் என்பதைக் காட்டும் வகையில் இலக்கியத்தின் சான்றாகவும் இந்த நாவல் திகழ்கிறது.\n\nநெஜாத்தி ஒஸ்ஸிரியின் முதல் நாவல் இது.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_054.jpg",
    "images": [
      "./images/book_054.jpg",
      "./images/book_055.jpg"
    ],
    "code": "N25"
  },
  {
    "id": "b_1797342500634",
    "condition": "new",
    "category": "shortstories",
    "categories": [
      "shortstories"
    ],
    "year": "",
    "titleTa": "காலச்சுவடு கதைகள்(1994 - 2000)",
    "titleEn": "Kalachuvadu kathagal",
    "authorTa": "தொகுப்பாசிரியர் மனுஷ்ய புத்திரன்",
    "authorEn": "Edited by Manushyaputhiran",
    "translatorTa": "",
    "translatorEn": "",
    "price": 350,
    "mrp": 390,
    "stock": 5,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "கடந்த நூற்றாண்டின் இறுதிக் காலகட்டத்தின் சிறுகதைப் போக்குகளுக்குச் சான்றாக இக்கதைகள் அமைந்துள்ளன. எதிர்காலத்தில் இவை புதிய போக்குகளை உருவாக்கக் கூடும் என்ற எதிர்பார்ப்புமின்றி, சுதந்திரமான மனநிலையோடு எழுதப்பட்டவை இக்கதைகள். இன்று பரவலான கவனத்தைப் பெற்றுள்ள முதன்மையான படைப்பாளிகளின் கதைகளின் தொகுப்பு இது.\n\nஇக்கதைகள் 'காலச்சுவடு' இதழில் பிரசுரமான காலத்தில் வாசகர்களிடையே அதிர்ச்சியை ஏற்படுத்தியதோடு, தீவிரமான சிந்தனைப் போக்குகளையும் உருவாக்கின. வாசிப்பில் புதிய சலனங்களையும் தீவிரத்தையும் பரவசத்தையும் ஒரே நேரத்தில் தரக்கூடிய இக்கதைகள், இப்போது புதிய பதிப்பாக வெளிவந்துள்ளன.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_056.jpg",
    "images": [
      "./images/book_056.jpg",
      "./images/book_057.jpg"
    ],
    "code": "N26"
  },
  {
    "id": "b_1797272458409",
    "condition": "new",
    "category": "translation",
    "categories": [
      "translation",
      "essays"
    ],
    "year": "",
    "titleTa": "கோயில் புலியும் குமாவுன் ஆட்கொல்லிகளும்",
    "titleEn": "The Temple Tiger and More Man-Eaters of Kumaon",
    "authorTa": "ஜிம் கார்பெட்",
    "authorEn": "Jim Corbett",
    "translatorTa": "அகிலா",
    "translatorEn": "Akila",
    "price": 265,
    "mrp": 295,
    "stock": 5,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "உணவுக்கான வேட்டை, வலிமையைப் பறைசாற்றும் வேட்டை, உயிரைக் காப்பாற்றுவதற்கான வேட்டை எனப் பல வகையான வேட்டைகள் உள்ளன. சிறு வயதிலிருந்தே வனப் பகுதிகளில் இயல்பாக நடமாடித் திரிந்த ஆங்கிலேயர் ஜிம் கார்பெட் இந்திய வனப்பகுதிகளின் வேட்டை வீரர்களில் ஆகச் சிறந்தவர்களில் ஒருவர். உணவுக்காகவோ தோள் தினவுக்காகவோ அல்லாமல் அப்பாவி மக்களின் உயிரைக் காப்பதற்காகவே பெரும்பாலும் துப்பாக்கியை உயர்த்திய மனிதநேயர். சாகசம் என்னும் சொல்லின் உதாரணமாக அமைந்த வாழ்வு இவருடையது. இமயமலைப் பகுதிகளின் வனாந்தரங்களில் ஆட்கொல்லிப் புலிகளை வேட்டையாட இவர் மேற்கொண்ட பயணங்களும் எதிர்கொண்ட அபாயங்களும் பிரமிப்பூட்டுபவை. மூன்றடி தொலைவில் புலியை எதிர்கொண்டதிலிருந்து, கடும் உடல் உபாதையுடன் கொலைப்பட்டினியாகக் காடுகளிலும் மலைகளிலும் அலைந்து திரிந்ததுவரை இந்த வேட்டைக்காரரின் அனுபவங்கள் சிலிர்ப்பூட்டுகின்றன. வீரம், துணிவு, பொதுநலம் போன்ற பண்புகளைக் கொண்டிருந்தாலும் சுய தம்பட்டம் சிறிதுமின்றித் தன் அனுபவங்களை யதார்த்தமாகக் கூறிச் செல்கிறார் ஜிம். பறவைகள், விலங்குகள், தாவரங்கள் என இயற்கையின் வண்ணங்களும் இந்த அனுபவங்களுக்குக் கூடுதல் பரிமாணத்தைச் சேர்க்கின்றன. மூலத்தின் சுவையும் விறுவிறுப்பும் குன்றாமல் இயல்பான தமிழ் நடையில் இதைத் தந்திருக்கிறார் அகிலா.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_058.jpg",
    "images": [
      "./images/book_058.jpg",
      "./images/book_059.jpg"
    ],
    "code": "N27"
  },
  {
    "id": "b_1797272034441",
    "condition": "new",
    "category": "translation",
    "categories": [
      "translation",
      "novel"
    ],
    "year": "",
    "titleTa": "ருத்ரப்ரயாகையின் ஆட்கொல்லிச் சிறுத்தை",
    "titleEn": "The Man-Eating Leopard of Rudraprayag",
    "authorTa": "ஜிம் கார்பெட்",
    "authorEn": "Jim Corbett",
    "translatorTa": "தஞ்சாவூர்க் கவிராயர்",
    "translatorEn": "Thanjavur Kavirayar",
    "price": 225,
    "mrp": 250,
    "stock": 5,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "ஆட்கொல்லிகள் பற்றிய கார்பெட்டின் மகத்தான கதைகளிலேயே மிகவும் மயிர்க்கூச்செறிய வைக்கும் கதை இது. காலனியாதிக்க காலத்தில் ஐக்கிய மாகாணங்களின் குன்றுகளில் பீதியைப் படரவிட்டு கொடும்புகழ் பெற்ற சிறுத்தை ஒன்றின் சிலிர்ப்பூட்டும் கதை. இந்தியாவின் கிராமப்புற மக்களின்மீது ஆழ்ந்த அனுதாபமும் அக்கறையும் கொண்ட கார்பெட்டின் கூர்மையான பார்வையும் தெள்ளத் தெளிந்த நடையும் நல்லிலக்கியத்தின்பால் நாட்டமுடைய அனைவரும் வைத்திருக்க வேண்டிய விலைமதிப்பற்ற பொக்கிஷமாக இதை ஆக்குகிறது.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_060.jpg",
    "images": [
      "./images/book_060.jpg",
      "./images/book_061.jpg"
    ],
    "code": "N28"
  },
  {
    "id": "b_1797271215204",
    "condition": "new",
    "category": "translation",
    "categories": [
      "translation"
    ],
    "year": "",
    "titleTa": "குமாயுன் புலிகள்",
    "titleEn": "Man-Eaters of Kumaon",
    "authorTa": "ஜிம் கார்பெட்",
    "authorEn": "Jim Corbett",
    "translatorTa": "தி.ஜ.ர",
    "translatorEn": "தி‌.ஜ.ர",
    "price": 198,
    "mrp": 220,
    "stock": 5,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "வேட்டையில் வல்லவரான ஜிம் கார்பெட் தன்னுடைய திறமையைச் சாதாரண மக்களின் உயிரைக் காப்பாற்றுவதற்காகப் பயன்படுத்தினார். தன் வாழ்வின் பெரும்பகுதியைக் காடுகளில் கழித்த இந்த சாகசக்காரர் தன் வேட்டை அனுபவங்களை விரிவாகப் பதிவுசெய்திருக்கிறார்.\n\nபுலிகளின் வாழ்க்கை, அவை வேட்டையாடும் விதங்கள், மனிதர்களை அவை கொல்வதற்கான காரணங்கள் ஆகியவற்றைத் தன் நேரடி அனுபவங்களின் அடிப்படையில் இந்த நூலில் விவரிக்கிறார். காடு, காட்டுயிர்கள் பற்றியும் பல விவரங்களைத் தருகிறார்.\n\n1958இல் வெளிவந்த இந்த நூல் பல்வேறு திருத்தங்கள், குறிப்புடன் மறுபிரசுரம் காண்கிறது.",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_062.jpg",
    "images": [
      "./images/book_062.jpg"
    ],
    "code": "N29"
  },
  {
    "id": "b_1797268364600",
    "condition": "vintage",
    "category": "english",
    "categories": [
      "english"
    ],
    "year": "1977",
    "titleTa": "The People's Friend Annual",
    "titleEn": "The People's Friend Annual",
    "authorTa": "பதிப்பாளர்: டண்டீ",
    "authorEn": "Publisher: Dundee",
    "translatorTa": "",
    "translatorEn": "",
    "price": 550,
    "mrp": 550,
    "stock": 1,
    "condNoteTa": "புதிய நிலையில் உள்ளது",
    "condNoteEn": "Very good condition",
    "descTa": "ஸ்காட்லாந்தின் புகழ்பெற்ற D. C. Thomson & Co. நிறுவனத்தால் 1976-ஆம் ஆண்டு வெளியிடப்பட்ட 1977-ஆம் ஆண்டிற்கான அரிய விண்டேஜ் (Vintage) ஆண்டு மலர். சுமார் 50 ஆண்டுகள் பழமையான இந்த ஹார்ட்கவர் (Hardcover) புத்தகம், பழைய காலத்து வாசிப்பு அனுபவத்தையும் ஸ்காட்லாந்து கலாச்சாரத்தையும் கண்முன் நிறுத்துகிறது.\nஇப்புத்தகத்தின் சிறப்பம்சங்கள்:\n•\tசுவாரஸ்யமான உள்ளடக்கம்: 20 அழகிய ஆங்கிலச் சிறுகதைகள், கோட்டோவியங்களுடன் கூடிய கவிதைகள் மற்றும் பிரிட்டனில் 'பென்னி போஸ்ட்' (Penny Post) அஞ்சல் முறை உருவான வரலாற்றுத் துணுக்குகள் அடங்கியது.\n•\tஅரிய 1970-களின் விளம்பரங்கள்: எடின்பரோ மற்றும் கிளாஸ்கோ நகரங்களின் பாரம்பரிய ஆடை மற்றும் இசைத்தட்டு நிறுவனங்களின் அசல் விண்டேஜ் விளம்பரங்கள் இதில் இடம்பெற்றுள்ளன.\n•\tவரலாற்றுச் சான்று (Provenance): இப்புத்தகத்தின் உள்ளே 1982 மற்றும் 1983-ஆம் ஆண்டுகளில் \"Over 60's Club\" வாசிப்பு மன்றத்தில் வாசிக்கப்பட்டதற்கான அசல் கையெழுத்துத் தேதிகள் காணப்படுகின்றன.\n•\tபுத்தகத்தின் நிலை (Condition): 50 ஆண்டுகள் பழமையான புத்தகமாக இருந்தாலும், பக்கங்கள் கிழியாமல் தெளிவாகவும், பைண்டிங் உறுதியாகவும் நல்ல நிலையில் உள்ளது.\nவிண்டேஜ் புத்தகச் சேகரிப்பாளர்களுக்கும் (Collectors) ஆங்கிலச் சிறுகதை ஆர்வலர்களுக்கும் ஒரு சிறந்த பொக்கிஷம்!",
    "descEn": "The People’s Friend Annual 1977 (1976 Vintage Hardcover Edition)\nDescription: A charming 50-year-old vintage hardcover edition of The People’s Friend Annual 1977, published in late 1976 by D. C. Thomson & Co. Ltd, Dundee, Scotland. Known as the world’s longest-running women's magazine, this annual anthology captures the warmth and nostalgia of 1970s Scottish storytelling.\nKey Highlights:\n•\tRich Content: Features 20 classic short stories, illustrated nostalgic poems (Bramble Time), scenic views of Scotland, and intriguing historical snippets (including the origin story of Britain's Penny Post).\n•\tPeriod Advertisements: Includes authentic 1970s Scottish advertisements from Lammermuir (Edinburgh) and Lismor Recordings (Glasgow).\n•\tUnique Provenance: Contains original handwritten annotations dated 1982 and 1983 from an \"Over 60's\" reading group, adding character and history to this copy.\n•\tCondition: Good vintage condition with a sturdy hardcover binding and clean, legible pages (minor edge wear on the cover and neat vintage ink dates inside, consistent with age).",
    "color": "#8c2d19",
    "image": "./images/book_063.jpg",
    "images": [
      "./images/book_063.jpg",
      "./images/book_064.jpg",
      "./images/book_065.jpg",
      "./images/book_066.jpg",
      "./images/book_067.jpg"
    ],
    "code": "V10"
  },
  {
    "id": "b_1797264845494",
    "condition": "old",
    "category": "novel",
    "categories": [
      "novel"
    ],
    "year": "1993",
    "titleTa": "அலைகள்",
    "titleEn": "Alaikal",
    "authorTa": "லா.ச. ராமாமிர்தம்",
    "authorEn": "La.sa. Ramamirutham",
    "translatorTa": "",
    "translatorEn": "",
    "price": 110,
    "mrp": 110,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_068.jpg",
    "images": [
      "./images/book_068.jpg"
    ],
    "code": "U18"
  },
  {
    "id": "b_1797263862587",
    "condition": "vintage",
    "category": "spirituality",
    "categories": [
      "spirituality"
    ],
    "titleTa": "பஜனவளி",
    "titleEn": "Bajanavali",
    "authorTa": "சத்திய சாயி",
    "authorEn": "Sathya Sai",
    "price": 350,
    "mrp": 350,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "1970-ம் ஆண்டு வெளியான அரிய 'பஜனாவளி' பொக்கிஷம்! 🕉️📖\n\n50 ஆண்டுகளுக்கும் மேலான பழமையான ஆன்மீகப் புத்தகங்களைத் தேடுபவர்களுக்கான ஒரு அரிய வாய்ப்பு!\n\n1970-ம் ஆண்டு புட்டபர்த்தி பிரசாந்தி நிலையத்திலிருந்து (Sathya Sai Education Foundation) வெளியிடப்பட்ட \"பஜனாவளி\" நூலின் ஆரம்பகாலப் பதிப்பு விற்பனைக்கு உள்ளது.\n\n✨ இதன் தனிச்சிறப்புகள்:\n\n * 1970-ம் ஆண்டின் அசல் பதிப்பு (Original Vintage Edition).\n\n * உள்ளே பகவான் ஸ்ரீ சத்ய சாயி பாபாவின் அழகிய பழங்காலப் புகைப்படம் இணைக்கப்பட்டுள்ளது.\n\n * பழைய அச்சு எழுத்துக்களில் காலை துதி, சுப்ரபாதம் மற்றும் பஜனைப் பாடல்கள்.\n\n * உறுதியான பைண்டிங் மற்றும் நல்ல நிலை (Good Condition).\n\nசாயி பக்தர்கள் மற்றும் பழைய நூல் சேகரிப்பாளர்களின் (Collectors) சேகரிப்பில் இருக்க வேண்டிய அற்புதமான நூல்.\n\n💵 விலை: ₹350 + தபால் கட்டணம்\n\nWhatsApp 063817 34745 \n\n📩 வாங்க விருப்பமுள்ளவர்கள் உடனே இன்ப்பாக்ஸ் (DM) செய்யவும். (ஒரே ஒரு பிரதி மட்டுமே உள்ளது!)",
    "color": "#8c2d19",
    "image": "./images/book_069.jpg",
    "images": [
      "./images/book_069.jpg",
      "./images/book_070.jpg",
      "./images/book_071.jpg",
      "./images/book_072.jpg",
      "./images/book_073.jpg"
    ],
    "code": "V11"
  },
  {
    "id": "b_1796743126002",
    "condition": "old",
    "category": "history",
    "titleTa": "அதிகாரத்தின் முன்னால் அறத்தின் இடம்?",
    "titleEn": "Athikarathin munnal arathin idam?",
    "authorTa": "ஜனகப்ரியா",
    "authorEn": "Janagapriya",
    "price": 100,
    "mrp": 130,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_074.jpg",
    "code": "U19"
  },
  {
    "id": "b_1796742992360",
    "condition": "old",
    "category": "history",
    "titleTa": "தமிழ் இலக்கியமும் பெண்ணியமும்",
    "titleEn": "Thamizh Ilakkiyamum penniyamum",
    "authorTa": "முனைவர் அரங்க மல்லிகா",
    "authorEn": "Aranga malliga",
    "price": 90,
    "mrp": 120,
    "stock": 1,
    "condNoteTa": "புதிய நிலையில் உள்ளது",
    "condNoteEn": "good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_075.jpg",
    "code": "U20"
  },
  {
    "id": "b_1796742438511",
    "condition": "old",
    "category": "selfhelp",
    "titleTa": "முன்னேற்றப் பழமொழிகள்",
    "titleEn": "Munnetrra pazhamozhikal",
    "authorTa": "பூவை இராஜசேகரன்",
    "authorEn": "Poovai Rajasekaran",
    "price": 35,
    "mrp": 50,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_076.jpg",
    "code": "U21"
  },
  {
    "id": "b_1796741759711",
    "condition": "old",
    "category": "novel",
    "titleTa": "இராமனின் நிறங்கள்",
    "titleEn": "Ramanin Nirangal",
    "authorTa": "கோ. முனியாண்டி",
    "authorEn": "Ko. Muniyandi",
    "price": 200,
    "mrp": 250,
    "stock": 1,
    "condNoteTa": "புதிய நிலையில் உள்ளது",
    "condNoteEn": "Very good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_077.jpg",
    "code": "U22"
  },
  {
    "id": "b_1796741636883",
    "condition": "old",
    "category": "selfhelp",
    "titleTa": "பைப்லைனில் பணம்",
    "titleEn": "The Parable of the Pipeline",
    "authorTa": "பர்க் ஹெட்ஜஸ்",
    "authorEn": "BURKE HEDGES",
    "price": 145,
    "mrp": 195,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_078.jpg",
    "code": "U23"
  },
  {
    "id": "b_1796740890557",
    "condition": "old",
    "category": "novel",
    "titleTa": "சாகாவரம்",
    "titleEn": "Sagavaram",
    "authorTa": "வெ.இறையன்பு",
    "authorEn": "V. Iraiyanbu",
    "price": 210,
    "mrp": 285,
    "stock": 3,
    "condNoteTa": "புதிய நிலையில் உள்ளது",
    "condNoteEn": "Very good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_079.jpg",
    "code": "U24"
  },
  {
    "id": "b_1796740608199",
    "condition": "old",
    "category": "shortstories",
    "categories": [
      "shortstories"
    ],
    "year": "",
    "titleTa": "வண்ணநிலவன் சிறுகதைகள் வாசிப்பனுபவம்",
    "titleEn": "Vannanilavan",
    "authorTa": "வண்ணநிலவன்",
    "authorEn": "Vannanilavan",
    "translatorTa": "",
    "translatorEn": "",
    "price": 150,
    "mrp": 150,
    "stock": 1,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#8c2d19",
    "image": "./images/book_080.jpg",
    "images": [
      "./images/book_080.jpg"
    ],
    "code": "U25"
  },
  {
    "id": "b_1796657859309",
    "condition": "new",
    "category": "novel",
    "titleTa": "பால்யகால சகி",
    "titleEn": "Balyakaal sahi",
    "authorTa": "நூலாசிரியர்: வைக்கம் முகம்மது பஷீர் | மொழிபெயர்ப்பாளர்: குளச்சல் மு. யூசுப்",
    "authorEn": "Vaikkam muhamad bhashir",
    "price": 117,
    "mrp": 130,
    "condNoteTa": "",
    "condNoteEn": "",
    "descTa": "பஷீர் ஐம்பத்தைந்து ஆண்டுகளுக்கு முன்பு எழுதி வெளியிட்ட நாவல் ‘பால்யகால சகி’. இன்றுவரை வெவ்வேறு தலைமுறை வாசகர்களால் தொடர்ந்து வாசிக்கப்பட்டுவரும் மலையாளப் படைப்பும் இதுதான். தோல்வியடைந்த காதலின் கதை என்னும் எளிய தோற்றத்துக்குப் பின்னால் பஷீரின் சொந்த அனுபவங்களின் சாயலும் இஸ்லாமியப் பின்புலமும் உணர்ச்சிப் பெருக்கும் கொண்ட புனைகதை ‘பால்யகால சகி’. எழுத்தின் கூறுகளாக மட்டுமல்லாமல் வாழ்க்கையின் அம்சங்களாகத் திரண்டிருப்பது தான் நாவலை இலக்கிய முக்கியத்துவம் கொண்டதாகவும் தொடர்ந்து வாசிக்கக் கூடியதாகவும் ஆக்குகிறது. அதன் பின்னுள்ள படைப்பு மனம்தான் பஷீரை மலையாளப் படைப்பாளிகளில் ‘உம்மிணி வலிய ஓர் ஆளாக’ - இன்னும் பெரிய ஒருவராக - ஆக்குகிறது. ‘பால்யகால சகி’க்கு இன்று உருவாகியிருக்கும் செவ்வியல் தகுதியும் அதனால்தான். Basheer’s much acclaimed love story. Well translated.",
    "descEn": "",
    "color": "#7c2d12",
    "image": "./images/book_081.jpg",
    "code": "N30",
    "stock": 1
  },
  {
    "id": "b_1796656374395",
    "condition": "old",
    "category": "novel",
    "titleTa": "பொழுதுபோக்குப் பௌதீகம்",
    "titleEn": "Pozhuthupokku Poutheegam",
    "authorTa": "யா. பெரெல்மான்",
    "authorEn": "Yakov Perelman",
    "price": 350,
    "mrp": 350,
    "condNoteTa": "நல்ல நிலையில் உள்ளது",
    "condNoteEn": "Good condition",
    "descTa": "",
    "descEn": "",
    "color": "#7c2d12",
    "image": "./images/book_082.jpg",
    "code": "U26",
    "stock": 1
  },
  {
    "id": "b_1796651385894",
    "condition": "old",
    "category": "history",
    "titleTa": "மோடி அரசாங்கம்",
    "titleEn": "Modi Arasangam",
    "authorTa": "சீதாராம் யெச்சூரி",
    "authorEn": "Sitaram Yechury",
    "price": 120,
    "mrp": 160,
    "condNoteTa": "புதிய நிலையில் உள்ளது",
    "condNoteEn": "Very good condition",
    "descTa": "",
    "descEn": "",
    "color": "#7c2d12",
    "image": "./images/book_083.jpg",
    "code": "U27",
    "stock": 1
  }
];

// காம்போ சலுகைகள் (Combos)
const COMBOS = [
  {
    "id": "c_1797273431922",
    "condition": "combo",
    "category": "combo",
    "bookIds": [
      "b_1797272458409",
      "b_1797272034441",
      "b_1797271215204"
    ],
    "titleTa": "ஆட்கொல்லி புலிகள் பற்றிய 3 புத்தகங்கள்",
    "titleEn": "3 Books",
    "authorTa": "3 புத்தகங்கள் காம்போ",
    "authorEn": "3 Books Combo",
    "price": 650,
    "mrp": 765,
    "stock": 5,
    "condNoteTa": "மூன்று புத்தகங்கள் சேர்த்து சலுகை",
    "condNoteEn": "",
    "descTa": "",
    "descEn": "",
    "image": "./images/book_062.jpg",
    "images": [
      "./images/book_062.jpg",
      "./images/book_060.jpg",
      "./images/book_058.jpg"
    ],
    "code": "C1"
  }
];
// END_OF_BOOKS_JS
