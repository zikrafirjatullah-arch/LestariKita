export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface FiveRHabit {
  id: string;
  text: string;
  savedKgPerMonth: number;
}

export interface FiveRPillar {
  id: 'refuse' | 'reduce' | 'reuse' | 'recycle' | 'rot';
  number: string;
  shortLabel: string;
  title: string;
  summary: string;
  whyItMatters: string;
  monthlyPotentialKg: string;
  swaps: {
    from: string;
    to: string;
    impact: string;
  }[];
  habits: FiveRHabit[];
}

export type UpcyclingCategory = 'Semua' | 'Kaca & Dapur' | 'Tekstil' | 'Kayu & Kertas' | 'Organik';

export interface UpcyclingGuide {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<UpcyclingCategory, 'Semua'>;
  duration: string;
  difficulty: 'Pemula' | 'Menengah';
  wastePrevented: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  materials: string[];
  steps: {
    title: string;
    detail: string;
  }[];
  tip: string;
}

export interface CommunityStory {
  id: string;
  name: string;
  role: string;
  city: string;
  before: string;
  change: string;
  outcome: string;
  metric: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_zero_waste_home_1796189142360.jpg';

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '19,4 Juta Ton',
    label: 'Sampah rumah tangga per tahun',
    context: 'Proporsi terbesar timbulan nasional berasal dari sisa makanan dan kemasan sekali pakai (SIPSN).',
  },
  {
    value: '42%',
    label: 'Pengurangan timbulan domestik',
    context: 'Rata-rata penurunan volume sampah keluarga setelah 90 hari rutin memilah dan mengompos.',
  },
  {
    value: '14.800+',
    label: 'Warga aktif bergerak',
    context: 'Peserta tantangan hidup minim sampah di 28 kota dan kabupaten sepanjang tahun berjalan.',
  },
  {
    value: '86,4 Ton',
    label: 'Barang bekas diselamatkan',
    context: 'Kaca, denim, kayu palet, dan limbah dapur yang diubah menjadi produk fungsional bernilai guna.',
  },
];

