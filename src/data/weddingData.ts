import desktopShowcaseHd from '../assets/images/showcase_hd_javanese_1796122877323.jpg';

export interface ParentInfo {
  father: string;
  mother: string;
}

export interface PersonProfile {
  shortName: string;
  initial: string;
  fullName: string;
  roleLabel: string;
  childOrder: string;
  parents: ParentInfo;
  photo: string;
  instagramUrl: string;
  instagramHandle: string;
}

export interface EventDetail {
  id: 'akad' | 'resepsi';
  title: string;
  day: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  mapsUrl: string;
}

export interface DressCodeSwatch {
  name: string;
  hex: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface LoveStoryMilestone {
  year: string;
  description: string;
}

export interface BankAccount {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface GiftAddress {
  recipient: string;
  address: string;
}

export type AttendanceStatus = 'Hadir' | 'Tidak hadir' | 'Masih ragu';

export interface WishEntry {
  id: string;
  name: string;
  status: AttendanceStatus;
  guestCount: number;
  message: string;
  createdAt: string;
}

export const weddingData = {
  coupleTitle: 'Sekar & Bagas',
  weddingDateDisplay: 'Sabtu, 27 Maret 2027',
  weddingDateNumeric: '27 . 03 . 27',
  weddingIsoDateTime: '2027-03-27T08:00:00+07:00',
  locationSummary: 'Pendopo Agung Ndalem Suryonegoro, Yogyakarta',

  // User-supplied prewedding & Javanese portraits
  coverPhoto: '/assets/aistudio/images__20__4e905be5.jpg',
  desktopShowcasePhoto: desktopShowcaseHd,
  versePhoto: '/assets/aistudio/images__16__d4f1d5db.jpg',
  saveDateSlides: [
    '/assets/aistudio/images__20__4e905be5.jpg',
    '/assets/aistudio/images__19__8adcc83b.jpg',
    '/assets/aistudio/images__18__84f89282.jpg',
    '/assets/aistudio/images__17__e2871ceb.jpg',
  ],
  closingPhoto: '/assets/aistudio/images__16__d4f1d5db.jpg',

  bride: {
    shortName: 'Sekar',
    initial: 'S',
    fullName: 'Sekar Arum Kusuma, S.Ars.',
    roleLabel: 'Mempelai Wanita',
    childOrder: 'Putri dari',
    parents: {
      father: 'Bapak Ir. Bambang Suryonegoro',
      mother: 'Ibu Dra. Ratna Puspitasari',
    },
    photo: '/assets/aistudio/images__14__dfaf0806.jpg',
    instagramUrl: 'https://instagram.com',
    instagramHandle: '@sekararum',
  } satisfies PersonProfile,

  groom: {
    shortName: 'Bagas',
    initial: 'B',
    fullName: 'Bagas Prakoso Wibowo, S.T.',
    roleLabel: 'Mempelai Pria',
    childOrder: 'Putra dari',
    parents: {
      father: 'Bapak Drs. Hendro Wibowo, M.M.',
      mother: 'Ibu Hj. Sri Wahyuni',
    },
    photo: '/assets/aistudio/images__13__33fb50ec.jpg',
    instagramUrl: 'https://instagram.com',
    instagramHandle: '@bagasprakoso',
  } satisfies PersonProfile,

  quranicVerse: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنْفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    translation:
      '"Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."',
    reference: '- QS. Ar-Rum : 21 -',
  },

  gettingMarriedIntro:
    'Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan. Ya Allah semoga ridho-Mu tercurah mengiringi pernikahan putra-putri kami:',

