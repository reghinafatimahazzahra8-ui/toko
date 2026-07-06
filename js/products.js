// ============================================================
// products.js — Reaz's Sweet Corner - SINGLE SOURCE OF TRUTH
// 25 Premium Products with Reviews & Images
// ============================================================

const products = [
  // ===== ROTI (5 products) =====
  {
    id: 1,
    name: "Roti Kasur Tiga Rasa Premium",
    price: 32000,
    category: "Roti",
    img: "./image/Roti Kasur Tiga Rasa Premium.jpeg",
    stock: 15,
    sold: 2400,
    desc: "Roti kasur lembut dengan 3 rasa kombinasi premium (Cokelat lumer, Keju cheddar serut, dan Susu Vanilla lembut) di setiap sisinya. Dipanggang fresh setiap hari tanpa pengawet buatan.",
    reviews: [
      { user: "Rina S.", rate: 5, txt: "Roti-nya sangat lembut dan aroma butter-nya harum sekali. Favorit keluarga!" },
      { user: "Dewi P.", rate: 4.8, txt: "Pas buat sarapan, teksturnya empuk dan tidak keras. Sangat recommended." },
      { user: "Budi A.", rate: 5, txt: "Kombinasi 3 rasanya pas, cokelatnya lumer banget di mulut." }
    ]
  },
  {
    id: 2,
    name: "Wholewheat Toast Bread Organic",
    price: 28000,
    category: "Roti",
    img: "./image/Wholewheat Toast Bread Organic.jpeg",
    stock: 15,
    sold: 1100,
    desc: "Roti tawar gandum utuh organik tinggi serat yang sangat cocok untuk menu diet sehat. Memiliki tekstur padat namun tetap lembut saat dikunyah, ideal dipanggang pagi hari.",
    reviews: [
      { user: "Olivia K.", rate: 4.8, txt: "Produk sesuai dengan ekspektasi—bahkan lebih dari itu. Sangat sehat dan enak." },
      { user: "Putri L.", rate: 4.7, txt: "Recommended banget, kualitas gandumnya terasa premium." },
      { user: "Andi S.", rate: 5, txt: "Cocok untuk menu diet, tidak membuat enek dan mengenyangkan." }
    ]
  },
  {
    id: 3,
    name: "Spiced Cinnamon Roll Glaze",
    price: 24000,
    category: "Roti",
    img: "./image/Spiced Cinnamon Roll Glaze.jpeg",
    stock: 15,
    sold: 1800,
    desc: "Gulungan roti beraroma kayu manis premium pilihan yang pekat, dilapisi dengan siraman gula cair (sugar glaze) melimpah yang manis gurih dan lumer sempurna di mulut.",
    reviews: [
      { user: "Citra M.", rate: 5, txt: "Hasilnya memuaskan, jauh lebih baik dari ekspektasi. Wanginya semerbak." },
      { user: "Amanda W.", rate: 4.9, txt: "Sangat bagus, pengiriman cepat, dan produknya sesuai. Glaze-nya juara!" },
      { user: "Fiona G.", rate: 5, txt: "Cinnamon roll terbaik yang pernah saya coba, pas manisnya." }
    ]
  },
  {
    id: 4,
    name: "Japanese Milk Bread Fluffy",
    price: 22000,
    category: "Roti",
    img: "./image/Japanese Milk Bread Fluffy.jpeg",
    stock: 15,
    sold: 3200,
    desc: "Roti sobek ala jepang super lembut berserat tinggi terbuat dari susu murni segar pilihan. Sangat empuk bagaikan awan dengan rasa manis susu alami yang disukai anak-anak.",
    reviews: [
      { user: "Sinta R.", rate: 4.9, txt: "Packaging rapi dan original. Rotinya selembut awan." },
      { user: "Olivia Q.", rate: 4.6, txt: "Produk sesuai dengan ekspektasi, anak saya sangat suka." },
      { user: "Maya D.", rate: 5, txt: "Teksturnya sangat lembut dan rasa susunya terasa alami." }
    ]
  },
  {
    id: 5,
    name: "Roti Sobek Cokelat Keju",
    price: 25000,
    category: "Roti",
    img: "./image/Roti Sobek Cokelat Keju.jpeg",
    stock: 15,
    sold: 4100,
    desc: "Roti sobek klasik dengan isian cokelat batangan murni berkualitas tinggi dan taburan keju gurih melimpah di atasnya, menghasilkan harmoni rasa manis asin yang seimbang.",
    reviews: [
      { user: "Chloe J.", rate: 5, txt: "Isian cokelatnya tidak pelit, keju di atasnya bikin gurih." },
      { user: "Miranda C.", rate: 4.9, txt: "Perpaduan manis asin yang sangat seimbang. Wajib coba!" },
      { user: "Rachel V.", rate: 5, txt: "Sangat puas, roti sobek paling enak yang pernah saya beli online." }
    ]
  },

  // ===== KUE KLASIK & MODERN (5 products) =====
  {
    id: 6,
    name: "Triple Chocolate Fudge Cake",
    price: 285000,
    category: "Kue Klasik & Modern",
    img: "./image/Triple Chocolate Fudge Cake.jpeg",
    stock: 5,
    sold: 1900,
    desc: "Kue cokelat tiga lapis padat (fudge) dilapisi krim cokelat pekat (ganache) dan parutan dark chocolate mewah. Pilihan utama para pencinta cokelat sejati untuk momen ulang tahun.",
    reviews: [
      { user: "Citra A.", rate: 5, txt: "Kue-nya lembut, cantik, dan rasanya sangat memuaskan." },
      { user: "Nadia S.", rate: 4.9, txt: "Terlihat elegan dan cocok untuk acara spesial. Cokelatnya premium." },
      { user: "Bambang K.", rate: 5, txt: "Sangat rich, tidak terlalu manis. Sempurna." }
    ]
  },
  {
    id: 7,
    name: "New York Baked Cheesecake",
    price: 295000,
    category: "Kue Klasik & Modern",
    img: "./image/New York Baked Cheesecake.jpeg",
    stock: 5,
    sold: 1500,
    desc: "Kue keju panggang ala New York bertekstur sangat lembut dan creamy, dipadukan dengan lapisan biskuit renyah di bawahnya dan sentuhan rasa asam segar lemon alami.",
    reviews: [
      { user: "Tiffany P.", rate: 5, txt: "Cheesecake-nya creamy banget, gak bikin enek karena ada sensasi lemonnya." },
      { user: "Leona S.", rate: 4.9, txt: "Teksturnya sempurna, rasa keju aslinya terasa sekali." },
      { user: "Katrina Y.", rate: 5, txt: "Harga sesuai kualitas, sangat mewah rasanya." }
    ]
  },
  {
    id: 8,
    name: "Matcha Tiramisu Layer Cake",
    price: 325000,
    category: "Kue Klasik & Modern",
    img: "./image/Matcha Tiramisu Layer Cake.jpeg",
    stock: 5,
    sold: 1200,
    desc: "Perpaduan tiramisu modern dengan bubuk matcha (teh hijau) asli Jepang berkualitas tinggi, dilapisi keju mascarpone lembut dan biskuit ladyfinger premium yang meresap sempurna.",
    reviews: [
      { user: "Duchess E.", rate: 5, txt: "Matcha-nya autentik, tidak terlalu manis. Sangat berkelas." },
      { user: "Vivian L.", rate: 5, txt: "Perpaduan tiramisu dan matchanya unik, enak sekali." },
      { user: "Marcus O.", rate: 5, txt: "Sangat memuaskan, sangat cocok untuk penggemar matcha." }
    ]
  },
  {
    id: 9,
    name: "Red Velvet Cake Cream Cheese",
    price: 195000,
    category: "Kue Klasik & Modern",
    img: "./image/Red Velvet Cake Cream Cheese.jpeg",
    stock: 5,
    sold: 2100,
    desc: "Kue merah beludru ikonik bertekstur lembap dengan rasa cokelat tipis yang khas, dilapisi frosting cream cheese buatan sendiri yang gurih manis dan bertabur remahan kue merah.",
    reviews: [
      { user: "Rosamund G.", rate: 4.9, txt: "Kuenya moist sekali, cream cheese-nya gurih." },
      { user: "Penelope C.", rate: 5, txt: "Definisi red velvet yang sempurna. Sangat cantik untuk kado." },
      { user: "Sybil V.", rate: 5, txt: "Rasanya sangat balance, tidak bikin bosan." }
    ]
  },
  {
    id: 10,
    name: "Classic Indonesian Lapis Legit",
    price: 305000,
    category: "Kue Klasik & Modern",
    img: "./image/Classic Indonesian Lapis Legit.jpeg",
    stock: 5,
    sold: 1600,
    desc: "Kue lapis tradisional premium beraroma rempah bumbu spekoek yang kuat, dipanggang lapis demi lapis dengan mentega wisman pilihan hingga menghasilkan tekstur berminyak yang lembut.",
    reviews: [
      { user: "Adrian M.", rate: 5, txt: "Beneran pakai Wijsman, harumnya beda banget. Legit!" },
      { user: "Beatrice D.", rate: 4.9, txt: "Teksturnya rapat dan lembut, kualitas premium." },
      { user: "Cecilia R.", rate: 5, txt: "Ingat kue buatan nenek. Sangat tradisional dan enak." }
    ]
  },

  // ===== PASTRY & VIENNOISERIE (5 products) =====
  {
    id: 11,
    name: "Butter Croissant French Style",
    price: 36000,
    category: "Pastry & Viennoiserie",
    img: "./image/Butter Croissant French Style.jpeg",
    stock: 20,
    sold: 1300,
    desc: "Croissant berlapis (flaky) bergaya Prancis autentik dengan aroma mentega (butter) yang sangat harum. Renyah di bagian luar dan berongga cantik di bagian dalam.",
    reviews: [
      { user: "Fina T.", rate: 4.9, txt: "Flaky dan renyah, cocok untuk teman ngopi." },
      { user: "Alya K.", rate: 4.8, txt: "Rasa menteganya terasa sekali, otentik." },
      { user: "Gavin T.", rate: 4.9, txt: "Sangat menyegarkan untuk sarapan." }
    ]
  },
  {
    id: 12,
    name: "Pain au Chocolat Double Lumer",
    price: 32000,
    category: "Pastry & Viennoiserie",
    img: "./image/Pain au Chocolat Double Lumer.jpeg",
    stock: 20,
    sold: 1000,
    desc: "Pastry khas Prancis berlapis renyah dengan isian dua batang cokelat hitam premium yang meleleh saat dipanaskan, memberikan sensasi gigitan yang garing dan manis.",
    reviews: [
      { user: "Nadia Q.", rate: 5, txt: "Cokelatnya lumer banget, pastry-nya renyah." },
      { user: "Lydia F.", rate: 4.9, txt: "Sangat enak dimakan hangat, cokelatnya premium." },
      { user: "Zoe P.", rate: 5, txt: "Sangat halus dan menenangkan. Karya seni." }
    ]
  },
  {
    id: 13,
    name: "Almond Danish Flaky Pastry",
    price: 36000,
    category: "Pastry & Viennoiserie",
    img: "./image/Almond Danish Flaky Pastry.jpeg",
    stock: 20,
    sold: 2700,
    desc: "Pastry danish renyah bertabur kacang almond iris panggang melimpah dan dilapisi krim custard manis di tengahnya, memberikan tekstur garing sekaligus lembut.",
    reviews: [
      { user: "Monica G.", rate: 5, txt: "Almond-nya melimpah, krim custard-nya tidak terlalu manis." },
      { user: "Priscila O.", rate: 4.9, txt: "Teksturnya pas banget, garing tapi lembut di dalam." },
      { user: "Dr. Elena R.", rate: 5, txt: "Pastry terbaik, selalu fresh." }
    ]
  },
  {
    id: 14,
    name: "Smoked Beef & Cheese Chausson",
    price: 34000,
    category: "Pastry & Viennoiserie",
    img: "./image/Smoked Beef & Cheese Chausson.jpeg",
    stock: 20,
    sold: 1400,
    desc: "Pastry lipat gurih asin dengan isian potongan daging sapi asap (smoked beef) berkualitas tinggi dan lelehan keju mozzarella gurih di dalamnya yang memanjakan lidah.",
    reviews: [
      { user: "Sasha K.", rate: 5, txt: "Isian dagingnya melimpah, kejunya lumer!" },
      { user: "Tara N.", rate: 5, txt: "Cocok banget buat cemilan sore yang gurih." },
      { user: "Yvonne D.", rate: 4.9, txt: "Enak sekali, sangat worth it." }
    ]
  },
  {
    id: 15,
    name: "Apple Cinnamon Strudel Gold",
    price: 35000,
    category: "Pastry & Viennoiserie",
    img: "./image/Apple Cinnamon Strudel Gold.jpeg",
    stock: 20,
    sold: 1900,
    desc: "Strudel gulung panggang berwarna keemasan dengan isian buah apel malang segar cincang, kismis manis, dan taburan kayu manis bubuk wangi yang dipanggang garing.",
    reviews: [
      { user: "Vivienne E.", rate: 5, txt: "Isi apelnya segar, perpaduan kayu manisnya pas banget." },
      { user: "Georgia T.", rate: 5, txt: "Sangat renyah dan beraroma wangi." },
      { user: "Opal S.", rate: 5, txt: "Cemilan mewah yang selalu bikin nagih." }
    ]
  },

  // ===== KUE KERING (5 products) =====
  {
    id: 16,
    name: "Nastar Wisman Selai Nanas",
    price: 95000,
    category: "Kue Kering",
    img: "./image/Nastar Wisman Selai Nanas.jpeg",
    stock: 10,
    sold: 3400,
    desc: "Kue kering nastar premium bertekstur lumer di mulut (melt-in-the-mouth) karena menggunakan full mentega Wisman asli, dipadukan selai nanas buatan sendiri yang manis asam pas.",
    reviews: [
      { user: "Sinta L.", rate: 4.8, txt: "Kue keringnya renyah dan manisnya pas." },
      { user: "Lia K.", rate: 4.7, txt: "Packaging bagus dan rasanya tetap fresh." },
      { user: "Faye L.", rate: 5, txt: "Nastar terbaik, lumer banget di mulut." }
    ]
  },
  {
    id: 17,
    name: "Kastengel Keju Edam Crispy",
    price: 110000,
    category: "Kue Kering",
    img: "./image/Kastengel Keju Edam Crispy.jpeg",
    stock: 10,
    sold: 2100,
    desc: "Kue kering keju berbentuk persegi panjang yang sangat renyah, menggunakan kombinasi keju Edam tua impor di dalam adonan dan taburan keju Cheddar parut garing di atasnya.",
    reviews: [
      { user: "Anya R.", rate: 5, txt: "Rasa kejunya sangat kuat, sangat renyah." },
      { user: "Celine J.", rate: 5, txt: "Kastengel terenak, kejunya tidak pelit." },
      { user: "Tessa P.", rate: 4.9, txt: "Teksturnya sangat garing, packaging cantik." }
    ]
  },
  {
    id: 18,
    name: "Putri Salju Almond Premium",
    price: 85000,
    category: "Kue Kering",
    img: "./image/Putri Salju Almond Premium.jpeg",
    stock: 10,
    sold: 2900,
    desc: "Kue kering putri salju berbentuk bulan sabit yang gurih karena dicampur cacahan kacang almond, diselimuti dengan bedak gula halus dingin yang memberikan sensasi manis menyegarkan.",
    reviews: [
      { user: "Dr. Marcus V.", rate: 5, txt: "Kacang almondnya banyak, manisnya pas." },
      { user: "Lana S.", rate: 5, txt: "Sangat lembut, langsung lumer di mulut." },
      { user: "Paige D.", rate: 4.9, txt: "Favorit semua orang di rumah!" }
    ]
  },
  {
    id: 19,
    name: "Double Choco Almond Cookies",
    price: 75000,
    category: "Kue Kering",
    img: "./image/Double Choco Almond Cookies.jpeg",
    stock: 10,
    sold: 3300,
    desc: "Kue kering cokelat hitam renyah (cookies) dengan adonan cokelat ganda bertabur butiran choco chips manis dan irisan kacang almond gurih di seluruh permukaannya.",
    reviews: [
      { user: "Isla M.", rate: 5, txt: "Cookies cokelat paling enak, crunchy dan manisnya pas." },
      { user: "Gemma K.", rate: 4.9, txt: "Isian choco chips dan almond-nya melimpah." },
      { user: "Wanda N.", rate: 5, txt: "Sangat disukai anak-anak." }
    ]
  },
  {
    id: 20,
    name: "Sagu Keju Lumer Istimewa",
    price: 80000,
    category: "Kue Kering",
    img: "./image/Sagu Keju Lumer Istimewa.jpeg",
    stock: 10,
    sold: 2500,
    desc: "Kue sagu tradisional dengan campuran keju parut gurih melimpah yang dipanggang sempurna. Memiliki tekstur super rapuh dan langsung lumer seketika saat menyentuh lidah.",
    reviews: [
      { user: "Brooke T.", rate: 5, txt: "Lumer banget di mulut, rasa kejunya nendang." },
      { user: "Daphne F.", rate: 5, txt: "Sagu keju terbaik, tidak gampang hancur di toples." },
      { user: "Cara L.", rate: 4.9, txt: "Enak banget, sekali makan gak mau berhenti." }
    ]
  },

  // ===== JAJANAN PASAR (5 products) =====
  {
    id: 21,
    name: "Kue Lumpur Kentang Pandan Suji",
    price: 5000,
    category: "Jajanan Pasar",
    img: "./image/Kue Lumpur Kentang Pandan Suji.jpeg",
    stock: 25,
    sold: 2800,
    desc: "Kue lumpur basah tradisional berbahan dasar kentang tumbuk halus, menggunakan perasan air daun pandan dan suji alami yang harum wangi, dihiasi kismis manis di atasnya.",
    reviews: [
      { user: "Maya M.", rate: 4.8, txt: "Isian custard-nya lembut dan rasanya enak banget." },
      { user: "Tari D.", rate: 4.7, txt: "Cocok banget buat camilan sore." },
      { user: "Rene B.", rate: 5, txt: "Wangi pandannya sangat alami." }
    ]
  },
  {
    id: 22,
    name: "Dadar Gulung Unti Kelapa Madu",
    price: 3000,
    category: "Jajanan Pasar",
    img: "./image/Dadar Gulung Unti Kelapa Madu.jpeg",
    stock: 25,
    sold: 1700,
    desc: "Kue dadar gulung berkulit hijau pandan berpori cantik, diisi dengan unti kelapa parut manis yang dimasak bersama gula merah asli dan siraman madu hutan alami.",
    reviews: [
      { user: "Helene K.", rate: 5, txt: "Untinya manis banget, kulitnya lembut." },
      { user: "Ingrid L.", rate: 5, txt: "Jajanan pasar favorit, sangat tradisional dan enak." },
      { user: "Clara Z.", rate: 4.9, txt: "Harum pandan asli." }
    ]
  },
  {
    id: 23,
    name: "Lemper Ayam Kampung Bakar",
    price: 7000,
    category: "Jajanan Pasar",
    img: "./image/Lemper Ayam Kampung Bakar.jpeg",
    stock: 25,
    sold: 3100,
    desc: "Kue ketan putih gurih berisi suwiran daging ayam kampung yang dibumbui gurih manis, dibungkus daun pisang batu segar kemudian dibakar untuk aroma smoky yang menggugah selera.",
    reviews: [
      { user: "Justine P.", rate: 5, txt: "Aroma bakarnya enak banget, ayamnya banyak." },
      { user: "Elissa D.", rate: 4.9, txt: "Lemper ayam terenak, ketannya pulen." },
      { user: "Colette R.", rate: 5, txt: "Sangat gurih, cocok untuk teman minum teh." }
    ]
  },
  {
    id: 24,
    name: "Kue Ku Ketan Merah Manis",
    price: 4000,
    category: "Jajanan Pasar",
    img: "./image/Kue Ku Ketan Merah Manis.jpeg",
    stock: 25,
    sold: 3900,
    desc: "Kue ku tradisional berbentuk tempurung kura-kura berwarna merah terang terbuat dari tepung ketan kenyal, diisi padat dengan kacang hijau kupas tumbuk yang manis lembut.",
    reviews: [
      { user: "Aline M.", rate: 5, txt: "Kenyal dan isinya kacang hijaunya lembut." },
      { user: "Sonia V.", rate: 5, txt: "Manisnya pas, jajanan klasik yang selalu enak." },
      { user: "Nina M.", rate: 4.9, txt: "Cantik dan enak, anak-anak suka." }
    ]
  },
  {
    id: 25,
    name: "Bika Ambon Medan Premium",
    price: 7000,
    category: "Jajanan Pasar",
    img: "./image/Bika Ambon Medan Premium.jpeg",
    stock: 25,
    sold: 2100,
    desc: "Kue bika ambon khas Medan berongga serat penuh yang sempurna. Memiliki tekstur kenyal legit memikat dengan aroma harum kombinasi serai, daun jeruk, dan santan kental.",
    reviews: [
      { user: "Maya T.", rate: 4.8, txt: "Berongganya sempurna, teksturnya sangat kenyal." },
      { user: "Tari A.", rate: 4.7, txt: "Aroma rempahnya sangat wangi dan otentik." },
      { user: "Reni B.", rate: 5, txt: "Bika ambon terbaik!" }
    ]
  }
];
