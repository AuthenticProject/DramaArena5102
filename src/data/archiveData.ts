import type { ShowCategoryData, CommitteeGroup, BudgetItem, SponsorTier } from '../types';
import { importImage, importRef, assetUrl } from '../utils/assetHelpers';

export interface TimelineEntry {
  id: string;
  folio: string;
  date: string;
  title: string;
  desc: string;
  status: 'selesai' | 'berlangsung' | 'terjadwal';
  image?: string;
  stampCode: string;
}

export interface DocumentaryPhoto {
  id: string;
  title: string;
  category:
    | 'Preparation'
    | 'Rehearsal'
    | 'Stage and Set'
    | 'Costume and Makeup'
    | 'Decoration'
    | 'Technical Production'
    | 'Team Moments';
  src: string;
  caption: string;
  sourceLabel: string;
}

export interface ArchiveGalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Dokumenter' | 'Identitas Visual' | 'Guideline' | 'Atribut';
  src: string;
  caption: string;
  archiveCode: string;
}

// ── 1. BRAND & EVENT METADATA (VERIFIED FROM SOURCE) ──
export const ARCHIVE_META = {
  title: 'DRAMA ARENA 5102',
  subtitle: 'PAGELARAN SENI AKBAR',
  institution: "Siswa Kelas 5 Kulliyatu-l-Mu'allimin Al-Islamiyah (KMI) Pondok Modern Darussalam Gontor",
  academicYear: '1448–1449 H / 2027–2028 M',
  estLabel: 'Est. 2027',
  motto: 'Teguh dalam perjuangan, Utuh dalam kebersamaan.',
  participantsCount: '450',
  audienceEstimate: '6.000+',
  budgetTotal: 'Rp 550.866.000',
  proposalNote: 'Data sementara mengacu pada Draf Proposal Drama Arena 5102 (belum final).',
  themeWord: 'SADAR',
  themeQuestions: [
    'Sadar, Ke Pondok apa yang kau cari?',
    'Sadar, akan nilai-nilai perjuangan.',
    'Sadar, dan utuh dalam kebersamaan.',
  ],
  idePokok: 'Sebesar keinsyafanmu, sebesar itu pula keuntunganmu.',
  falsafah: 'Jer Basuki Mawa Beya',
  falsafahMeaning: 'Setiap keberhasilan membutuhkan pengorbanan.',
  mahfudzotArabic: 'بِقَدْرِ الْكَدِّ تُكْتَسَبُ الْمَعَالِي',
  mahfudzotLatin: "Biqadril kaddi tuktasabul ma'aaliy.",
  secretariat: {
    contactPerson: 'Kaka Satria Nuradityanto',
    phone: '0813-8592-5803',
    whatsapp: '6281385925803',
    secondaryContactPerson: 'Muhammad Syauqi Romadhon',
    secondaryPhone: '0853-2055-0465',
    secondaryWhatsapp: '6285320550465',
    email: 'dramaarena5102@gontor.ac.id',
    bankName: 'BRI',
    bankAccount: '0070-01-000315-56-7',
    bankHolder: 'Panitia Drama Arena Gontor',
    location: 'Pondok Modern Darussalam Gontor, Kampus Pusat Ponorogo, Jawa Timur 63472',
  },
};

export const OFFICIAL_PALETTE = [
  {
    name: 'Navy Blue',
    hex: '#053765',
    rgb: '5, 55, 101',
    meaning: 'Kedalaman kesadaran, keteguhan jiwa, dan kewibawaan kepemimpinan santri.',
    seal: importImage('wax-seal-navy.png'),
    card: importImage('color-card-navy.png'),
  },
  {
    name: 'Green Teal',
    hex: '#026f7a',
    rgb: '2, 111, 122',
    meaning: 'Ketenangan batin, kedamaian spiritual, dan keharmonisan seni Islam.',
    seal: importImage('wax-seal-teal.png'),
    card: importImage('color-card-teal.png'),
  },
  {
    name: 'Bone White',
    hex: '#EDE8E2',
    rgb: '237, 232, 226',
    meaning: 'Kemurnian niat, kejujuran hati, dan kanvas catatan sejarah perjuangan.',
    seal: importImage('wax-seal-bone.png'),
    card: importImage('color-card-bone.png'),
  },
  {
    name: 'Golden Metal',
    hex: '#B58A3C',
    rgb: '181, 138, 60',
    meaning: 'Kemuliaan hasil pengorbanan yang lahir dari keinsyafan sejati.',
    seal: importImage('wax-seal-gold.png'),
    card: importImage('color-card-gold.png'),
  },
];