  saveTheDateIntro:
    'Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i, untuk menghadiri pernikahan putra-putri kami, yang Insya Allah akan dilaksanakan pada :',

  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      day: 'Sabtu',
      date: '27 Maret 2027',
      time: '08.00 WIB - 10.00 WIB',
      venue: 'Pendopo Ndalem Suryonegoro',
      address: 'Jl. Taman Sari No. 48, Kraton, Kota Yogyakarta, DIY 55133',
      coordinates: { lat: -7.81007, lng: 110.35944 },
      mapsUrl: 'https://www.openstreetmap.org/?mlat=-7.81007&mlon=110.35944#map=17/-7.81007/110.35944',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Pernikahan',
      day: 'Sabtu',
      date: '27 Maret 2027',
      time: '11.30 WIB - 14.30 WIB',
      venue: 'Pendopo Agung Kraton',
      address: 'Jl. Taman Sari No. 48, Kraton, Kota Yogyakarta, DIY 55133',
      coordinates: { lat: -7.80528, lng: 110.3642 },
      mapsUrl: 'https://www.openstreetmap.org/?mlat=-7.80528&mlon=110.36420#map=17/-7.80528/110.36420',
    },
  ] satisfies EventDetail[],

  dressCode: {
    title: 'A Guide to Attire',
    description:
      'Kami dengan hormat menganjurkan para tamu kami untuk mengenakan warna-warna ini untuk hari istimewa kami.',
    // Exact 4 Divit Adat Jawa circular attire swatches
    swatches: [
      { name: 'Warm Stone', hex: '#D4CECB' },
      { name: 'Sage Olive', hex: '#697565' },
      { name: 'Charcoal', hex: '#3C3D37' },
      { name: 'Dusty Taupe', hex: '#B5A19A' },
    ] satisfies DressCodeSwatch[],
  },

  liveStreaming: {
    youtubeUrl: 'https://www.youtube.com/live',
    instagramUrl: 'https://www.instagram.com',
    description:
      'Temui kami secara virtual untuk menyaksikan acara pernikahan kami melalui tautan di bawah ini',
  },

  gallery: [
    {
      id: 'gal-1',
      src: '/assets/aistudio/images__15__4a598b87.jpg',
      alt: 'Sekar dan Bagas berbusana adat Jawa putih dengan payung agung',
      caption: 'Keanggunan Adat Jawa Putih',
    },
    {
      id: 'gal-2',
      src: '/assets/aistudio/images__20__4e905be5.jpg',
      alt: 'Sekar dan Bagas dalam balutan kebaya beludru dan beskap Jawa',
      caption: 'Harmoni Beludru & Blangkon Kraton',
    },
    {
      id: 'gal-3',
      src: '/assets/aistudio/images__14__dfaf0806.jpg',
      alt: 'Potret mempelai wanita Sekar dengan mahkota kembang goyang dan melati',
      caption: 'Pesona Kembang Goyang & Melati',
    },
    {
      id: 'gal-4',
      src: '/assets/aistudio/images__13__33fb50ec.jpg',
      alt: 'Potret mempelai pria Bagas dalam setelan jas resmi hitam',
      caption: 'Langkah Mantap Menuju Pelaminan',
    },
    {
      id: 'gal-5',
      src: '/assets/aistudio/images__16__d4f1d5db.jpg',
      alt: 'Sekar dan Bagas di padang rumput keemasan diterangi cahaya senja',
      caption: 'Sinar Senja di Padang Ilalang',
    },
    {
      id: 'gal-6',
      src: '/assets/aistudio/images__19__8adcc83b.jpg',
      alt: 'Sekar dan Bagas bersantai berlatar pemandangan pegunungan berkabut',
      caption: 'Awal Kisah di Kaki Gunung',
    },
    {
      id: 'gal-7',
      src: '/assets/aistudio/images__18__84f89282.jpg',
      alt: 'Sekar dan Bagas tampil elegan berbusana hitam monokrom membawa buket bunga',
      caption: 'Monokrom Elegan & Buket Bunga',
    },
    {
      id: 'gal-8',
      src: '/assets/aistudio/images__17__e2871ceb.jpg',
      alt: 'Potret studio Sekar bergaun putih dan Bagas bertuksedo klasik',
      caption: 'Janji Suci Sepanjang Masa',
    },
  ] satisfies GalleryPhoto[],

  loveStory: [
    {
      year: '2018',
      description:
        'Kami pertama kali bertemu satu sama lain di sebuah acara peminatan di kampus Yogyakarta. Kami berkenalan karena memiliki kesukaan yang sama pada seni arsitektur tradisi.',
    },
    {
      year: '2021',
      description:
        'Setelah lama tidak bertemu akhirnya kami dipertemukan kembali di sebuah acara seminar profesional. Kebetulan kami sama-sama meniti karya di bidang yang searah.',
    },
    {
      year: '2024',
      description:
        'Salah satu momen yang tidak disangka, Bagas melamar Sekar dengan langsung menyatakan keinginannya kepada kedua orang tua untuk melangkah menuju ikatan yang lebih sakral.',
    },
    {
      year: '2027',
      description:
        'Momen spesial kami akan dimulai dari titik ini, momen kebahagiaan kami bersama membangun keluarga kecil yang sakinah, mawaddah, warahmah.',
    },
  ] satisfies LoveStoryMilestone[],

  loveGift: {
    intro:
      '"Doa restu dan kehadiran Anda pada hari bahagia kami adalah anugerah terindah. Namun, jika Anda ingin memberikan hadiah berupa tanda kasih secara digital, dapat melalui tautan/rekening di bawah ini. Terimakasih"',
    banks: [
      {
        bankName: 'BCA',
        accountNumber: '0378192456',
        accountHolder: 'Sekar Arum Kusuma',
      },
      {
        bankName: 'BCA',
        accountNumber: '137001948271',
        accountHolder: 'Bagas Prakoso Wibowo',
      },
    ] satisfies BankAccount[],
    physicalGift: {
      recipient: 'Sekar Arum Kusuma',
      address: 'Jl. Taman Sari No. 48, Kecamatan Kraton, Kota Yogyakarta',
    } satisfies GiftAddress,
  },

  initialWishes: [
    {
      id: 'wish-1',
      name: 'Raden Mas Aditya Nugraha',
      status: 'Hadir',
      guestCount: 2,
      message:
        'Sugeng mangayubagya kagem Sekar lan Bagas. Semoga menjadi keluarga sakinah, mawaddah, warahmah.',
      createdAt: '2 hari lalu',
    },
    {
      id: 'wish-2',
      name: 'dr. Larasati Kusumawardhani',
      status: 'Hadir',
      guestCount: 1,
      message:
        'Selamat menempuh hidup baru Sekar dan Mas Bagas! Lancar sampai hari H di Yogyakarta.',
      createdAt: '4 hari lalu',
    },
    {
      id: 'wish-3',
      name: 'Keluarga Besar Bapak H. Gunawan',
      status: 'Masih ragu',
      guestCount: 2,
      message:
        'Barakallahu lakuma wa baraka alaikuma. Doa terbaik selalu menyertai kedua mempelai.',
      createdAt: '1 minggu lalu',
    },
    {
      id: 'wish-4',
      name: 'Dimas Pradipta',
      status: 'Tidak hadir',
      guestCount: 1,
      message:
        'Selamat berbahagia Bagas dan Sekar, semoga acara akad dan resepsi berjalan lancar penuh berkah.',
      createdAt: '1 minggu lalu',
    },
  ] satisfies WishEntry[],

  closing: {
    quote:
      "Suatu kebahagiaan & kehormatan bagi kami, apabila Bapak/Ibu/Saudara/i, berkenan hadir dan memberikan do'a restu kepada kami",
    signOff: 'Kami Yang Berbahagia,',
  },
};
