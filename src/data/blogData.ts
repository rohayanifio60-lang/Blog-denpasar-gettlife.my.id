export const GETTLIFE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=net.gettlife.app';

export const BLOG_CANONICAL_URL = 'https://blog.gettlife.my.id/';

export const IMAGES = {
  hero: '/src/assets/images/hero_balinese_massage_1797965049321.jpg',
  aromatherapy: '/src/assets/images/therapist_aromatherapy_1797965050725.jpg',
  mobileBooking: '/src/assets/images/mobile_booking_wellness_1797965050016.jpg',
  spaInterior: '/src/assets/images/bali_spa_interior_1797965049570.jpg',
  reflexology: '/src/assets/images/reflexology_session_1797965052253.jpg',
} as const;

export interface AdvantageItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface MassageAppEntry {
  rank: number;
  name: string;
  subtitle: string;
  category: 'panggilan' | 'marketplace' | 'spa';
  categoryLabel: string;
  highlight: string;
  coverage: string;
  bookingModel: string;
  bestFor: string;
  pros: string[];
  officialUrl?: string;
  featured?: boolean;
}

export interface BookingStep {
  step: number;
  title: string;
  duration: string;
  summary: string;
  tips: string;
  checklist: string[];
}

export interface ServiceOption {
  id: string;
  name: string;
  baseRate60: number;
  description: string;
}

export interface AreaCoverage {
  name: string;
  zones: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  category: 'Panduan' | 'Tips' | 'Area Bali';
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  imageAlt: string;
  content: string[];
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Booking langsung dari ponsel tanpa chat berulang',
    summary:
      'Seluruh alur pemilihan layanan, durasi, hingga jadwal kedatangan tersusun rapi dalam satu aplikasi Android.',
    detail:
      'Pengguna di Denpasar tidak perlu lagi menunggu balasan admin manual saat membutuhkan relaksasi sepulang kerja atau setelah perjalanan panjang dari bandara.',
  },
  {
    number: '02',
    title: 'Fokus kenyamanan panggilan ke rumah, kos, hotel, dan vila',
    summary:
      'Dirancang untuk kebutuhan mobile di pulau Bali tanpa harus menembus kemacetan Sunset Road atau Renon.',
    detail:
      'Cocok bagi warga lokal di Denpasar Barat dan Timur maupun wisatawan yang menginap di area Sanur, Seminyak, atau Kuta.',
  },
  {
    number: '03',
    title: 'Struktur menu layanan jelas sebelum konfirmasi',
    summary:
      'Pilihan terapi pijat tubuh, refleksi, dan paket relaksasi ditampilkan terorganisasi beserta durasi sesi.',
    detail:
      'Transparansi alur pemesanan membantu pengguna merencanakan waktu istirahat dan anggaran sejak awal sebelum menekan tombol pesan.',
  },
  {
    number: '04',
    title: 'Ringan di perangkat mobile dan mudah dioperasikan',
    summary:
      'Antarmuka aplikasi langsung mengarah pada tindakan inti tanpa menu bertingkat yang membingungkan.',
    detail:
      'Sangat membantu bagi pengguna pertama kali maupun wisatawan mancanegara yang ingin melakukan pemesanan cepat lewat koneksi seluler.',
  },
];

