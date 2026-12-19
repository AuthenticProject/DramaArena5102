/**
 * Utility helper functions for assets resolution and srcset generation.
 */

export const getBaseUrl = (): string => {
  const base = import.meta.env.BASE_URL;
  if (!base || base === './' || base === '/') return '.';
  return base.replace(/\/+$/, '');
};

/**
 * Universal safe asset URL resolver.
 * Handles both development, local preview, and GitHub Pages paths.
 */
export function assetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const clean = path.replace(/^\/+/, '');
  const base = getBaseUrl();
  return `${base}/${clean}`;
}

/**
 * Resolves an asset path within the `public/aset/` folder.
 */
export function importImage(name: string): string {
  const clean = name.replace(/^\/?(aset\/)?/, '');
  return assetUrl(`aset/${clean}`);
}

/**
 * Resolves an asset path within the `public/referensi/` folder.
 */
export function importRef(name: string): string {
  const clean = name.replace(/^\/?(referensi\/)?/, '');
  return assetUrl(`referensi/${clean}`);
}

export interface DAAsset {
  id: string;
  name: string;
  file: string;
  category: 'logo' | 'guideline' | 'photo' | 'typography' | 'color' | 'merchandise';
  title: string;
  subtitle: string;
  description: string;
  dimensions: { width: number; height: number };
}