// ── 2. PHILOSOPHY NARRATIVE PILLARS ──
export const PHILOSOPHY_PILLARS = [
  {
    num: '01',
    title: 'Keinsyafan sebagai Dasar Perjuangan',
    body: 'Keinsyafan atau kesadaran adalah dasar perjuangan, dan perjuangan adalah jalan menuju keberhasilan. Besarnya hasil yang diperoleh seseorang bergantung pada kedalaman kesadarannya dalam memahami nilai, tujuan, dan tanggung jawab dari setiap perjuangan.',
  },
  {
    num: '02',
    title: 'Perjuangan sebagai Jalan Keberhasilan',
    body: 'Seseorang yang berjuang tanpa kesadaran hanya akan melihat perjuangan sebagai beban. Sebaliknya, santri yang berjuang dengan penuh keinsyafan memahami bahwa setiap kesulitan merupakan proses bernilai pembelajaran tinggi.',
  },
  {
    num: '03',
    title: 'Pengorbanan sebagai Bagian Proses',
    body: 'Sebagaimana falsafah Jer Basuki Mawa Beya — setiap keberhasilan membutuhkan pengorbanan. Keuntungan yang dimaksud bukan semata keberhasilan lahiriah, melainkan bertambahnya ilmu, pengalaman, dan pendewasaan diri.',
  },
  {
    num: '04',
    title: 'Kebersamaan sebagai Kekuatan',
    body: 'Perjuangan Drama Arena bukanlah panggung individu, melainkan peleburan ego ratusan santri dalam satu barisan ukhuwah yang saling menguatkan dari masa persiapan hingga malam pementasan.',
  },
  {
    num: '05',
    title: 'Kemuliaan sebagai Hasil Bernilai',
    body: 'Biqadril kaddi tuktasabul ma’aaliy: sadar untuk berjuang, berjuang untuk berhasil; dan ketika berhasil dengan keikhlasan, kemuliaan akan datang menyertai.',
  },
];

export const THREE_MOTOS = [
  {
    num: '01',
    title: 'Sadar dalam perjuangan, Utuh dalam kebersamaan',
    desc: 'Kesadaran batin yang utuh bahwa perjuangan bukan semata panggung pertunjukan, melainkan peleburan ego demi ukhuwah Islamiyah.',
    code: 'DA5102-M01',
  },
  {
    num: '02',
    title: 'Teguh dalam perjuangan, Utuh dalam kebersamaan',
    desc: 'Keteguhan komitmen dan ketahanan mental santri saat menghadapi setiap rintangan menuju persembahan mahakarya terbaik.',
    code: 'DA5102-M02',
  },
  {
    num: '03',
    title: 'Sadar akan nilai kebersamaan, tumbuhkan semangat perjuangan',
    desc: 'Menumbuhkan kobaran api semangat perjuangan yang berakar dari persaudaraan suci dan keikhlasan beramal tanpa pamrih.',
    code: 'DA5102-M03',
  },
];