export const TOP_5_APPS: MassageAppEntry[] = [
  {
    rank: 1,
    name: 'Gett Life',
    subtitle: 'Aplikasi massage panggilan modern untuk Denpasar & Bali',
    category: 'panggilan',
    categoryLabel: 'Panggilan Khusus',
    highlight: 'Pilihan utama redaksi untuk pengalaman booking praktis di Denpasar.',
    coverage: 'Denpasar, Sanur, Kuta, Seminyak & sekitarnya',
    bookingModel: 'Aplikasi Android (Google Play)',
    bestFor: 'Warga lokal Denpasar, penghuni kos/vila, dan tamu hotel',
    pros: [
      'Antarmuka pemesanan langsung dan mudah dipahami',
      'Fokus pada layanan relaksasi dan massage panggilan praktis',
      'Tersedia resmi untuk perangkat Android di Google Play Store',
    ],
    officialUrl: GETTLIFE_PLAY_URL,
    featured: true,
  },
  {
    rank: 2,
    name: 'Pinhome Home Service',
    subtitle: 'Platform layanan rumah tangga dengan menu pijat terstandar',
    category: 'marketplace',
    categoryLabel: 'Marketplace Jasa',
    highlight: 'Cocok bila Anda juga membutuhkan layanan perawatan rumah dalam satu aplikasi.',
    coverage: 'Kota besar Indonesia termasuk area Denpasar',
    bookingModel: 'Aplikasi Android & iOS',
    bestFor: 'Keluarga yang menginginkan paket home service serba ada',
    pros: [
      'Pilihan layanan rumah tangga dan pijat berada dalam satu akun',
      'Ketersediaan jadwal bisa diatur sesuai kebutuhan harian',
      'Ekosistem aplikasi nasional dengan dukungan pelanggan terstruktur',
    ],
  },
  {
    rank: 3,
    name: 'Sejasa',
    subtitle: 'Direktori penyedia jasa lokal dengan ulasan pelanggan',
    category: 'marketplace',
    categoryLabel: 'Marketplace Jasa',
    highlight: 'Menarik bagi pengguna yang senang membandingkan beberapa penyedia jasa lokal.',
    coverage: 'Bali dan kota besar lainnya',
    bookingModel: 'Aplikasi & Web',
    bestFor: 'Pengguna yang ingin meninjau profil mitra dan ulasan',
    pros: [
      'Menampilkan berbagai kategori jasa harian selain massage',
      'Memungkinkan perbandingan layanan antar penyedia',
      'Riwayat ulasan pelanggan membantu pertimbangan awal',
    ],
  },
  {
    rank: 4,
    name: 'piyUu: Massage, Pijat & Spa',
    subtitle: 'Aplikasi khusus home service massage dan perawatan spa',
    category: 'panggilan',
    categoryLabel: 'Panggilan Khusus',
    highlight: 'Alternatif aplikasi lokal dengan variasi menu pijat keluarga dan tubuh.',
    coverage: 'Berbagai kota termasuk cakupan area Bali tertentu',
    bookingModel: 'Aplikasi Android',
    bestFor: 'Pencari alternatif menu lulur, refleksi, dan pijat keluarga',
    pros: [
      'Fokus spesifik pada kategori pijat, lulur, dan spa rumah',
      'Menyediakan pilihan perawatan relaksasi menyeluruh',
      'Mendukung pemesanan praktis ke rumah maupun penginapan',
    ],
  },
  {
    rank: 5,
    name: 'Fresha',
    subtitle: 'Platform reservasi salon, wellness, dan spa di lokasi',
    category: 'spa',
    categoryLabel: 'Reservasi Spa',
    highlight: 'Ideal jika Anda ingin datang langsung ke studio spa atau klinik wellness di Bali.',
    coverage: 'Studio & spa di Denpasar, Seminyak, Canggu, Ubud',
    bookingModel: 'Aplikasi & Web',
    bestFor: 'Wisatawan yang ingin memesan slot kursi di outlet spa fisik',
    pros: [
      'Memudahkan reservasi langsung ke outlet spa pilihan',
      'Menampilkan jam kosong studio secara teratur',
      'Pilihan tempat luas untuk kategori spa butik',
    ],
  },
];

export const BOOKING_STEPS: BookingStep[] = [
  {
    step: 1,
    title: 'Unduh Aplikasi Resmi di Google Play',
    duration: '1 menit',
    summary:
      'Pasang Gett Life melalui tautan resmi Google Play Store agar selalu mendapatkan pembaruan fitur dan keamanan terbaru.',
    tips: 'Pastikan nama paket aplikasi adalah net.gettlife.app sebelum menekan tombol Instal.',
    checklist: [
      'Buka halaman resmi Gett Life di Google Play Store',
      'Unduh dan tunggu proses instalasi selesai',
      'Izinkan notifikasi agar status pesanan mudah dipantau',
    ],
  },
  {
    step: 2,
    title: 'Buat Akun & Aktifkan Lokasi Denpasar',
    duration: '1 menit',
    summary:
      'Masuk dengan nomor atau data akun aktif, lalu tentukan titik lokasi penjemputan layanan pijat secara akurat.',
    tips: 'Tambahkan catatan patokan jelas seperti nama gang, blok perumahan, atau nomor kamar hotel/vila.',
    checklist: [
      'Lengkapi nama dan kontak aktif yang bisa dihubungi',
      'Pilih titik peta di area Denpasar atau lokasi menginap di Bali',
      'Tulis petunjuk parkir singkat bila lokasi berada di gang sempit',
    ],
  },
  {
    step: 3,
    title: 'Pilih Jenis Massage & Durasi Sesi',
    duration: '30 detik',
    summary:
      'Sesuaikan jenis terapi dengan kondisi tubuh Anda hari ini, mulai dari relaksasi ringan hingga pelepasan otot tegang.',
    tips: 'Untuk kelelahan penuh setelah aktivitas seharian, durasi 90 menit memberi waktu transisi yang jauh lebih nyaman.',
    checklist: [
      'Tentukan kategori terapi yang paling sesuai kebutuhan',
      'Pilih durasi sesi (umumnya 60, 90, atau 120 menit)',
      'Sampaikan catatan area fokus seperti bahu, punggung, atau kaki',
    ],
  },
  {
    step: 4,
    title: 'Atur Jadwal Kedatangan Terapis',
    duration: '30 detik',
    summary:
      'Pilih pemesanan untuk hari yang sama atau jadwalkan lebih awal pada jam pulang kerja maupun malam hari.',
    tips: 'Saat akhir pekan atau musim liburan Bali, memesan 1–2 jam lebih awal membantu mengamankan slot pilihan.',
    checklist: [
      'Pilih tanggal dan rentang jam paling nyaman',
      'Pastikan ruangan sudah tenang dan memiliki sirkulasi udara baik',
      'Siapkan penerangan redup dan air minum hangat bila suka',
    ],
  },
  {
    step: 5,
    title: 'Konfirmasi Pesanan & Nikmati Sesi',
    duration: '1 menit',
    summary:
      'Periksa kembali detail layanan, alamat, dan jadwal pada layar ringkasan sebelum mengonfirmasi pesanan.',
    tips: 'Komunikasikan preferensi tekanan pijat (ringan, sedang, atau kuat) pada lima menit pertama sesi.',
    checklist: [
      'Cek ulang detail kontak dan titik alamat di Denpasar',
      'Konfirmasi pemesanan melalui tombol resmi di aplikasi',
      'Berikan ulasan setelah sesi selesai untuk membantu sesama pengguna',
    ],
  },
];