export const ALL_ASSETS: DAAsset[] = [
  // ── 1. LOGOS & EMBLEMS ──
  {
    id: 'logo-resmi',
    name: '002.Logo_Biru.png',
    file: 'aset/002.Logo_Biru.png',
    category: 'logo',
    title: 'Logo Resmi Drama Arena 5102',
    subtitle: 'Lambang Utama Pagelaran Seni Akbar',
    description: 'Monogram huruf D & A dalam bingkai prangko klasik yang melambangkan Drama Arena sebagai sarana menyampaikan pesan.',
    dimensions: { width: 620, height: 560 },
  },
  {
    id: 'stamp-da5102',
    name: 'Stamp_DA5102.png',
    file: 'aset/Stamp_DA5102.png',
    category: 'logo',
    title: 'Stempel Pos Resmi DA 5102',
    subtitle: 'Postmark Identitas 5102',
    description: 'Stempel pos melingkar dengan garis gelombang dan monogram DA 5102 untuk pengesahan dokumen dan visual arsip.',
    dimensions: { width: 620, height: 560 },
  },
  {
    id: 'typo-main',
    name: '004.Typografi_Biru.png',
    file: 'aset/004.Typografi_Biru.png',
    category: 'typography',
    title: 'Tipografi Utama Drama Arena Est.2027',
    subtitle: 'Lettering Dimensi Vintage Klasik',
    description: 'Tipografi dimensional bayangan ukir berpadu stempel segel floral arabesque yang menjadi tajuk visual pagelaran.',
    dimensions: { width: 980, height: 680 },
  },
  {
    id: 'typo-stamps',
    name: '004.Secondary_Typografi_DA.png',
    file: 'aset/004.Secondary_Typografi_DA.png',
    category: 'typography',
    title: 'Secondary Typography: Stamp Letters',
    subtitle: 'Koleksi Huruf Prangko Perangko Kuno',
    description: 'Setiap huruf DRAMA ARENA dirancang sebagai prangko filateli unik dengan ornamen bunga dan kode angkatan 5102.',
    dimensions: { width: 1120, height: 660 },
  },

  // ── 2. OFFICIAL BRAND GUIDELINE SLIDES (REFERENSI) ──
  {
    id: 'guide-01',
    name: '01.Main_Concept.jpg',
    file: 'referensi/01.Main_Concept.jpg',
    category: 'guideline',
    title: '01. Main Concept Folder Tab',
    subtitle: 'Slide Panduan Identitas Visual 01',
    description: 'Folder tab arsip klasik yang memuat struktur navigasi konsep utama, mesin tik vintage DA5102, dan segel emas.',
    dimensions: { width: 2560, height: 1440 },
  },
  {
    id: 'guide-02',
    name: '02.Ide_Pokok.jpg',
    file: 'referensi/02.Ide_Pokok.jpg',
    category: 'guideline',
    title: '02. Ide Pokok & Mahfudzot',
    subtitle: 'Slide Panduan Identitas Visual 02',
    description: 'Kertas koyak vintage dengan penjepit binder hijau, memuat kalam hikmah Sebesar keinsyafanmu sebesar itu pula keuntunganmu dan kaligrafi Biqadril Kaddi.',
    dimensions: { width: 2560, height: 1440 },
  },
  {
    id: 'guide-03',
    name: '03.Tema.jpg',
    file: 'referensi/03.Tema.jpg',
    category: 'guideline',
    title: '03. Tema Acara Penyadaran',
    subtitle: 'Slide Panduan Identitas Visual 03',
    description: 'Teks tema acara Sadar Ke Pondok apa yang kau cari, nilai perjuangan dan kebersamaan di atas tekstur kertas kuno berstempel.',
    dimensions: { width: 2560, height: 1440 },
  },
  {
    id: 'guide-04',
    name: '04.Moto.jpg',
    file: 'referensi/04.Moto.jpg',
    category: 'guideline',
    title: '04. Motto Resmi Perjuangan',
    subtitle: 'Slide Panduan Identitas Visual 04',
    description: 'Motto resmi Drama Arena 5102: Teguh Dalam Perjuangan, Utuh Dalam Kebersamaan.',
    dimensions: { width: 2560, height: 1440 },
  },
  {
    id: 'guide-05',
    name: '05.Main_Branding.jpg',
    file: 'referensi/05.Main_Branding.jpg',
    category: 'guideline',
    title: '05. Main Branding Monitor CRT',
    subtitle: 'Slide Panduan Identitas Visual 05',
    description: 'Komputer klasik monokromatik bergaya Macintosh dengan tumpukan monitor TV menampilkan mockup, element, font, palette, logo.',
    dimensions: { width: 2560, height: 1440 },
  },
  {
    id: 'guide-06',
    name: '06.Logo.jpg',
    file: 'referensi/06.Logo.jpg',
    category: 'guideline',
    title: '06. Dua Varian Logo Resmi',
    subtitle: 'Slide Panduan Identitas Visual 06',
    description: 'Presentasi Logo Ombak DA dan Monogram DA di atas meja kerja kuno dengan lampu banker hijau dan prangko.',
    dimensions: { width: 2560, height: 1440 },
  },
  {
    id: 'guide-07',
    name: '07.Philosopy.jpg',
    file: 'referensi/07.Philosopy.jpg',
    category: 'guideline',
    title: '07. Filosofi Ombak & Arabesque',
    subtitle: 'Slide Panduan Identitas Visual 07',
    description: 'Penjelasan filosofis The Great Wave of Kanagawa dan Ornamen Floral Arabesque pada latar hijau toska (Green Teal).',
    dimensions: { width: 2560, height: 1440 },
  },
  {
    id: 'guide-08',
    name: '08.Philosophy.jpg',
    file: 'referensi/08.Philosophy.jpg',
    category: 'guideline',
    title: '08. Filosofi Monogram DA',
    subtitle: 'Slide Panduan Identitas Visual 08',
    description: 'Penjelasan stilisasi huruf D & A implementasi perhelatan Drama Arena di Pondok Modern Darussalam Gontor pada latar Navy Blue.',
    dimensions: { width: 2560, height: 1440 },
  },
  {
    id: 'guide-09',
    name: '09.Typografi.jpg',
    file: 'referensi/09.Typografi.jpg',
    category: 'guideline',
    title: '09. Tipografi & Stamp Tiles',
    subtitle: 'Slide Panduan Identitas Visual 09',
    description: 'Sistem tipografi utama Drama Arena Est.2027 dan tipografi sekunder prangko huruf dengan list ukiran arabesque.',
    dimensions: { width: 2560, height: 1440 },
  },
  {
    id: 'guide-10',
    name: '10.Color_Palette.jpg',
    file: 'referensi/10.Color_Palette.jpg',
    category: 'guideline',
    title: '10. Palet Warna & Segel Lilin',
    subtitle: 'Slide Panduan Identitas Visual 10',
    description: 'Spesifikasi resmi HEX, RGB, CMYK untuk Navy Blue, Green Teal, Bone White, dan Golden Metal lengkap dengan segel lilin 3D.',
    dimensions: { width: 2560, height: 1440 },
  },
  {
    id: 'guide-11',
    name: '11.Font.jpg',
    file: 'referensi/11.Font.jpg',
    category: 'guideline',
    title: '11. Font System (Naveid, Mileast, Alverata)',
    subtitle: 'Slide Panduan Identitas Visual 11',
    description: 'Spesifikasi font Arab Naveid, Headline Mileast pada mesin tik, dan teks tubuh Alverata dengan pena tinta klasik.',
    dimensions: { width: 2560, height: 1440 },
  },
  {
    id: 'guide-12',
    name: '12.Key_Visual.jpg',
    file: 'referensi/12.Key_Visual.jpg',
    category: 'guideline',
    title: '12. Key Visual Amplop & Segel Emas',
    subtitle: 'Slide Panduan Identitas Visual 12',
    description: 'Kunci visual perhelatan: amplop hijau toska DA5102 terbuka menyembulkan surat bermeterai dengan 3 segel lilin dan cap kuningan.',
    dimensions: { width: 2560, height: 1440 },
  },

  // ── 3. COLOR SWATCHES & MERCHANDISE ──
  {
    id: 'color-navy',
    name: 'Stempel_Lilin_DA_Biru.png',
    file: 'aset/Stempel_Lilin_DA_Biru.png',
    category: 'color',
    title: 'Navy Blue Palette Card',
    subtitle: 'HEX: #192E41 · RGB: 25, 46, 65',
    description: 'Kartu prangko segel lilin biru malam melambangkan kedalaman kesadaran dan keteguhan jiwa santri.',
    dimensions: { width: 410, height: 710 },
  },
  {
    id: 'color-teal',
    name: 'Stempel_Lilin_DA_Hijau.png',
    file: 'aset/Stempel_Lilin_DA_Hijau.png',
    category: 'color',
    title: 'Green Teal Palette Card',
    subtitle: 'HEX: #325956 · RGB: 50, 89, 86',
    description: 'Kartu prangko segel lilin hijau toska melambangkan ketenangan, spiritualitas, dan keanggunan seni Islam.',
    dimensions: { width: 410, height: 710 },
  },
  {
    id: 'color-bone',
    name: 'Stamp_Lilin.png',
    file: 'aset/Stamp_Lilin.png',
    category: 'color',
    title: 'Bone White Palette Card',
    subtitle: 'HEX: #EDE8E2 · RGB: 237, 232, 226',
    description: 'Kartu prangko segel lilin putih tulang melambangkan kanvas kejujuran dan kemurnian niat dalam berjuang.',
    dimensions: { width: 410, height: 710 },
  },
  {
    id: 'color-gold',
    name: 'Stempel_Lilin_DA_Emas.png',
    file: 'aset/Stempel_Lilin_DA_Emas.png',
    category: 'color',
    title: 'Golden Metal Palette Card',
    subtitle: 'HEX: #B58A3C · RGB: 181, 138, 60',
    description: 'Kartu prangko segel lilin emas logam melambangkan kemuliaan hasil perjuangan dan keagungan mahakarya 5102.',
    dimensions: { width: 410, height: 710 },
  },
  {
    id: 'merch-workshirt',
    name: 'Workshirt_DA.png',
    file: 'aset/Workshirt_DA.png',
    category: 'merchandise',
    title: 'Official Committee Workshirt',
    subtitle: 'Seragam Resmi Dinas Panitia DA 5102',
    description: 'Desain kemeja dinas resmi panitia dengan saku ganda, emblem bordir logo DA 5102, dan aksen warna navy-gold.',
    dimensions: { width: 1400, height: 1400 },
  },

  // ── 4. ARSIP HISTORIS & FOTO RESMI ──
  {
    id: 'photo-arena-1',
    name: 'Prangko_Amplop_Biru.png',
    file: 'aset/Prangko_Amplop_Biru.png',
    category: 'photo',
    title: 'Panggung Utama Perhelatan Seni',
    subtitle: 'Dokumentasi Panggung Megah Pagelaran',
    description: 'Arsip visual tata panggung megah karya santri kelas 5 dengan tata pencahayaan spektakuler dan dekorasi arsitektural.',
    dimensions: { width: 1920, height: 1080 },
  },
  {
    id: 'photo-arena-2',
    name: 'Prangko_5102.png',
    file: 'aset/Prangko_5102.png',
    category: 'photo',
    title: 'Riuh Penonton & Kebersamaan Umat',
    subtitle: 'Lautan Santri & Tamu Undangan',
    description: 'Suasana semarak ribuan santri, guru, dan wali santri yang memadati area pementasan dengan antusiasme tinggi.',
    dimensions: { width: 1920, height: 1080 },
  },
  {
    id: 'photo-building',
    name: '015.Latar_Halftone_Pondok.jpeg',
    file: 'aset/015.Latar_Halftone_Pondok.jpeg',
    category: 'photo',
    title: 'Balai Pertemuan Pondok Modern',
    subtitle: 'Gedung Bersejarah Pusaka Gontor',
    description: 'Arsip bangunan bersejarah tempat berlangsungnya agenda perhelatan akbar sejak era Trimurti pendiri pondok.',
    dimensions: { width: 1920, height: 1200 },
  },
  {
    id: 'visual-typewriter',
    name: 'Mesin_Tik2.png',
    file: 'aset/Mesin_Tik2.png',
    category: 'merchandise',
    title: 'Mesin Tik Vintage DA5102',
    subtitle: 'Kunci Visual Konsep Arsip (Slide 01)',
    description: 'Mesin tik mekanik antik yang mengetikkan manifesto acara Drama Arena di atas kertas bersurat resmi.',
    dimensions: { width: 1600, height: 1200 },
  },
  {
    id: 'visual-retro-mac',
    name: 'Amplop.png',
    file: 'aset/Amplop.png',
    category: 'merchandise',
    title: 'Monitor Retro CRT Branding Stacks',
    subtitle: 'Mockup Monitor Komputer Klasik (Slide 05)',
    description: 'Instalasi tumpukan monitor TV tabung CRT monokrom yang menampilkan elemen identitas, font, palet, dan logo DA.',
    dimensions: { width: 1600, height: 1200 },
  },
];