// ── 3. THE JOURNEY / TIMELINE (PRESERVED + EASY TO UPDATE) ──
export const JOURNEY_TIMELINE: TimelineEntry[] = [
  {
    id: 'tl-01',
    folio: 'ARSIP 01',
    date: "Sya'ban 1448 H",
    title: 'Musyawarah & Pembentukan Panitia',
    desc: 'Pemilihan struktur kepanitiaan Drama Arena 5102 serta perumusan konsep utama, ide pokok, tema SADAR, dan penyusunan draf proposal.',
    status: 'selesai',
    image: importImage('vintage-typewriter-da5102.png'),
    stampCode: 'PMDG-SYB-1448',
  },
  {
    id: 'tl-02',
    folio: 'ARSIP 02',
    date: 'Syawwal 1448 H',
    title: 'Latihan Intensif & Pembangunan Dekorasi',
    desc: 'Pemantapan koreografi seni musik, teater, tari, dan multimedia sekaligus perakitan struktur panggung serta ornamen dekorasi.',
    status: 'berlangsung',
    image: importImage('photo 1.png'),
    stampCode: 'PMDG-SYW-1448',
  },
  {
    id: 'tl-03',
    folio: 'ARSIP 03',
    date: "Dzulqo'dah 1448 H",
    title: 'Gladi Bersih & Gelar Peralatan',
    desc: 'Uji terpadu tata suara, tata cahaya, multimedia, serta penyelarasan alur panggung menjelang malam puncak.',
    status: 'terjadwal',
    image: importImage('building.png'),
    stampCode: 'PMDG-DZQ-1448',
  },
  {
    id: 'tl-04',
    folio: 'ARSIP 04',
    date: 'Tahun Ajaran 1448–1449 H',
    title: 'Malam Puncak Drama Arena 5102',
    desc: 'Pementasan Pagelaran Seni Akbar 450 siswa kelas 5 KMI Pondok Modern Darussalam Gontor di hadapan lebih dari 6.000 penonton.',
    status: 'terjadwal',
    image: importImage('photo 2.png'),
    stampCode: 'PMDG-DA-5102',
  },
];

// ── 4. COMMITTEE DIRECTORY & BUDGET (DRAF PROPOSAL DA 5102) ──
export const COMMITTEE_DATA: CommitteeGroup[] = [
  { role: 'Penanggung Jawab', names: ['Kaka Satria Nuradityanto'] },
  { role: 'Ketua', names: ['Hammad Fida Rahman', 'Adha Eka Ramadhani', 'Husni Annurani Marekhan'] },
  { role: 'Sekretaris', names: ['Luthfi Abdillah Noor Arifin', 'Kaan Danang Wong Aydin', 'Muhammad Irsyadil Umam', 'Muhammad Nashir Azzuhri', 'Muhammad Adib Al-Hazmi', 'Aqil Ibnu Labib', 'Zaky Ahmad Faisal'] },
  { role: 'Bendahara', names: ['Muhammad Syauqi Romadhon', 'Rafly Yarhan Sulaiman'] },
  { role: 'Tim Kreatif', names: ["Muhammad 'Azzam Asy-Syauqi", 'Muhamad Ilyas Abdillah', 'Muhammad Raghib Musyafa', 'M Yusuf Al Qordowi Siregar', 'Ridzky Anugerah Effendi', 'Muhammad Fakhri As Syujai', 'Muhammad Auf Zabarjadiy', 'Agheea Gheelwana Huda', 'Muhammad Rendy Raihan N.', 'Pahmi Idris', 'Reedho Muhammad Fathan', 'Alfian Ramadhan', 'Muhammad Syafiq Musyafa', 'Rafi Kalima Gunaryanto', 'Rafiq Alfarizi'] },
  { role: 'Multimedia', names: ['Luthfi Nurfauzan', 'Kurnia Akbar Auliya Lubis', 'Muhammad Fathi Salim', 'Rio Kyotaka', 'Muhammad Muflih Fathin'] },
  { role: 'Humas', names: ['Djean Andrea Kurnia', 'Rico Farizan', 'Muhammad Hafidz Ahsani', 'Achmad Ghovva Marshandi Abi'] },
  { role: 'Publikasi', names: ['Alwan Zahid Bibra Agusta', 'Muhammad Dzulfiqar Sirajudin', 'M. Haidar Zaky Abdillah Latief', 'Habib Al Hasyir', 'Zarofi Hawari'] },
  { role: 'Konsumsi', names: ['Rizky Aditia', 'Malcom Gymnastiar Gilang Ramadhan', 'Bramantio Drajat Abdi Nugroho'] },
  { role: 'Properti', names: ['Muhammad Ihza Ziaulhaq', 'Muhammad Ali Al Khaidar', 'M. Umar Hakimi Bin Musleh'] },
  { role: 'Dekorasi', names: ['Rendy Jamaluddin', 'M. Iqbal Habibi Arrasyq', 'Rahmat Isnaini Farhan', 'Zaky Dzulkarnain', 'Agus Setyo Budi'] },
  { role: 'Sponsorship', names: ['Hadi Azhari Romadhon', 'Ahmad Rifki Humaidi', 'Ridwan Maulana', 'Muhammad Syakir Al Fadhil', 'Zaki Hisyam'] },
  { role: 'Bazaar', names: ['Muhammad Rizky', 'Mazda Shofiyulloh', "Muhammad Faturrahman Faa'iz Ramadhan", 'Muhammad Sukri Fuadi', 'Bahrul Ulum', 'Muhammad Luthfi Ulinnuha', 'Muhammad Rizqy Fahlevi'] },
  { role: 'Kostum', names: ['Radhien Achmad Satya Wicaksana', 'Muhammad Nabil Bachtiar', 'Fakhru Ramadhan AlHaitami', 'Ahmad Fardan Alfalaq', 'Muhammad Yusuf Habibie'] },
  { role: 'Lighting', names: ['Abdul Karim Naufal Dafa', 'Jajang Nurjaman', 'Sanudin'] },
  { role: 'Sound', names: ['M. Adlan Ash-Shidiq', 'Raihan Fatihul Ihsan', 'Muhammad Hafidz Nurrohim', 'Andhika Ihsan Pratama', 'Agio Abrah Yudha'] },
];