export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: 'balinese',
    name: 'Balinese Massage',
    baseRate60: 150000,
    description: 'Tekanan sedang dengan aliran panjang untuk relaksasi tubuh menyeluruh.',
  },
  {
    id: 'deep-tissue',
    name: 'Deep Tissue',
    baseRate60: 185000,
    description: 'Fokus pada otot punggung, bahu, dan betis yang terasa kaku.',
  },
  {
    id: 'reflexology',
    name: 'Refleksi & Pijat Kaki',
    baseRate60: 120000,
    description: 'Cocok setelah banyak berjalan kaki atau berkendara di Bali.',
  },
  {
    id: 'aromatherapy',
    name: 'Aromaterapi Relaksasi',
    baseRate60: 175000,
    description: 'Kombinasi pijat lembut dan minyak esensial untuk kualitas tidur lebih baik.',
  },
];

export const DENPASAR_AREAS: AreaCoverage[] = [
  {
    name: 'Denpasar Selatan',
    zones: 'Renon, Sanur, Panjer, Sesetan, Sidakarya, Pemogan',
  },
  {
    name: 'Denpasar Barat',
    zones: 'Teuku Umar, Imam Bonjol, Mahendradatta, Padangsambian, Pemecutan',
  },
  {
    name: 'Denpasar Timur',
    zones: 'Kesiman, Sumerta, Dangin Puri, Gatot Subroto Timur',
  },
  {
    name: 'Denpasar Utara',
    zones: 'Peguyangan, Ubung, Lumintang, Tonja, Dangin Puri Kaja',
  },
  {
    name: 'Area Sekitar Bali',
    zones: 'Kuta, Legian, Seminyak, Kerobokan, Canggu, Jimbaran',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'download',
    question: 'Di mana saya bisa mengunduh aplikasi Gett Life resmi?',
    answer:
      'Aplikasi Gett Life tersedia resmi di Google Play Store melalui tautan https://play.google.com/store/apps/details?id=net.gettlife.app. Hindari mengunduh berkas instalasi dari sumber tidak resmi demi keamanan perangkat.',
  },
  {
    id: 'why-top-5',
    question: 'Mengapa Gett Life masuk jajaran 5 aplikasi massage terbaik di Denpasar Bali?',
    answer:
      'Gett Life menghadirkan fokus pemesanan pijat panggilan yang ringkas, alur booking cepat lewat aplikasi mobile, dan relevansi kuat terhadap kebutuhan hunian, kos, vila, dan hotel di Denpasar serta sekitarnya.',
  },
  {
    id: 'pricing-note',
    question: 'Apakah tarif layanan yang tertera di blog bersifat mengikat?',
    answer:
      'Tidak. Angka pada panduan estimasi hanya berupa kisaran referensi umum layanan massage panggilan di Denpasar. Harga resmi, pilihan paket, dan promo aktif selalu mengikuti informasi terbaru di dalam aplikasi Gett Life.',
  },
  {
    id: 'preparation',
    question: 'Apa yang perlu disiapkan sebelum terapis tiba di rumah atau hotel?',
    answer:
      'Cukup siapkan ruang yang nyaman dan tenang dengan ventilasi baik, pakaian santai, serta catatan patokan alamat yang jelas agar terapis mudah menemukan lokasi Anda.',
  },
  {
    id: 'subdomain',
    question: 'Apakah blog ini dirancang untuk subdomain gettlife.my.id?',
    answer:
      'Ya. Struktur metadata SEO, tautan kanonik (canonical), OpenGraph, serta skema JSON-LD telah dipersiapkan agar optimal saat dipasang pada subdomain seperti blog.gettlife.my.id.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'art-1',
    slug: 'tips-persiapan-home-massage-denpasar',
    category: 'Tips',
    title: '5 Persiapan Sederhana agar Sesi Home Massage di Rumah Lebih Rileks',
    excerpt:
      'Mulai dari pengaturan suhu ruangan hingga pemilihan jam bebas macet di Denpasar untuk pengalaman pijat panggilan yang maksimal.',
    readTime: '4 menit baca',
    date: '19 Des 2026',
    image: IMAGES.spaInterior,
    imageAlt: 'Kamar tidur modern di Bali yang disiapkan untuk sesi pijat panggilan',
    content: [
      'Keunggulan utama pijat panggilan adalah Anda tidak perlu bergegas keluar rumah setelah sesi selesai. Agar suasana benar-benar menyerupai spa, redupkan lampu utama dan biarkan cahaya lembut atau lampu sudut menyala.',
      'Jika Anda tinggal di Denpasar dengan lalu lintas padat sekitar sore hari, jadwalkan sesi setelah pukul 19.00 atau pagi hari sebelum jam sibuk. Menyiapkan segelas air hangat setelah pijat juga membantu tubuh kembali segar.',
      'Untuk pemesanan praktis tanpa repot bertukar pesan panjang, Anda bisa langsung menggunakan aplikasi Gett Life melalui Google Play Store dan mencantumkan catatan tekanan pijat yang diinginkan.',
    ],
  },
  {
    id: 'art-2',
    slug: 'beda-balinese-massage-dan-deep-tissue',
    category: 'Panduan',
    title: 'Balinese Massage vs Deep Tissue: Mana yang Lebih Cocok untuk Anda?',
    excerpt:
      'Kenali perbedaan teknik tekanan, ritme pijatan, dan manfaat keduanya sebelum memilih layanan melalui aplikasi.',
    readTime: '5 menit baca',
    date: '15 Des 2026',
    image: IMAGES.aromatherapy,
    imageAlt: 'Minyak aromaterapi, batu vulkanik, dan handuk putih di atas baki batu Bali',
    content: [
      'Balinese Massage mengandalkan sapuan panjang berirama dengan kombinasi tekanan telapak tangan, ibu jari, dan peregangan lembut. Teknik ini sangat pas untuk meredakan stres harian dan membantu kualitas tidur.',
      'Sementara itu, Deep Tissue menggunakan tekanan lebih terarah ke lapisan otot bagian dalam. Banyak pekerja kantoran di Renon maupun pegiat olahraga di Sanur memilih teknik ini ketika bahu, pinggang, atau betis terasa tegang.',
      'Tips terbaik adalah menyampaikan riwayat pegal Anda pada lima menit pertama kepada terapis, lalu memadukan durasi 90 menit agar kedua sisi tubuh mendapat perhatian seimbang.',
    ],
  },
  {
    id: 'art-3',
    slug: 'panduan-refleksi-setelah-keliling-bali',
    category: 'Area Bali',
    title: 'Rekomendasi Waktu Terbaik Memesan Refleksi Kaki di Area Sanur & Renon',
    excerpt:
      'Mengatasi kaki lelah setelah berjalan di pantai Sanur atau menyelesaikan agenda kerja harian di pusat kota Denpasar.',
    readTime: '4 menit baca',
    date: '11 Des 2026',
    image: IMAGES.reflexology,
    imageAlt: 'Baskom kayu berisi air hangat, irisan jeruk, bunga kamboja, dan bola herbal Bali',
    content: [
      'Aktivitas luar ruang di Bali—dari berjalan santai di jalur pantai Sanur hingga berkeliling pusat kuliner Denpasar—sering meninggalkan rasa berat di telapak kaki dan betis pada malam hari.',
      'Pijat refleksi selama 60 menit menjelang waktu tidur membantu mengendurkan ketegangan ringan tanpa perlu beranjak dari kamar penginapan atau rumah.',
      'Melalui aplikasi massage terbaik seperti Gett Life, Anda dapat menjadwalkan sesi refleksi sesuai ketersediaan lokasi di sekitar Denpasar Selatan, Timur, Barat, maupun Utara.',
    ],
  },
];