export const FIVE_R_PILLARS: FiveRPillar[] = [
  {
    id: 'refuse',
    number: '01',
    shortLabel: 'Tolak',
    title: '01. Tolak (Refuse)',
    summary:
      'Langkah paling efektif dalam keberlanjutan adalah mencegah sampah masuk ke rumah sejak awal transaksi.',
    whyItMatters:
      'Kemasan sekali pakai seperti sedotan plastik, sendok pesan-antar, dan brosur cetak rata-rata dipakai kurang dari 15 menit namun mencemari tanah ratusan tahun.',
    monthlyPotentialKg: '2,8 kg / bulan',
    swaps: [
      {
        from: 'Kantong plastik kresek belanja harian',
        to: 'Tas kain lipat yang selalu disimpan di tas atau jok motor',
        impact: 'Hemat ~20 kantong/bulan',
      },
      {
        from: 'Alat makan plastik dari pesanan makanan daring',
        to: 'Nonaktifkan opsi alat makan sekali pakai saat memesan',
        impact: 'Hemat ~12 set plastik/bulan',
      },
      {
        from: 'Struk kertas & kemasan ganda berlapis',
        to: 'Pilih struk digital dan produk curah tanpa plastik dalam',
        impact: 'Hemat ~180 gram limbah kertas/bulan',
      },
    ],
    habits: [
      { id: 'r1-1', text: 'Selalu menolak sedotan dan alat makan plastik saat jajan atau pesan antar', savedKgPerMonth: 0.9 },
      { id: 'r1-2', text: 'Membawa tas belanja kain saat ke pasar tradisional maupun minimarket', savedKgPerMonth: 1.2 },
      { id: 'r1-3', text: 'Memilih struk elektronik dan menolak kantong plastik gratis di kasir', savedKgPerMonth: 0.7 },
    ],
  },
  {
    id: 'reduce',
    number: '02',
    shortLabel: 'Kurangi',
    title: '02. Kurangi (Reduce)',
    summary:
      'Beli sesuai kebutuhan nyata, perpanjang masa pakai barang, dan kurangi konsumsi berlebih yang berakhir menjadi limbah.',
    whyItMatters:
      'Setiap produk baru membawa jejak karbon tersembunyi dari proses ekstraksi bahan baku, manufaktur, hingga distribusi logistik.',
    monthlyPotentialKg: '4,1 kg / bulan',
    swaps: [
      {
        from: 'Belanja bahan makanan tanpa daftar sehingga cepat busuk',
        to: 'Rencana menu mingguan dan penyimpanan sistem FIFO di kulkas',
        impact: 'Kurangi 35% sisa makanan rumah tangga',
      },
      {
        from: 'Produk sachet ukuran mini sekali tuang',
        to: 'Isi ulang (refill) ukuran besar atau toko curah ramah lingkungan',
        impact: 'Kurangi 15–25 bungkus multilayer/bulan',
      },
      {
        from: 'Pakaian cepat saji (fast fashion) musiman',
        to: 'Pilih bahan tahan lama, rawat dengan benar, dan tukar pakaian',
        impact: 'Hemat 2.700 liter air per kaus katun',
      },
    ],
    habits: [
      { id: 'r2-1', text: 'Membuat daftar belanja mingguan agar tidak ada sayur atau lauk terbuang', savedKgPerMonth: 2.1 },
      { id: 'r2-2', text: 'Beralih dari kemasan sachet ke isi ulang (refill) untuk sabun dan kebutuhan dapur', savedKgPerMonth: 1.1 },
      { id: 'r2-3', text: 'Menerapkan jeda 48 jam sebelum membeli barang non-esensial', savedKgPerMonth: 0.9 },
    ],
  },
  {
    id: 'reuse',
    number: '03',
    shortLabel: 'Guna Ulang',
    title: '03. Guna Ulang & Upcycling (Reuse)',
    summary:
      'Ubah sudut pandang terhadap barang bekas: sebelum dibuang, perbaiki, alihfungsikan, atau serahkan ke pihak yang membutuhkan.',
    whyItMatters:
      'Memperpanjang usia pakai toples kaca, kain denim, dan kayu kemasan selama dua tahun saja mampu memangkas emisi produksi hingga separuhnya.',
    monthlyPotentialKg: '3,6 kg / bulan',
    swaps: [
      {
        from: 'Botol minum plastik sekali beli saat bepergian',
        to: 'Tumbler stainless steel dan kotak bekal kedap udara',
        impact: 'Cegah 15–24 botol PET/bulan',
      },
      {
        from: 'Toples selai dan botol saus yang langsung dibuang',
        to: 'Wadah bumbu dapur, penyimpanan biji-bijian, atau pot hidroponik',
        impact: 'Kurangi 1,5 kg limbah kaca/tahun',
      },
      {
        from: 'Pakaian sobek ringan atau celana jeans kekecilan',
        to: 'Tambal jahit (visible mending) atau jahit ulang jadi tas belanja',
        impact: 'Selamatkan 0,8 kg limbah tekstil per potong',
      },
    ],
    habits: [
      { id: 'r3-1', text: 'Membawa tumbler dan wadah makan sendiri saat membeli minuman atau makanan', savedKgPerMonth: 1.5 },
      { id: 'r3-2', text: 'Membersihkan dan memanfaatkan ulang toples kaca atau kotak kemasan bersih', savedKgPerMonth: 1.1 },
      { id: 'r3-3', text: 'Memperbaiki pakaian atau barang rusak ringan sebelum memutuskan beli baru', savedKgPerMonth: 1.0 },
    ],
  },
  {
    id: 'recycle',
    number: '04',
    shortLabel: 'Daur Ulang',
    title: '04. Daur Ulang Terpilah (Recycle)',
    summary:
      'Daur ulang hanya berhasil jika sampah bersih, kering, dan dipilah sesuai materialnya sebelum disetorkan ke bank sampah.',
    whyItMatters:
      'Di Indonesia, kertas dan plastik yang tercampur minyak atau sisa makanan kehilangan nilai daur ulangnya dan langsung berakhir di TPA.',
    monthlyPotentialKg: '3,2 kg / bulan',
    swaps: [
      {
        from: 'Satu tempat sampah tercampur untuk semua jenis limbah',
        to: 'Tiga wadah terpisah: organik, anorganik bersih, dan residu',
        impact: 'Naikkan tingkat pemulihan material hingga 75%',
      },
      {
        from: 'Membuang botol plastik masih berisi sisa cairan manis',
        to: 'Bilas singkat, keringkan, dan pipihkan sebelum disetor ke bank sampah',
        impact: 'Hemat ruang simpan 60% & higienis',
      },
      {
        from: 'Minyak jelantah dibuang ke saluran wastafel dapur',
        to: 'Kumpulkan di jerigen tertutup untuk disetor ke pengepul biodiesel atau sabun',
        impact: 'Cegah pencemaran 1.000 liter air per liter jelantah',
      },
    ],
    habits: [
      { id: 'r4-1', text: 'Memisahkan sampah anorganik bersih (plastik, kertas, logam, kaca) dari organik', savedKgPerMonth: 1.6 },
      { id: 'r4-2', text: 'Membilas dan mengeringkan kemasan sebelum disetor ke bank sampah lokal', savedKgPerMonth: 0.9 },
      { id: 'r4-3', text: 'Mengumpulkan minyak jelantah atau baterai bekas secara terpisah', savedKgPerMonth: 0.7 },
    ],
  },
  {
    id: 'rot',
    number: '05',
    shortLabel: 'Kompos',
    title: '05. Kompos & Organik (Rot)',
    summary:
      'Lebih dari separuh sampah rumah tangga Indonesia adalah limbah organik yang seharusnya kembali menyuburkan tanah, bukan membusuk di TPA.',
    whyItMatters:
      'Sisa makanan yang tertimbun tanpa oksigen di TPA menghasilkan gas metana (CH₄) yang 28 kali lebih kuat memerangkap panas dibanding CO₂.',
    monthlyPotentialKg: '6,5 kg / bulan',
    swaps: [
      {
        from: 'Kulit buah dan potongan sayur masuk kantong sampah harian',
        to: 'Komposter ember tumpuk, lubang biopori, atau keranjang Takakura',
        impact: 'Pangkas 50% berat sampah rumah tangga',
      },
      {
        from: 'Cairan pembersih lantai sintetis berbahan kimia keras',
        to: 'Fermentasi kulit jeruk & nanas menjadi Eco-Enzyme serbaguna',
        impact: 'Hemat Rp 45.000/bulan & aman bagi air tanah',
      },
      {
        from: 'Ampas kopi dan teh langsung dibuang ke tempat sampah',
        to: 'Keringkan sebagai pupuk nitrogen alami dan penyerap bau kulkas',
        impact: 'Nutrisi gratis untuk tanaman pekarangan',
      },
    ],
    habits: [
      { id: 'r5-1', text: 'Mengolah potongan sayur dan kulit buah menjadi kompos atau biopori', savedKgPerMonth: 3.8 },
      { id: 'r5-2', text: 'Membuat eco-enzyme dari kulit buah segar sisa dapur', savedKgPerMonth: 1.5 },
      { id: 'r5-3', text: 'Memanfaatkan ampas kopi dan teh sebagai penyubur tanaman pot', savedKgPerMonth: 1.2 },
    ],
  },
];