export const BUDGET_ITEMS: BudgetItem[] = [
  { no: 1, section: 'Sekretaris', amount: 'Rp 33.795.000', raw: 33795000 },
  { no: 2, section: 'Bendahara', amount: 'Rp 2.105.000', raw: 2105000 },
  { no: 3, section: 'Elektro', amount: 'Rp 28.790.000', raw: 28790000 },
  { no: 4, section: 'Dekorasi', amount: 'Rp 55.569.000', raw: 55569000 },
  { no: 5, section: 'Divisi Acara', amount: 'Rp 23.670.000', raw: 23670000 },
  { no: 6, section: 'Konsumsi', amount: 'Rp 79.330.000', raw: 79330000 },
  { no: 7, section: 'Properti', amount: 'Rp 42.216.000', raw: 42216000 },
  { no: 8, section: 'Pertamanan', amount: 'Rp 22.751.000', raw: 22751000 },
  { no: 9, section: 'Sound System', amount: 'Rp 2.765.000', raw: 2765000 },
  { no: 10, section: 'Sponsorship', amount: 'Rp 500.000', raw: 500000 },
  { no: 11, section: 'Humas', amount: 'Rp 182.000.000', raw: 182000000 },
  { no: 12, section: 'Kostum', amount: 'Rp 70.000.000', raw: 70000000 },
  { no: 13, section: 'Fotografi', amount: 'Rp 6.000.000', raw: 6000000 },
  { no: 14, section: 'Jurnalistik', amount: 'Rp 1.375.000', raw: 1375000 },
];

