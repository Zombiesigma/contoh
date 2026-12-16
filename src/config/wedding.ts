import heroPhotoUrl from '/public/assets/foto-pasangan-utama.jpg';

export type PhotoKey =
  | 'hero'
  | 'yugis'
  | 'yunita'
  | 'memory'
  | 'musicCover'
  | 'pb1'
  | 'pb2'
  | 'pb3'
  | 'pb4'
  | 'pb5'
  | 'pb6';

export interface GiftAccount {
  id: string;
  bank: string;
  number: string;
  owner: string;
  label: string;
}

export interface GalleryItem {
  key: PhotoKey;
  roman: string;
  title: string;
  caption: string;
  monogram: string;
  tone: 'ivory' | 'blush' | 'sage' | 'sand';
}

/**
 * Konfigurasi konten statis undangan Yugis & Yunita.
 * Hanya fitur RSVP & Ucapan yang menggunakan database Firebase Firestore (via .env).
 * Untuk memasang foto & musik asli, letakkan file di folder `public/assets/`.
 */
export const WEDDING_CONFIG = {
  couple: {
    shortTitle: 'Yugis & Yunita',
    groomShort: 'Yugis',
    brideShort: 'Yunita',
    monogram: 'Y & Y',
    groom: {
      role: 'Mempelai Pria',
      fullName: 'Yugis Permana',
      parentsLine1: 'Putra dari Bapak Ujang Sudira',
      parentsLine2: '& Ibu Budiani',
      initial: 'Y',
    },
    bride: {
      role: 'Mempelai Wanita',
      fullName: 'Yunita',
      parentsLine1: 'Putri dari Bapak Ujang Wawan',
      parentsLine2: '& Ibu Esoh',
      initial: 'Y',
    },
  },
  date: {
    isoStart: '2027-01-17T08:00:00+07:00',
    isoEnd: '2027-01-17T15:00:00+07:00',
    dayName: 'Minggu',
    fullDisplay: '17 Januari 2027',
    monthDisplay: 'Januari 2027',
    compact: '17 · 01 · 2027',
    year: 2027,
    monthIndex: 0, // Januari
    dayNumber: 17,
  },
  music: {
    file: '/assets/instrumental-sunda.mp3',
    title: 'Instrumental Sunda',
    subtitle: 'Alunan Pengiring Hari Bahagia',
  },
  photos: {
    hero: heroPhotoUrl,
    yugis: '/assets/foto-yugis.jpg',
    yunita: '/assets/foto-yunita.jpg',
    memory: '/assets/foto-kenangan-1.jpg',
    musicCover: '/assets/cover.png',
    pb1: '/assets/foto-pasangan-utama.jpg',
    pb2: '/assets/foto-kenangan-1.jpg',
    pb3: '/assets/foto-kenangan-2.jpg',
    pb4: '/assets/foto-kenangan-3.jpg',
    pb5: '/assets/foto-yugis.jpg',
    pb6: '/assets/foto-yunita.jpg',
  } as Record<PhotoKey, string>,
  verse: {
    salam: 'السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ',
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ',
    translation:
      '“Dan di antara tanda-tanda kekuasaan-Nya, Dia menciptakan pasangan untukmu dari jenismu sendiri agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”',
    reference: 'QS. Ar-Rum : 21',
  },
  introLead:
    'Rasanya baru kemarin kami memulai cerita sederhana, dan kini kami melangkah menuju hari yang paling dinanti. Dengan penuh sukacita, kami mengundang Anda untuk turut merayakan hari istimewa kami.',
  story: {
    subtitle: 'Two Hearts, One Home',
    body: 'Kami bertemu tanpa rencana, menjadi dekat lewat cerita, dan jatuh cinta tanpa banyak kata. Dari sebuah perkenalan sederhana, lahirlah rasa yang membawa kami pada satu keyakinan: bahwa rumah bukan selalu tentang sebuah tempat, melainkan seseorang yang ingin kita pulang kepadanya. Dan kini, kami memilih untuk menjadi rumah bagi satu sama lain, untuk hari ini, esok, dan selamanya.',
  },
  events: {
    akad: {
      title: 'Akad Nikah',
      time: '08.00 WIB – selesai',
      note: 'Prosesi ijab kabul khidmat bersama keluarga inti dan tamu undangan.',
    },
    resepsi: {
      title: 'Resepsi',
      time: '11.00 WIB – selesai',
      note: 'Ramah tamah dan berbagi kebahagiaan bersama keluarga serta sahabat.',
    },
    venue: {
      title: 'Jln. Lempeng, Cisaat, Palabuhanratu, Sukabumi',
      address: 'Jln. Lempeng, Cisaat, Palabuhanratu, Kab. Sukabumi, Jawa Barat',
      mapsUrl: 'https://maps.app.goo.gl/8YVkLGhnRi7AbaCz5',
    },
  },
  gifts: {
    note: 'Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Apabila memberi adalah ungkapan tanda kasih Anda, tanda kasih dapat disampaikan secara cashless melalui rekening berikut.',
    accounts: [
      {
        id: 'mandiri',
        bank: 'Mandiri',
        number: '1820018016238',
        owner: 'a.n. Yugis Permana',
        label: 'Mandiri',
      },
      {
        id: 'bni',
        bank: 'BNI',
        number: '1814243635',
        owner: 'a.n. Yunita',
        label: 'Transfer Bank',
      },
    ] as GiftAccount[],
  },
  gallery: [
    {
      key: 'pb1',
      roman: 'I',
      title: 'Potret Utama',
      caption: 'Langkah pertama menuju lembaran baru.',
      monogram: 'Y & Y',
      tone: 'ivory',
    },
    {
      key: 'pb2',
      roman: 'II',
      title: 'Cerita Singkat',
      caption: 'Tawa ringan yang tumbuh menjadi doa.',
      monogram: 'II',
      tone: 'blush',
    },
    {
      key: 'pb3',
      roman: 'III',
      title: 'Ruang Teduh',
      caption: 'Menemukan tenang di sisi yang tepat.',
      monogram: 'III',
      tone: 'sage',
    },
    {
      key: 'pb4',
      roman: 'IV',
      title: 'Satu Tujuan',
      caption: 'Berjalan beriringan dengan penuh syukur.',
      monogram: 'IV',
      tone: 'sand',
    },
    {
      key: 'pb5',
      roman: 'V',
      title: 'Yugis Permana',
      caption: 'Siap menjaga janji sepanjang waktu.',
      monogram: 'Y',
      tone: 'sage',
    },
    {
      key: 'pb6',
      roman: 'VI',
      title: 'Yunita',
      caption: 'Menyambut hari bahagia dengan senyuman.',
      monogram: 'Y',
      tone: 'blush',
    },
  ] as GalleryItem[],
  closing: {
    salam: 'Wassalamu’alaikum Warahmatullahi Wabarakatuh',
    note: 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.',
  },
} as const;