export const UPCYCLING_GUIDES: UpcyclingGuide[] = [
  {
    id: 'glass-jar-pantry',
    title: 'Toples Kaca Bekas Menjadi Rak Bumbu & Hidroponik Dapur',
    subtitle:
      'Alihfungsikan toples selai, botol madu, dan botol saus bekas menjadi sistem penyimpanan kedap udara serta pot tanaman herbal jendela.',
    category: 'Kaca & Dapur',
    duration: '25 menit',
    difficulty: 'Pemula',
    wastePrevented: 'Cegah 3,2 kg limbah kaca/tahun',
    image: '/src/assets/images/upcycle_glass_jars_1796189142456.jpg',
    imageAlt: 'Toples kaca bekas yang diubah menjadi wadah penyimpanan biji-bijian dan kebun herbal mint di ambang jendela',
    featured: true,
    materials: [
      '4–6 toples atau botol kaca bekas lengkap dengan tutupnya',
      'Air hangat, sabun cuci piring, dan 2 sdm soda kue (untuk melepas lem label)',
      'Kertas kraft bekas atau selotip kertas untuk label isi',
      'Potongan batang daun mint, kemangi, atau daun bawang segar (untuk hidroponik air)',
    ],
    steps: [
      {
        title: 'Lepas label dan bersihkan sisa lem',
        detail:
          'Rendam toples dalam air hangat bersabun selama 20 menit. Gosok sisa perekat membandel menggunakan pasta campuran soda kue dan sedikit minyak goreng hingga kaca bening sempurna.',
      },
      {
        title: 'Sterilisasi untuk wadah bahan kering',
        detail:
          'Siram bagian dalam toples dengan air mendidih lalu tiriskan terbalik di atas kain bersih sampai benar-benar kering agar beras, kacang, atau rempah tidak berjamur.',
      },
      {
        title: 'Siapkan propagasi herbal jendela',
        detail:
          'Isi toples bermulut sedang dengan air bersih hingga 3/4 tinggi. Masukkan pangkal batang kemangi atau mint sepanjang 10 cm (buang daun bagian bawah agar tidak terendam air).',
      },
      {
        title: 'Beri label tanggal dan isi',
        detail:
          'Tempelkan label sederhana pada setiap wadah bahan kering. Untuk hidroponik herbal, ganti air setiap 3 hari sekali dan letakkan di dekat jendela yang mendapat cahaya pagi.',
      },
    ],
    tip: 'Tutup toples logam yang mulai berbau rempah dapat dinetralkan dengan direndam larutan cuka makan encer selama 15 menit lalu dijemur.',
  },
  {
    id: 'denim-tote-bag',
    title: 'Celana Denim Lama Menjadi Tas Belanja Lipat & Tatakan Gelas',
    subtitle:
      'Serat katun denim yang tebal sangat ideal dijahit ulang menjadi tas pasar tahan beban berat dan tatakan meja antiselip.',
    category: 'Tekstil',
    duration: '50 menit',
    difficulty: 'Menengah',
    wastePrevented: 'Selamatkan 1,8 kg limbah tekstil/tahun',
    image: '/src/assets/images/upcycle_denim_textile_1796189143534.jpg',
    imageAlt: 'Proses menjahit ulang kain denim biru bekas dan perca linen menjadi tas belanja dan tatakan gelas di meja kayu',
    materials: [
      '1 potong celana jeans atau jaket denim bekas yang sudah tidak terpakai',
      'Kain perca katun atau linen bekas untuk pelapis saku',
      'Gunting kain, jarum jahit tebal (ukuran 16), dan benang katun kuat',
      'Penggaris dan kapur jahit',
    ],
    steps: [
      {
        title: 'Potong panel utama dari bagian kaki celana',
        detail:
          'Buka jahitan samping bagian kaki celana lalu potong dua bidang persegi panjang berukuran 36 × 40 cm. Pertahankan saku belakang celana untuk dijadikan saku luar tas.',
      },
      {
        title: 'Buat tali bahu dari pinggang celana',
        detail:
          'Potong dua strip kain selebar 8 cm sepanjang 60 cm, lipat ke dalam kedua sisinya, lalu jahit lurus di kanan-kiri agar tali kuat menahan beban belanja hingga 8 kg.',
      },
      {
        title: 'Satukan badan tas dan bentuk sudut dasar',
        detail:
          'Jahit tiga sisi panel dengan posisi bagian bagus saling berhadapan. Lipat kedua sudut bawah membentuk segitiga 6 cm lalu jahit melintang agar dasar tas bisa berdiri lebar.',
      },
      {
        title: 'Manfaatkan sisa potongan untuk tatakan gelas',
        detail:
          'Potong sisa perca berukuran 11 × 11 cm sebanyak dua lapis, jahit tepinya dengan tusuk jelujur sashiko sederhana agar tidak ada secuil pun kain terbuang.',
      },
    ],
    tip: 'Jika tidak memiliki mesin jahit, gunakan tusuk balik (backstitch) dengan tangan menggunakan benang nilon atau benang sulam 3 helai agar sambungan tetap kokoh.',
  },
  {
    id: 'wood-cardboard-organizer',
    title: 'Kayu Palet & Kardus Tebal Menjadi Organizer Meja Kerja',
    subtitle:
      'Kombinasikan kardus paket bergelombang ganda dan sisa kayu kemasan untuk merapikan buku, alat tulis, serta pot sukulen mini.',
    category: 'Kayu & Kertas',
    duration: '40 menit',
    difficulty: 'Pemula',
    wastePrevented: 'Cegah 2,6 kg limbah kardus & kayu/tahun',
    image: '/src/assets/images/upcycle_wood_cardboard_1796189144902.jpg',
    imageAlt: 'Organizer meja kerja, penahan buku, dan pot sukulen buatan tangan dari kayu bekas dan kardus tebal',
    materials: [
      'Kardus paket tebal (double wall) bekas pengiriman',
      'Potongan kayu palet atau papan pinus bekas ukuran kecil',
      'Amplas halus grit 180–240, lem kayu PVA, dan cutter tajam',
      'Penggaris besi untuk hasil potongan presisi',
    ],
    steps: [
      {
        title: 'Haluskan kayu bekas dengan amplas',
        detail:
          'Pastikan tidak ada paku tersisa pada potongan kayu palet. Amplas searah serat kayu hingga permukaan halus dan aman disentuh tanpa serpihan.',
      },
      {
        title: 'Rancang dan potong sekat kardus berlapis',
        detail:
          'Ukur tinggi kotak pensil dan buku catatan Anda. Rekatkan dua lapis kardus dengan arah gelombang saling tegak lurus menggunakan lem PVA agar dinding sekat kaku seperti papan tipis.',
      },
      {
        title: 'Rakit rangka luar dan sekat dalam',
        detail:
          'Tempelkan dinding luar kayu dengan lem kayu lalu jepit dengan beban buku selama 2 jam hingga kering merata. Selipkan sekat kardus secara presisi di bagian dalam.',
      },
      {
        title: 'Lindungi permukaan dengan bahan alami',
        detail:
          'Oleskan sedikit minyak biji rami atau lilin lebah tipis pada bagian kayu agar tahan lembap dan mempertegas corak alami kayunya.',
      },
    ],
    tip: 'Gunakan kardus dengan sisi tanpa cetakan tinta di bagian luar agar tampilan organizer terlihat bersih dan menyatu dengan ruang belajar.',
  },
  {
    id: 'eco-enzyme-cleaner',
    title: 'Kulit Buah Sisa Dapur Menjadi Eco-Enzyme Pembersih Alami',
    subtitle:
      'Fermentasi sederhana 1:3:10 mengubah kulit jeruk, nanas, dan apel menjadi cairan pembersih lantai, pencuci piring, serta pupuk organik.',
    category: 'Organik',
    duration: '20 menit (fermentasi 90 hari)',
    difficulty: 'Pemula',
    wastePrevented: 'Olah 12 kg limbah organik/tahun',
    image: '/src/assets/images/upcycle_eco_enzyme_1796189145460.jpg',
    imageAlt: 'Botol fermentasi eco-enzyme buatan sendiri dari kulit jeruk dan gula aren di atas meja dapur',
    materials: [
      '100 gram gula aren, gula merah, atau molase (bukan gula pasir putih)',
      '300 gram kulit buah segar mentah (jeruk, lemon, nanas, pepaya, atau apel)',
      '1 liter air bersih (air sumur, air hujan, atau air keran yang diendapkan 24 jam)',
      'Wadah plastik bertutup ulir lebar atau toples kaca dengan katup pelepas gas',
    ],
    steps: [
      {
        title: 'Larutkan gula merah dengan perbandingan 1 : 3 : 10',
        detail:
          'Masukkan 1 liter air ke dalam wadah berukuran minimal 1,5 liter (sisakan ruang udara 30% untuk gas fermentasi). Larutkan 100 gram gula merah hingga rata.',
      },
      {
        title: 'Potong kecil bahan organik segar',
        detail:
          'Iris 300 gram kulit buah dan potongan sayur mentah (hindari bahan berminyak, daging, atau busuk) menjadi ukuran 2–3 cm agar ekstraksi enzim berlangsung optimal.',
      },
      {
        title: 'Catat tanggal panen dan keluarkan gas rutin',
        detail:
          'Tutup rapat wadah dan tempel label tanggal pembuatan serta tanggal panen (3 bulan kemudian). Selama 2 minggu pertama, buka tutup perlahan 1 kali sehari untuk membuang gas fermentasi.',
      },
      {
        title: 'Saring dan encerkan saat pemakaian',
        detail:
          'Setelah 90 hari, cairan berwarna cokelat keemasan beraroma asam segar siap disaring. Campurkan 1 tutup botol eco-enzyme ke dalam setengah ember air untuk mengepel lantai bebas bahan kimia keras.',
      },
    ],
    tip: 'Ampas buah hasil saringan eco-enzyme jangan dibuang—haluskan untuk membersihkan saluran wastafel atau kubur di pot sebagai kompos kaya mikroba.',
  },
  {
    id: 'jelantah-soap-bar',
    title: 'Minyak Jelantah Rumah Tangga Menjadi Sabun Cuci Kain & Perabot',
    subtitle:
      'Panduan aman menyaring minyak goreng bekas pakai menjadi sabun cuci padat yang ampuh mengangkat noda kerah dan minyak piring tanpa mencemari selokan.',
    category: 'Organik',
    duration: '60 menit (curing 4 minggu)',
    difficulty: 'Menengah',
    wastePrevented: 'Cegah pencemaran 4.000 L air/tahun',
    materials: [
      '500 ml minyak jelantah yang sudah disaring dan dijernihkan dengan arang aktif',
      '68 gram soda api (NaOH) murni dan 165 ml air dingin',
      'Sarung tangan karet, masker, kacamata pelindung, dan wadah plastik tahan panas (PP5)',
      'Cetakan silikon atau kotak susu karton bekas sebagai cetakan sabun',
    ],
    steps: [
      {
        title: 'Jernihkan minyak jelantah semalaman',
        detail:
          'Saring minyak dengan kain kasa halus, lalu rendam 3–4 potong arang kayu bersih selama 24 jam untuk menyerap bau masakan dan warna gelap.',
      },
      {
        title: 'Buat larutan alkali secara aman di ruang terbuka',
        detail:
          'Selalu tuangkan soda api perlahan ke dalam air (jangan sebaliknya) sambil diaduk perlahan hingga larut dan suhu turun ke 35–40°C.',
      },
      {
        title: 'Aduk hingga fase trace dan tuang ke cetakan bekas',
        detail:
          'Tuang larutan alkali ke minyak jelantah lalu aduk konstan 15–20 menit hingga mengental seperti adonan puding. Tuang ke kotak susu karton bekas yang sudah dicuci bersih.',
      },
      {
        title: 'Potong dan diamkan masa curing 4 minggu',
        detail:
          'Setelah 24–48 jam mengeras, potong sabun dan angin-anginkan di tempat teduh selama 4 minggu hingga pH aman digunakan untuk mencuci kain lap dan peralatan dapur.',
      },
    ],
    tip: 'Sabun dari minyak jelantah dikhususkan untuk mencuci peralatan rumah tangga dan pakaian kotor—bukan untuk kulit wajah atau tubuh.',
  },
];