// ── 5. BEHIND THE CURTAIN — DOCUMENTARY ARCHIVE ──
export const DOCUMENTARY_PHOTOS: DocumentaryPhoto[] = [
  {
    id: 'doc-prep-1',
    title: 'Perancangan Konsep & Arsip Utama',
    category: 'Preparation',
    src: importImage('vintage-typewriter-da5102.png'),
    caption: 'Penyusunan draf konsep, manifesto, dan tata kelola arsip resmi oleh tim sekretariat dan kreatif.',
    sourceLabel: 'Arsip Sekretariat 5102',
  },
  {
    id: 'doc-stage-1',
    title: 'Balai Pertemuan & Arena Pementasan',
    category: 'Stage and Set',
    src: importImage('building.png'),
    caption: 'Lokasi bersejarah Pondok Modern Darussalam Gontor sebagai pusat pementasan mahakarya santri.',
    sourceLabel: 'Dokumentasi Lokasi PMDG',
  },
  {
    id: 'doc-stage-2',
    title: 'Konstruksi Panggung Utama',
    category: 'Stage and Set',
    src: importImage('photo 1.png'),
    caption: 'Dokumentasi tata panggung akbar dengan detail arsitektural dan pencahayaan.',
    sourceLabel: 'Arsip Panggung DA',
  },
  {
    id: 'doc-team-1',
    title: 'Kebersamaan Santri & Penonton',
    category: 'Team Moments',
    src: importImage('photo 2.png'),
    caption: 'Ribuan santri dan tamu undangan bersatu dalam suasana keutuhan kebersamaan.',
    sourceLabel: 'Dokumentasi Lapangan',
  },
  {
    id: 'doc-costume-1',
    title: 'Seragam Dinas Resmi Panitia',
    category: 'Costume and Makeup',
    src: importImage('workshirt.png'),
    caption: 'Workshirt resmi panitia Drama Arena 5102 dengan bordir lambang identitas.',
    sourceLabel: 'Divisi Kostum & Atribut',
  },
  {
    id: 'doc-tech-1',
    title: 'Eksplorasi Visual & Multimedia',
    category: 'Technical Production',
    src: importImage('retro-mac-branding.png'),
    caption: 'Pengembangan sistem grafis, tipografi, dan tata visual pendukung pertunjukan.',
    sourceLabel: 'Divisi Multimedia 5102',
  },
  {
    id: 'doc-reh-1',
    title: 'Catatan Dokumentasi Lapangan I',
    category: 'Rehearsal',
    src: importRef('WhatsApp Image 2026-11-12 at 19.50.40.jpeg'),
    caption: 'Rekaman proses latihan dan koordinasi lapangan panitia Drama Arena 5102.',
    sourceLabel: 'Arsip Lapangan',
  },
  {
    id: 'doc-dec-1',
    title: 'Catatan Dokumentasi Dekorasi',
    category: 'Decoration',
    src: importRef('WhatsApp Image 2026-11-12 at 19.50.41.jpeg'),
    caption: 'Pengerjaan ornamen dan elemen dekorasi panggung oleh bagian dekorasi dan properti.',
    sourceLabel: 'Divisi Dekorasi',
  },
];

// ── 6. THE PERFORMANCE — SHOWS & FOUR PILLARS ──
export const PERFORMANCE_PILLARS = [
  { number: '01', title: 'EDUCATING', subtitle: 'Pendidikan & Nilai Islam', desc: 'Pementasan yang sarat pesan moral, penanaman jiwa kepemimpinan, kedisiplinan, dan pembentukan karakter santri.' },
  { number: '02', title: 'ENTERTAINING', subtitle: 'Hiburan & Kreativitas', desc: 'Sajian seni budaya penuh kehangatan, dinamika pertunjukan yang energik, dan penampilan atraktif.' },
  { number: '03', title: 'ELEGANT', subtitle: 'Estetika & Keindahan', desc: 'Tatanan panggung megah, arsitektur latar, pencahayaan artistik, serta desain busana dan properti berkelas.' },
  { number: '04', title: 'ENJOYABLE', subtitle: 'Kenyamanan & Apresiasi', desc: 'Harmonisasi musik, tari, teater, dan rupa yang menghadirkan kesan mendalam bagi seluruh hadirin.' },
];

export const SHOWS_DATA: ShowCategoryData[] = [
  {
    id: 'show-musik',
    number: '01',
    category: 'SENI MUSIK',
    title: 'Harmoni Musikal 5102',
    items: ['Hadrah', 'Nasyid', 'Paduan Suara', 'Gema Shalawat', 'Akustik', 'Band 5102'],
    img: importImage('photo 1.png'),
  },
  {
    id: 'show-teater',
    number: '02',
    category: 'SENI TEATER',
    title: 'Pementasan Drama Utama',
    items: ['Drama 5102', 'Pantomim', 'Teatrikal Puisi'],
    img: importImage('building.png'),
  },
  {
    id: 'show-tari',
    number: '03',
    category: 'SENI TARI',
    title: 'Koreografi Nusantara & Modern',
    items: ['Tari Saman Aceh', 'Tari Campursari', 'Tari Singa Depok', 'Tari Timur', 'Tari Dayak', 'Tari Zapin', 'Tari India', 'Tari Modern'],
    img: importImage('photo 2.png'),
  },
  {
    id: 'show-rupa',
    number: '04',
    category: 'SENI RUPA & MULTIMEDIA',
    title: 'Visual Art & Multimedia',
    items: ['Grand Opening', 'Iklan Pendidikan', 'Video Motivasi', 'Trailer DA 5102', 'Grand Closing'],
    img: importImage('retro-mac-branding.png'),
  },
];

// ── 7. FRAGMENTS OF MEMORY — GALLERY ARCHIVE ──
export const ARCHIVE_GALLERY: ArchiveGalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Panggung Utama Pagelaran',
    subtitle: 'Dokumentasi Tata Panggung',
    category: 'Dokumenter',
    src: importImage('photo 1.png'),
    caption: 'Kemegahan struktur panggung dan tata cahaya karya santri kelas 5 KMI.',
    archiveCode: 'DA-DOC-01',
  },
  {
    id: 'gal-02',
    title: 'Lautan Kebersamaan Penonton',
    subtitle: 'Dokumentasi Malam Pementasan',
    category: 'Dokumenter',
    src: importImage('photo 2.png'),
    caption: 'Kebersamaan ribuan santri, guru, dan hadirin yang memadati arena pagelaran.',
    archiveCode: 'DA-DOC-02',
  },
  {
    id: 'gal-03',
    title: 'Balai Pertemuan Pondok Modern',
    subtitle: 'Arsitektur Pusaka Gontor',
    category: 'Dokumenter',
    src: importImage('building.png'),
    caption: 'Gedung bersejarah yang menjadi saksi perjalanan panjang pentas seni santri.',
    archiveCode: 'DA-DOC-03',
  },
  {
    id: 'gal-04',
    title: 'Key Visual Amplop & Segel Emas',
    subtitle: 'Slide 12 Panduan Resmi',
    category: 'Identitas Visual',
    src: importImage('key-visual-envelope.png'),
    caption: 'Amplop hijau toska bersegel lilin emas yang melambangkan arsip rahasia perjuangan.',
    archiveCode: 'DA-VIS-01',
  },
  {
    id: 'gal-05',
    title: 'Logo Resmi Drama Arena 5102',
    subtitle: 'Lambang Utama 5102',
    category: 'Identitas Visual',
    src: importImage('logo-da-biru.png'),
    caption: 'Monogram huruf D & A dalam bingkai prangko sebagai sarana menyampaikan pesan.',
    archiveCode: 'DA-VIS-02',
  },
  {
    id: 'gal-06',
    title: 'Stempel Pos Resmi DA 5102',
    subtitle: 'Postmark Identitas 5102',
    category: 'Identitas Visual',
    src: importImage('stamp-da5102.png'),
    caption: 'Stempel pos resmi bergelombang dengan monogram DA 5102 di bagian tengah.',
    archiveCode: 'DA-VIS-03',
  },
  {
    id: 'gal-07',
    title: 'Tipografi Prangko DA 5102',
    subtitle: 'Secondary Stamp Letters',
    category: 'Identitas Visual',
    src: importImage('typography-stamps.png'),
    caption: 'Koleksi huruf prangko filateli berornamen floral arabesque.',
    archiveCode: 'DA-VIS-04',
  },
  {
    id: 'gal-08',
    title: 'Workshirt Resmi Panitia',
    subtitle: 'Seragam Dinas 5102',
    category: 'Atribut',
    src: importImage('workshirt.png'),
    caption: 'Seragam dinas resmi panitia Drama Arena 5102.',
    archiveCode: 'DA-ATR-01',
  },
  {
    id: 'gal-09',
    title: 'Slide 01 — Main Concept',
    subtitle: 'Panduan Identitas Visual',
    category: 'Guideline',
    src: importRef('slide-01-main-concept.jpg'),
    caption: 'Folder tab arsip konsep utama Drama Arena 5102.',
    archiveCode: 'DA-GDL-01',
  },
  {
    id: 'gal-10',
    title: 'Slide 02 — Ide Pokok',
    subtitle: 'Panduan Identitas Visual',
    category: 'Guideline',
    src: importRef('slide-02-ide-pokok.jpg'),
    caption: 'Penjabaran ide pokok dan mahfudzot Biqadril Kaddi Tuktasabul Ma’aaliy.',
    archiveCode: 'DA-GDL-02',
  },
  {
    id: 'gal-11',
    title: 'Slide 04 — Tiga Moto',
    subtitle: 'Panduan Identitas Visual',
    category: 'Guideline',
    src: importRef('slide-04-moto.jpg'),
    caption: 'Tiga tiket perforasi moto perjuangan Drama Arena 5102.',
    archiveCode: 'DA-GDL-04',
  },
  {
    id: 'gal-12',
    title: 'Slide 10 — Palet Warna & Segel',
    subtitle: 'Panduan Identitas Visual',
    category: 'Guideline',
    src: importRef('slide-10-color-palette.jpg'),
    caption: 'Spesifikasi resmi palet warna Navy Blue, Green Teal, Bone White, Golden Metal.',
    archiveCode: 'DA-GDL-10',
  },
];