export const COMMUNITY_STORIES: CommunityStory[] = [
  {
    id: 'story-bandung',
    name: 'Nadia Kusumawardhani',
    role: 'Koordinator Bank Sampah Melati 04',
    city: 'Bandung, Jawa Barat',
    before:
      'Sebelumnya, 45 kepala keluarga di RW kami mengeluarkan rata-rata dua kantong sampah campuran per rumah setiap dua hari sekali tanpa pemilahan.',
    change:
      'Kami mengadakan lokakarya komposter ember tumpuk dari ember cat bekas serta jadwal setor anorganik bersih setiap Minggu pagi.',
    outcome:
      'Dalam 4 bulan, pengiriman sampah residu ke TPS turun lebih dari separuh dan kas warga bertambah Rp 3,8 juta dari penjualan material terpilah.',
    metric: '−54% residu TPS dalam 4 bulan',
  },
  {
    id: 'story-yogyakarta',
    name: 'Bagas Prakoso',
    role: 'Pengajar & Penggerak Kebun Komunitas',
    city: 'Sleman, DI Yogyakarta',
    before:
      'Kantin sekolah dan ruang prakarya menghasilkan tumpukan kardus bekas, botol kaca minuman, serta sisa buah kupas setiap pekan.',
    change:
      'Siswa diajak mengubah kardus dan kayu bekas jadi rak buku kelas, sementara kulit buah difermentasi menjadi eco-enzyme pembersih lantai sekolah.',
    outcome:
      'Sekolah menghemat 60% anggaran pembersih kimia tahunan sekaligus menjadikan pemanfaatan barang bekas bagian dari proyek belajar rutin.',
    metric: '320 kg limbah dialihfungsikan / semester',
  },
];