// ── 8. SPONSORSHIP TIERS (DRAF PROPOSAL DA 5102 — TOTAL Rp 550.866.000) ──
export const SPONSOR_TIERS: SponsorTier[] = [
  {
    tier: 'BRONZE',
    pct: '10%',
    amount: 'Rp 55.086.600',
    perks: [
      'Logo ukuran kecil di media cetak dan digital',
      'Logo ukuran kecil di kaos Drama Arena',
      'Logo ukuran kecil di salah satu suvenir pilihan Drama Arena',
    ],
  },
  {
    tier: 'SILVER',
    pct: '30%',
    amount: 'Rp 165.259.800',
    perks: [
      'Logo ukuran sedang di semua media cetak',
      'Logo di gantungan kunci dan event gate',
      'Logo ukuran sedang di kaos, jaket, videotron, dan media publikasi online',
    ],
  },
  {
    tier: 'GOLD',
    pct: '50%',
    amount: 'Rp 275.433.000',
    popular: true,
    badge: 'UTAMA / EKSKLUSIF',
    perks: [
      'Logo ukuran besar di semua media publikasi',
      'Logo di gantungan kunci, kaos, topi, jaket, dan merchandise lainnya',
      'Tayangan iklan perusahaan sebelum acara',
      'Status media sosial setiap hari',
    ],
  },
  {
    tier: 'SPONSOR PRIBADI',
    pct: 'Sukarela',
    amount: 'Nominal Bebas & Ikhlas',
    perks: [
      'Dana bantuan tanpa batasan nominal dan/atau dalam bentuk apa pun secara ikhlas',
      'Untuk mendukung Pagelaran Seni Drama Arena Siswa Kelas 5 KMI',
      'Pilihan dapat berubah sesuai kesepakatan dengan panitia',
    ],
  },
];

export const AUDIO_TRACK = {
  title: 'Teruslah Percaya',
  subtitle: 'OST Drama Arena 5102',
  url: assetUrl('Teruslah%20Percaya%20-%20Official%20Music%20Video%20-%20(OST%20Percaya%20Asa%20Short%20Movie).mp3'),
};
