export type FiilTag = "madhi" | "mudhari" | "amr";
export type Word = { arabic: string; meaning: string; tag?: FiilTag };
export type Seg = { t: string; hl?: boolean };
export type Sign = { name: string; rule: string; segs: Seg[]; part: string; meaning: string; extra?: { ar: string; id: string }[] };
export type WordGroup = { title: string; note?: string; tag?: FiilTag; words: Word[] };
export type PartWord = { ar: string; id: string };
// Satu kalimat jumlah ismiyah yang dipecah menjadi mubtada' dan khabar.
export type PartExample = { mubtada: PartWord; khabar: PartWord; meaning: string; note?: string };
// Satu kalimat jumlah fi'liyah: fi'il + fa'il (+ maf'ul bih bila ada).
export type VerbalExample = { fiil: PartWord; fail: PartWord; obj?: PartWord; meaning: string; note?: string };
export type Slide =
  | { kind: "definition"; title: string; arabic: string; text: string; examples: Word[] }
  | { kind: "verbal"; title: string; intro: string; showRoles?: boolean; items: VerbalExample[]; tip?: string }
  | { kind: "recap"; title: string; intro: string; points: { head: string; text: string; examples: { ar: string; id: string }[] }[]; tip?: string }
  | { kind: "parts"; title: string; intro: string; showRoles?: boolean; items: PartExample[]; tip?: string }
  | { kind: "signs"; title: string; intro: string; items: Sign[]; tag?: FiilTag }
  | { kind: "words"; title: string; intro: string; groups: WordGroup[] }
  | { kind: "mindmap"; title: string }
  | { kind: "table"; title: string };

export type MapPosition = {
  id: number; title: string; subtitle: string; icon: string; arabic: string;
  x: number; y: number; // pusat area klik (persen terhadap peta), dipakai untuk titik zoom
  color: string;
};

export const tagLabels: Record<FiilTag, string> = {
  madhi: "Fi'il Madhi · lampau",
  mudhari: "Fi'il Mudhari' · sekarang / akan datang",
  amr: "Fi'il Amr · perintah",
};

export const isimfiilPositions: MapPosition[] = [
  { id: 1, title: "Rumah Isim", subtitle: "Definisi, ciri, dan contoh isim", icon: "🏠", arabic: "الاِسْمُ", x: 15.6, y: 34.2, color: "#f5a623" },
  { id: 2, title: "Rumah Fi'il", subtitle: "Definisi, tanda, dan contoh fi'il", icon: "🏡", arabic: "الْفِعْلُ", x: 46, y: 30.8, color: "#1e88e5" },
  { id: 3, title: "Balai Peta Konsep", subtitle: "Perbedaan isim dan fi'il", icon: "🗺️", arabic: "الْفَرْقُ", x: 82, y: 38.6, color: "#8e44ad" },
  { id: 4, title: "Kantor Detektif", subtitle: "Evaluasi seluruh materi", icon: "🔎", arabic: "التَّقْوِيمُ", x: 40.5, y: 62.5, color: "#e03a5a" },
  { id: 5, title: "Taman Tantangan", subtitle: "Soal akhir yang lebih sulit", icon: "⛲", arabic: "التَّحَدِّي", x: 68, y: 70.8, color: "#00a38c" },
  { id: 6, title: "Dermaga Bintang", subtitle: "Skor setiap pos dan nilai akhir", icon: "⛵", arabic: "النَّتِيجَةُ", x: 65.4, y: 88.4, color: "#f2b01e" },
];

export const isimfiilSlides: Record<number, Slide[]> = {
  1: [
    {
      kind: "definition", title: "Pengertian Isim", arabic: "الاِسْمُ",
      text: "Isim adalah kata yang menunjukkan nama orang, hewan, benda, tempat, atau sifat. Maknanya berdiri sendiri dan tidak terikat dengan waktu.",
      examples: [
        { arabic: "أَحْمَدُ", meaning: "Ahmad (nama orang)" },
        { arabic: "بَيْتٌ", meaning: "rumah (tempat)" },
        { arabic: "قَلَمٌ", meaning: "pena (benda)" },
      ],
    },
    {
      kind: "signs", title: "Ciri-ciri Isim", intro: "Perhatikan bagian berwarna merah. Itulah ciri yang membuat kata tersebut dikenali sebagai isim.",
      items: [
        { name: "1. Dimasuki alif lam (ال)", rule: "Awal kata diberi ال.", segs: [{ t: "الْ", hl: true }, { t: "كِتَابُ" }], part: "الْ", meaning: "buku itu" },
        { name: "2. Bertanwin", rule: "Akhir kata berharakat dua.", segs: [{ t: "كِتَا" }, { t: "بٌ", hl: true }], part: "بٌ", meaning: "sebuah buku" },
        { name: "3. Didahului huruf jar", rule: "Huruf jar: مِنْ, إِلَى, فِي, عَلَى, عَنْ.", segs: [{ t: "فِي", hl: true }, { t: " الْبَيْتِ" }], part: "فِي", meaning: "di dalam rumah" },
        { name: "4. Dimasuki huruf nida", rule: "Huruf nida يَا dipakai untuk memanggil.", segs: [{ t: "يَا", hl: true }, { t: " طَالِبُ" }], part: "يَا", meaning: "wahai siswa" },
      ],
    },
    {
      kind: "words", title: "Contoh Mufradat Isim", intro: "Pelajari kosakata isim berikut beserta artinya.",
      groups: [{
        title: "Mufradat Isim", words: [
          { arabic: "بَيْتٌ", meaning: "Rumah" }, { arabic: "كِتَابٌ", meaning: "Buku" },
          { arabic: "قَلَمٌ", meaning: "Pena" }, { arabic: "مَدْرَسَةٌ", meaning: "Sekolah" },
          { arabic: "مَاءٌ", meaning: "Air" }, { arabic: "أُمٌّ", meaning: "Ibu" },
          { arabic: "أَبٌ", meaning: "Ayah" }, { arabic: "طَالِبٌ", meaning: "Siswa laki-laki" },
        ],
      }],
    },
  ],
  2: [
    {
      kind: "definition", title: "Pengertian Fi'il", arabic: "الْفِعْلُ",
      text: "Fi'il adalah kata yang menunjukkan pekerjaan atau kejadian dan terikat dengan waktu. Berdasarkan waktunya, fi'il terbagi menjadi tiga: madhi, mudhari', dan amr.",
      examples: [
        { arabic: "كَتَبَ", meaning: "telah menulis", tag: "madhi" },
        { arabic: "يَكْتُبُ", meaning: "menulis (sedang / akan)", tag: "mudhari" },
        { arabic: "اُكْتُبْ", meaning: "tulislah!", tag: "amr" },
      ],
    },
    {
      kind: "signs", tag: "madhi", title: "Tanda-tanda Fi'il Madhi",
      intro: "Fi'il madhi menunjukkan pekerjaan yang sudah terjadi (lampau). Perhatikan bagian merah sebagai tandanya.",
      items: [
        { name: "1. Bertemu ta' ta'nits sakinah", rule: "Akhiran تْ menandakan pelaku perempuan (dia).", segs: [{ t: "كَتَبَ" }, { t: "تْ", hl: true }], part: "تْ", meaning: "dia (perempuan) telah menulis" },
        { name: "2. Bertemu ta' fa'il", rule: "Akhiran تُ (aku), تَ (kamu laki-laki), تِ (kamu perempuan).", segs: [{ t: "كَتَبْ" }, { t: "تُ", hl: true }], part: "تُ", meaning: "aku telah menulis" },
        { name: "3. Bertemu nun niswah", rule: "Akhiran نَ menandakan pelaku banyak perempuan (mereka).", segs: [{ t: "كَتَبْ" }, { t: "نَ", hl: true }], part: "نَ", meaning: "mereka (perempuan) telah menulis" },
        { name: "4. Didahului قَدْ", rule: "قَدْ menguatkan makna sudah terjadi.", segs: [{ t: "قَدْ", hl: true }, { t: " كَتَبَ" }], part: "قَدْ", meaning: "sungguh telah menulis" },
      ],
    },
    {
      kind: "signs", tag: "mudhari", title: "Tanda-tanda Fi'il Mudhari'",
      intro: "Fi'il mudhari' menunjukkan pekerjaan yang sedang atau akan terjadi. Perhatikan bagian merah sebagai tandanya.",
      items: [
        { name: "1. Diawali huruf mudhara'ah", rule: "Huruf أ ن ي ت di awal kata. Contoh lain: أَكْتُبُ (aku menulis), نَكْتُبُ (kami menulis), تَكْتُبُ (kamu menulis).", segs: [{ t: "يَ", hl: true }, { t: "كْتُبُ" }], part: "يَ", meaning: "dia (laki-laki) menulis" },
        { name: "2. Didahului سَ atau سَوْفَ", rule: "Menunjukkan waktu yang akan datang.", segs: [{ t: "سَ", hl: true }, { t: "يَكْتُبُ" }], part: "سَ", meaning: "akan menulis" },
        { name: "3. Didahului قَدْ", rule: "قَدْ di depan mudhari' bermakna kadang-kadang.", segs: [{ t: "قَدْ", hl: true }, { t: " يَكْتُبُ" }], part: "قَدْ", meaning: "kadang menulis" },
        { name: "4. Didahului لَمْ atau لَنْ", rule: "لَمْ berarti belum atau tidak (lampau), لَنْ berarti tidak akan.", segs: [{ t: "لَمْ", hl: true }, { t: " يَكْتُبْ" }], part: "لَمْ", meaning: "dia belum menulis" },
      ],
    },
    {
      kind: "signs", tag: "amr", title: "Tanda-tanda Fi'il Amr",
      intro: "Fi'il amr menunjukkan perintah untuk melakukan pekerjaan. Perhatikan bagian merah sebagai tandanya.",
      items: [
        { name: "1. Bermakna perintah", rule: "Meminta pekerjaan dilakukan, tanpa tanda waktu di depannya.", segs: [{ t: "اُكْتُبْ", hl: true }], part: "اُكْتُبْ", meaning: "tulislah!" },
        { name: "2. Dapat bertemu ya' mukhathabah", rule: "Akhiran ي dipakai untuk memerintah perempuan.", segs: [{ t: "اُكْتُبِ" }, { t: "ي", hl: true }], part: "ي", meaning: "tulislah (wahai perempuan)!" },
        { name: "3. Berakhiran sukun", rule: "Akhir fi'il amr untuk satu laki-laki dibaca sukun.", segs: [{ t: "اِقْرَ" }, { t: "أْ", hl: true }], part: "أْ", meaning: "bacalah!" },
        { name: "4. Dibentuk dari mudhari'", rule: "Huruf mudhara'ah dibuang dan diganti hamzah washal. Contoh: يَذْهَبُ menjadi اِذْهَبْ.", segs: [{ t: "اِ", hl: true }, { t: "ذْهَبْ" }], part: "اِ", meaning: "pergilah!" },
      ],
    },
    {
      kind: "words", title: "Contoh Mufradat Fi'il", intro: "Mufradat fi'il dikelompokkan berdasarkan macamnya.",
      groups: [
        { title: "Fi'il Madhi", tag: "madhi", note: "Pekerjaan yang sudah terjadi (lampau)", words: [
          { arabic: "كَتَبَ", meaning: "Telah menulis" }, { arabic: "قَرَأَ", meaning: "Telah membaca" },
          { arabic: "أَكَلَ", meaning: "Telah makan" }, { arabic: "شَرِبَ", meaning: "Telah minum" },
          { arabic: "ذَهَبَ", meaning: "Telah pergi" },
        ] },
        { title: "Fi'il Mudhari'", tag: "mudhari", note: "Pekerjaan yang sedang atau akan terjadi", words: [
          { arabic: "يَكْتُبُ", meaning: "Menulis" }, { arabic: "يَقْرَأُ", meaning: "Membaca" },
          { arabic: "يَأْكُلُ", meaning: "Makan" }, { arabic: "يَشْرَبُ", meaning: "Minum" },
          { arabic: "يَذْهَبُ", meaning: "Pergi" },
        ] },
        { title: "Fi'il Amr", tag: "amr", note: "Perintah untuk melakukan pekerjaan", words: [
          { arabic: "اُكْتُبْ", meaning: "Tulislah!" }, { arabic: "اِقْرَأْ", meaning: "Bacalah!" },
          { arabic: "كُلْ", meaning: "Makanlah!" }, { arabic: "اِشْرَبْ", meaning: "Minumlah!" },
          { arabic: "اِذْهَبْ", meaning: "Pergilah!" },
        ] },
      ],
    },
  ],
  3: [
    { kind: "mindmap", title: "Peta Konsep: Isim dan Fi'il" },
    { kind: "table", title: "Tabel Perbedaan Isim dan Fi'il" },
  ],
};

export const mindmapBranches = [
  { icon: "📖", title: "Pengertian", isim: "Nama orang, benda, tempat, atau sifat", fiil: "Pekerjaan atau kejadian" },
  { icon: "⏰", title: "Waktu", isim: "Tidak terikat waktu", fiil: "Terikat waktu: lampau, sekarang, akan datang" },
  { icon: "🔖", title: "Tanda / ciri", isim: "ال, tanwin, huruf jar, يَا", fiil: "قَدْ, سَ / سَوْفَ, تْ, تُ" },
  { icon: "✏️", title: "Contoh", isim: "بَيْتٌ (rumah)", fiil: "كَتَبَ (telah menulis)" },
];

export const tableRows = [
  { aspect: "Pengertian", isim: "Kata yang menunjukkan nama orang, benda, tempat, atau sifat", fiil: "Kata yang menunjukkan pekerjaan atau kejadian" },
  { aspect: "Waktu", isim: "Tidak terikat waktu", fiil: "Terikat waktu (lampau, sekarang/akan datang, perintah)" },
  { aspect: "Dimasuki alif lam (ال)", isim: "Bisa ✓", fiil: "Tidak bisa ✗" },
  { aspect: "Bertanwin", isim: "Bisa ✓", fiil: "Tidak bisa ✗" },
  { aspect: "Didahului huruf jar", isim: "Bisa ✓", fiil: "Tidak bisa ✗" },
  { aspect: "Didahului قَدْ atau سَ / سَوْفَ", isim: "Tidak bisa ✗", fiil: "Bisa ✓" },
  { aspect: "Bertemu تْ atau تُ", isim: "Tidak bisa ✗", fiil: "Bisa ✓" },
  { aspect: "Contoh", isim: "بَيْتٌ (rumah), الْكِتَابُ (buku itu), طَالِبٌ (siswa)", fiil: "كَتَبَ (telah menulis), يَقْرَأُ (membaca), سَيَذْهَبُ (akan pergi)" },
];

/* ============================================================
   MATERI 01: MUBTADA' DAN KHABAR (الْجُمْلَةُ الاِسْمِيَّةُ)
   Susunan pos sama dengan materi Isim dan Fi'il: 6 pos pada peta yang sama.
   Pos 1-4 = materi lalu evaluasi (5, 5, 7, 6 soal), Pos 5 = soal akhir (7 soal), Pos 6 = skor.
   ============================================================ */
export const mubtadaPositions: MapPosition[] = [
  { id: 1, title: "Jumlah Ismiyah", subtitle: "Jumlah ismiyah = mubtada' + khabar", icon: "🏠", arabic: "الْجُمْلَةُ الاِسْمِيَّةُ", x: 15.6, y: 34.2, color: "#f5a623" },
  { id: 2, title: "Definisi", subtitle: "Definisi mubtada' dan khabar", icon: "🏪", arabic: "التَّعْرِيفُ", x: 46, y: 30.8, color: "#1e88e5" },
  { id: 3, title: "Syarat", subtitle: "Syarat mubtada' dan khabar", icon: "🛖", arabic: "الشُّرُوطُ", x: 82, y: 38.6, color: "#8e44ad" },
  { id: 4, title: "Ketentuan", subtitle: "Ketentuan mubtada' dan khabar", icon: "🌉", arabic: "الْأَحْكَامُ", x: 40.5, y: 62.5, color: "#e03a5a" },
  { id: 5, title: "Pos Tantangan", subtitle: "Soal akhir yang lebih sulit", icon: "👮", arabic: "التَّحَدِّي", x: 68, y: 70.8, color: "#00a38c" },
  { id: 6, title: "Sekolah Bintang", subtitle: "Skor setiap pos dan nilai akhir", icon: "🏫", arabic: "النَّتِيجَةُ", x: 65.4, y: 88.4, color: "#f2b01e" },
];

const P = (m: string, mi: string, k: string, ki: string, meaning: string, note?: string) =>
  ({ mubtada: { ar: m, id: mi }, khabar: { ar: k, id: ki }, meaning, ...(note ? { note } : {}) });
const X = (ar: string, id: string) => ({ ar, id });

export const mubtadaSlides: Record<number, Slide[]> = {
  1: [
    {
      kind: "definition", title: "Jumlah Ismiyah itu Mubtada' dan Khabar", arabic: "الْجُمْلَةُ الاِسْمِيَّةُ",
      text: "Jumlah ismiyah adalah kalimat yang diawali dengan isim. Kalimat ini tersusun dari dua bagian, yaitu mubtada' dan khabar. Jadi, setiap kali kamu melihat jumlah ismiyah, carilah dua bagian itu.",
      examples: [
        { arabic: "الْبَيْتُ كَبِيرٌ", meaning: "Rumah itu besar" },
        { arabic: "أَحْمَدُ مُجْتَهِدٌ", meaning: "Ahmad rajin" },
        { arabic: "الْكِتَابُ جَدِيدٌ", meaning: "Buku itu baru" },
        { arabic: "الْمَدْرَسَةُ وَاسِعَةٌ", meaning: "Sekolah itu luas" },
        { arabic: "الطَّالِبُ مُجْتَهِدٌ", meaning: "Siswa itu rajin" },
        { arabic: "الْمَاءُ بَارِدٌ", meaning: "Air itu dingin" },
      ],
    },
    {
      kind: "parts", title: "Mubtada' = Subjek, Khabar = Predikat", showRoles: true,
      intro: "Ingat kalimat Indonesia \"Ahmad rajin\". Ahmad adalah yang sedang dibicarakan (subjek), sedangkan rajin adalah keterangan tentang Ahmad (predikat). Dalam bahasa Arab, subjek disebut mubtada' dan predikat disebut khabar.",
      items: [
        P("أَحْمَدُ", "Ahmad", "مُجْتَهِدٌ", "rajin", "Ahmad rajin"),
        P("الْبَيْتُ", "rumah itu", "كَبِيرٌ", "besar", "Rumah itu besar"),
        P("الْكِتَابُ", "buku itu", "جَدِيدٌ", "baru", "Buku itu baru"),
        P("الْمَدْرَسَةُ", "sekolah itu", "وَاسِعَةٌ", "luas", "Sekolah itu luas"),
      ],
      tip: "Cara mudah: tanya \"siapa atau apa yang dibicarakan?\" Jawabannya mubtada'. Lalu tanya \"bagaimana dia?\" Jawabannya khabar.",
    },
    {
      kind: "parts", title: "Contoh Mubtada' dan Khabar", showRoles: true,
      intro: "Perhatikan setiap kalimat. Biru adalah mubtada' (subjek), merah muda adalah khabar (predikat).",
      items: [
        P("الْمَدْرَسَةُ", "sekolah itu", "وَاسِعَةٌ", "luas", "Sekolah itu luas"),
        P("الطَّالِبُ", "siswa itu", "مُجْتَهِدٌ", "rajin", "Siswa itu rajin"),
        P("الْمَاءُ", "air itu", "بَارِدٌ", "dingin", "Air itu dingin"),
        P("الْقَلَمُ", "pena itu", "جَدِيدٌ", "baru", "Pena itu baru"),
        P("الْبَابُ", "pintu itu", "مَفْتُوحٌ", "terbuka", "Pintu itu terbuka"),
        P("الْغُرْفَةُ", "kamar itu", "نَظِيفَةٌ", "bersih", "Kamar itu bersih"),
      ],
    },
  ],
  2: [
    {
      kind: "definition", title: "Definisi Mubtada'", arabic: "الْمُبْتَدَأُ",
      text: "Mubtada' adalah isim yang berada di awal jumlah ismiyah dan menjadi pokok pembicaraan (subjek). Kata kuncinya: letaknya di depan dan itulah yang sedang dibicarakan.",
      examples: [
        { arabic: "الْبَيْتُ", meaning: "mubtada' pada: الْبَيْتُ كَبِيرٌ" },
        { arabic: "الْكِتَابُ", meaning: "mubtada' pada: الْكِتَابُ جَدِيدٌ" },
        { arabic: "أَحْمَدُ", meaning: "mubtada' pada: أَحْمَدُ مُجْتَهِدٌ" },
        { arabic: "الْمَدْرَسَةُ", meaning: "mubtada' pada: الْمَدْرَسَةُ وَاسِعَةٌ" },
        { arabic: "الطَّالِبُ", meaning: "mubtada' pada: الطَّالِبُ مُجْتَهِدٌ" },
        { arabic: "فَاطِمَةُ", meaning: "mubtada' pada: فَاطِمَةُ نَشِيطَةٌ" },
      ],
    },
    {
      kind: "definition", title: "Definisi Khabar", arabic: "الْخَبَرُ",
      text: "Khabar adalah bagian yang menyempurnakan makna mubtada' (predikat). Ia memberi tahu keadaan atau keterangan tentang mubtada', dan letaknya setelah mubtada'.",
      examples: [
        { arabic: "كَبِيرٌ", meaning: "khabar pada: الْبَيْتُ كَبِيرٌ" },
        { arabic: "جَدِيدٌ", meaning: "khabar pada: الْكِتَابُ جَدِيدٌ" },
        { arabic: "مُجْتَهِدٌ", meaning: "khabar pada: أَحْمَدُ مُجْتَهِدٌ" },
        { arabic: "وَاسِعَةٌ", meaning: "khabar pada: الْمَدْرَسَةُ وَاسِعَةٌ" },
        { arabic: "بَارِدٌ", meaning: "khabar pada: الْمَاءُ بَارِدٌ" },
        { arabic: "نَشِيطَةٌ", meaning: "khabar pada: فَاطِمَةُ نَشِيطَةٌ" },
      ],
    },
    {
      kind: "parts", title: "Contoh Mubtada' dan Khabar", showRoles: true,
      intro: "Temukan mubtada' di depan dan khabar di belakangnya pada setiap kalimat berikut.",
      items: [
        P("الْوَلَدُ", "anak laki-laki itu", "ذَكِيٌّ", "pandai", "Anak laki-laki itu pandai"),
        P("الْبِنْتُ", "anak perempuan itu", "نَشِيطَةٌ", "giat", "Anak perempuan itu giat"),
        P("الدَّرْسُ", "pelajaran itu", "سَهْلٌ", "mudah", "Pelajaran itu mudah"),
        P("الْمَسْجِدُ", "masjid itu", "نَظِيفٌ", "bersih", "Masjid itu bersih"),
        P("الْبَابُ", "pintu itu", "مَفْتُوحٌ", "terbuka", "Pintu itu terbuka"),
        P("الْغُرْفَةُ", "kamar itu", "نَظِيفَةٌ", "bersih", "Kamar itu bersih"),
      ],
    },
  ],
  3: [
    {
      kind: "signs", title: "Syarat Mubtada'",
      intro: "Syarat utama mubtada' adalah isim ma'rifat, yaitu isim yang sudah jelas atau tertentu. Perhatikan bagian merah sebagai penandanya.",
      items: [
        { name: "1. Berupa isim", rule: "Mubtada' harus isim, bukan fi'il dan bukan huruf.", segs: [{ t: "الْبَيْتُ", hl: true }, { t: " كَبِيرٌ" }], part: "الْبَيْتُ", meaning: "rumah itu besar",
          extra: [X("الْبَابُ مَفْتُوحٌ", "pintu itu terbuka"), X("الْمَسْجِدُ نَظِيفٌ", "masjid itu bersih"), X("الدَّرْسُ سَهْلٌ", "pelajaran itu mudah")] },
        { name: "2. Ma'rifat: dimasuki ال", rule: "Isim yang diawali ال sudah tertentu, sehingga ma'rifat.", segs: [{ t: "الْ", hl: true }, { t: "قَلَمُ" }], part: "الْ", meaning: "pena itu",
          extra: [X("الْكِتَابُ جَدِيدٌ", "buku itu baru"), X("الْمَاءُ بَارِدٌ", "air itu dingin"), X("الطَّالِبُ مُجْتَهِدٌ", "siswa itu rajin")] },
        { name: "3. Ma'rifat: nama orang", rule: "Nama orang pasti tertentu, sehingga ma'rifat.", segs: [{ t: "أَحْمَدُ", hl: true }, { t: " مُجْتَهِدٌ" }], part: "أَحْمَدُ", meaning: "Ahmad rajin",
          extra: [X("فَاطِمَةُ مُجْتَهِدَةٌ", "Fatimah rajin"), X("يُوسُفُ ذَكِيٌّ", "Yusuf pandai"), X("زَيْنَبُ نَشِيطَةٌ", "Zainab giat")] },
      ],
    },
    {
      kind: "signs", title: "Syarat Khabar",
      intro: "Khabar pada umumnya berupa isim nakirah, yaitu isim yang belum tertentu dan ditandai tanwin. Perhatikan bagian merah sebagai penandanya.",
      items: [
        { name: "1. Berupa isim nakirah", rule: "Khabar tidak tertentu, sehingga bertanwin di akhirnya.", segs: [{ t: "كَبِي" }, { t: "رٌ", hl: true }], part: "رٌ", meaning: "(sesuatu yang) besar",
          extra: [X("الْقَلَمُ جَدِيدٌ", "pena itu baru"), X("الْمَدْرَسَةُ وَاسِعَةٌ", "sekolah itu luas"), X("الْبَابُ مَفْتُوحٌ", "pintu itu terbuka")] },
        { name: "2. Tidak dimasuki ال", rule: "Jika diberi ال (الْكَبِيرُ), maknanya menjadi \"yang besar\" dan tidak lagi menjadi khabar.", segs: [{ t: "كَبِيرٌ", hl: true }], part: "كَبِيرٌ", meaning: "besar (tanpa ال)",
          extra: [X("الْمَاءُ بَارِدٌ", "air itu dingin"), X("الدَّرْسُ سَهْلٌ", "pelajaran itu mudah"), X("الْمَسْجِدُ نَظِيفٌ", "masjid itu bersih")] },
        { name: "3. Letaknya setelah mubtada'", rule: "Mubtada' berada di depan, lalu khabar menyusul di belakangnya.", segs: [{ t: "الْبَيْتُ " }, { t: "كَبِيرٌ", hl: true }], part: "كَبِيرٌ", meaning: "rumah itu besar",
          extra: [X("أَحْمَدُ مُجْتَهِدٌ", "Ahmad rajin"), X("الْبِنْتُ نَشِيطَةٌ", "anak perempuan itu giat"), X("الْكِتَابُ جَدِيدٌ", "buku itu baru")] },
      ],
    },
    {
      kind: "parts", title: "Contoh Syarat Mubtada' dan Khabar", showRoles: false,
      intro: "Lihat bagaimana setiap kalimat memenuhi syarat mubtada' (ma'rifat) dan khabar (nakirah).",
      items: [
        P("الْكِتَابُ", "buku itu", "جَدِيدٌ", "baru", "Buku itu baru", "Mubtada' ma'rifat karena diawali ال. Khabar nakirah karena bertanwin."),
        P("أَحْمَدُ", "Ahmad", "مُجْتَهِدٌ", "rajin", "Ahmad rajin", "Mubtada' ma'rifat karena nama orang. Khabar nakirah karena bertanwin."),
        P("الْمَاءُ", "air itu", "بَارِدٌ", "dingin", "Air itu dingin", "Mubtada' ma'rifat karena diawali ال. Khabar nakirah karena bertanwin."),
        P("فَاطِمَةُ", "Fatimah", "نَشِيطَةٌ", "giat", "Fatimah giat", "Mubtada' ma'rifat karena nama orang. Khabar nakirah karena bertanwin."),
        P("الْبَابُ", "pintu itu", "مَفْتُوحٌ", "terbuka", "Pintu itu terbuka", "Mubtada' ma'rifat karena diawali ال. Khabar nakirah karena bertanwin."),
        P("يُوسُفُ", "Yusuf", "ذَكِيٌّ", "pandai", "Yusuf pandai", "Mubtada' ma'rifat karena nama orang. Khabar nakirah karena bertanwin."),
      ],
    },
  ],
  4: [
    {
      kind: "signs", title: "Ketentuan 1: I'rab Mubtada' dan Khabar adalah Rafa'",
      intro: "I'rab mubtada' dan khabar adalah rafa' (marfu'). Pada kata tunggal, tanda rafa' adalah huruf terakhir berharakat dhammah atau tanwin dhammah. Perhatikan bagian merah.",
      items: [
        { name: "1. Mubtada' berakhiran dhammah", rule: "Mubtada' ma'rifat dibaca dhammah (ـُ) di akhir kata.", segs: [{ t: "الْبَيْ" }, { t: "تُ", hl: true }], part: "تُ", meaning: "rumah itu",
          extra: [X("الْقَلَمُ جَدِيدٌ", "pena itu baru"), X("الْمَسْجِدُ نَظِيفٌ", "masjid itu bersih"), X("الدَّرْسُ سَهْلٌ", "pelajaran itu mudah")] },
        { name: "2. Khabar berakhiran tanwin dhammah", rule: "Khabar nakirah dibaca tanwin dhammah (ـٌ) di akhir kata.", segs: [{ t: "كَبِي" }, { t: "رٌ", hl: true }], part: "رٌ", meaning: "besar",
          extra: [X("الْبَابُ مَفْتُوحٌ", "pintu itu terbuka"), X("الْمَاءُ بَارِدٌ", "air itu dingin"), X("الطَّالِبُ مُجْتَهِدٌ", "siswa itu rajin")] },
        { name: "3. Keduanya rafa'", rule: "Dalam satu kalimat, kedua akhir kata itu sama-sama rafa'.", segs: [{ t: "الْبَيْ" }, { t: "تُ", hl: true }, { t: " كَبِي" }, { t: "رٌ", hl: true }], part: "تُ + رٌ", meaning: "rumah itu besar",
          extra: [X("الْمَدْرَسَةُ وَاسِعَةٌ", "sekolah itu luas"), X("الْوَلَدُ ذَكِيٌّ", "anak laki-laki itu pandai"), X("الْحَدِيقَةُ جَمِيلَةٌ", "taman itu indah")] },
        { name: "4. Nama orang juga rafa'", rule: "Mubtada' berupa nama orang tetap berakhiran dhammah.", segs: [{ t: "أَحْمَ" }, { t: "دُ", hl: true }, { t: " مُجْتَهِ" }, { t: "دٌ", hl: true }], part: "دُ + دٌ", meaning: "Ahmad rajin",
          extra: [X("فَاطِمَةُ نَشِيطَةٌ", "Fatimah giat"), X("يُوسُفُ ذَكِيٌّ", "Yusuf pandai"), X("زَيْنَبُ مُجْتَهِدَةٌ", "Zainab rajin")] },
      ],
    },
    {
      kind: "signs", title: "Ketentuan 2: Ketika Mubtada' Muannats",
      intro: "Khabar mengikuti jenis mubtada'. Mubtada' mudzakkar (maskulin) memakai khabar mudzakkar. Mubtada' muannats (feminin) memakai khabar muannats yang berakhiran ة.",
      items: [
        { name: "1. Mubtada' mudzakkar", rule: "Khabar juga mudzakkar, tanpa ة di akhirnya.", segs: [{ t: "الْقَلَمُ " }, { t: "جَدِيدٌ", hl: true }], part: "جَدِيدٌ", meaning: "pena itu baru",
          extra: [X("الْوَلَدُ نَشِيطٌ", "anak laki-laki itu giat"), X("الْمَسْجِدُ نَظِيفٌ", "masjid itu bersih"), X("الْبَابُ مَفْتُوحٌ", "pintu itu terbuka")] },
        { name: "2. Mubtada' muannats", rule: "Khabar ikut muannats, ditandai ة di akhirnya.", segs: [{ t: "السَّيَّارَةُ جَدِيدَ" }, { t: "ةٌ", hl: true }], part: "ةٌ", meaning: "mobil itu baru",
          extra: [X("الْمَدْرَسَةُ وَاسِعَةٌ", "sekolah itu luas"), X("الْحَدِيقَةُ جَمِيلَةٌ", "taman itu indah"), X("الْغُرْفَةُ نَظِيفَةٌ", "kamar itu bersih")] },
        { name: "3. Muannats untuk perempuan", rule: "Anak perempuan (الْبِنْتُ) adalah muannats, maka khabarnya berakhiran ة.", segs: [{ t: "الْبِنْتُ نَشِيطَ" }, { t: "ةٌ", hl: true }], part: "ةٌ", meaning: "anak perempuan itu giat",
          extra: [X("الْبِنْتُ ذَكِيَّةٌ", "anak perempuan itu pandai"), X("فَاطِمَةُ مُجْتَهِدَةٌ", "Fatimah rajin"), X("الطَّالِبَةُ نَشِيطَةٌ", "siswi itu giat")] },
      ],
    },
    {
      kind: "signs", title: "Ketentuan 3: Ketika Mubtada' Mutsanna dan Jamak",
      intro: "Khabar juga mengikuti jumlah mubtada'. Jika mubtada' mutsanna (bermakna dua), khabar mutsanna. Jika mubtada' jamak (lebih dari dua), khabar jamak. Tanda rafa'-nya berubah: alif pada mutsanna, waw pada jamak mudzakkar salim, dhammah pada jamak muannats salim.",
      items: [
        { name: "1. Mutsanna mudzakkar (dua)", rule: "Mubtada' dan khabar sama-sama berakhiran ـَانِ. Tanda rafa'-nya alif.", segs: [{ t: "الْوَلَدَ" }, { t: "انِ", hl: true }, { t: " نَشِيطَ" }, { t: "انِ", hl: true }], part: "ـَانِ", meaning: "dua anak laki-laki itu giat",
          extra: [X("الْكِتَابَانِ جَدِيدَانِ", "dua buku itu baru"), X("الطَّالِبَانِ مُجْتَهِدَانِ", "dua siswa itu rajin"), X("الْمَسْجِدَانِ نَظِيفَانِ", "dua masjid itu bersih")] },
        { name: "2. Mutsanna muannats (dua)", rule: "Khabar mutsanna muannats memakai ـَتَانِ.", segs: [{ t: "الْبِنْتَ" }, { t: "انِ", hl: true }, { t: " نَشِيطَتَ" }, { t: "انِ", hl: true }], part: "ـَانِ", meaning: "dua anak perempuan itu giat",
          extra: [X("الْمَدْرَسَتَانِ وَاسِعَتَانِ", "dua sekolah itu luas"), X("الْغُرْفَتَانِ نَظِيفَتَانِ", "dua kamar itu bersih"), X("الطَّالِبَتَانِ مُجْتَهِدَتَانِ", "dua siswi itu rajin")] },
        { name: "3. Jamak mudzakkar salim", rule: "Mubtada' dan khabar sama-sama berakhiran ـُونَ. Tanda rafa'-nya waw.", segs: [{ t: "الْمُسْلِمُ" }, { t: "ونَ", hl: true }, { t: " مُجْتَهِدُ" }, { t: "ونَ", hl: true }], part: "ـُونَ", meaning: "kaum muslimin itu rajin",
          extra: [X("الْمُعَلِّمُونَ نَشِيطُونَ", "para guru itu giat"), X("الطَّالِبُونَ مُجْتَهِدُونَ", "para siswa itu rajin"), X("الْمُدَرِّسُونَ مَاهِرُونَ", "para pengajar itu terampil")] },
        { name: "4. Jamak muannats salim", rule: "Mubtada' dan khabar sama-sama berakhiran ـَاتُ / ـَاتٌ. Tanda rafa'-nya dhammah.", segs: [{ t: "الْمُسْلِمَ" }, { t: "اتُ", hl: true }, { t: " مُجْتَهِدَ" }, { t: "اتٌ", hl: true }], part: "ـَاتُ + ـَاتٌ", meaning: "para muslimah itu rajin",
          extra: [X("الْمُعَلِّمَاتُ نَشِيطَاتٌ", "para guru perempuan itu giat"), X("الطَّالِبَاتُ مُجْتَهِدَاتٌ", "para siswi itu rajin"), X("الْمُمَرِّضَاتُ مَاهِرَاتٌ", "para perawat perempuan itu terampil")] },
      ],
    },
    {
      kind: "recap", title: "Rangkuman Pos 4: Ketentuan Mubtada' dan Khabar",
      intro: "Ingat empat ketentuan berikut setiap kali menyusun jumlah ismiyah.",
      points: [
        { head: "1. I'rab: rafa'", text: "Mubtada' dan khabar sama-sama rafa' (marfu'). Pada kata tunggal, tandanya dhammah atau tanwin dhammah.", examples: [X("الْبَيْتُ كَبِيرٌ", "rumah itu besar")] },
        { head: "2. Jenis: khabar mengikuti mubtada'", text: "Mubtada' mudzakkar memakai khabar mudzakkar. Mubtada' muannats memakai khabar muannats berakhiran ة.", examples: [X("الْقَلَمُ جَدِيدٌ", "pena itu baru"), X("الْمَدْرَسَةُ وَاسِعَةٌ", "sekolah itu luas")] },
        { head: "3. Mutsanna (dua)", text: "Mubtada' mutsanna memakai khabar mutsanna. Akhirannya ـَانِ (muannats: ـَتَانِ).", examples: [X("الْوَلَدَانِ نَشِيطَانِ", "dua anak laki-laki itu giat"), X("الْبِنْتَانِ نَشِيطَتَانِ", "dua anak perempuan itu giat")] },
        { head: "4. Jamak (lebih dari dua)", text: "Mubtada' jamak memakai khabar jamak. Jamak mudzakkar salim berakhiran ـُونَ, jamak muannats salim berakhiran ـَاتٌ.", examples: [X("الْمُسْلِمُونَ مُجْتَهِدُونَ", "kaum muslimin itu rajin"), X("الْمُسْلِمَاتُ مُجْتَهِدَاتٌ", "para muslimah itu rajin")] },
      ],
      tip: "Rumusnya: mubtada' dan khabar harus sama jenis, sama jumlah, dan sama-sama rafa'.",
    },
  ],
};

export const mubtadaSummaryRows = [
  { aspect: "Arti", a: "Subjek, yang sedang dibicarakan", b: "Predikat, keterangan tentang mubtada'" },
  { aspect: "Letak", a: "Di awal kalimat", b: "Setelah mubtada'" },
  { aspect: "Syarat", a: "Isim ma'rifat (diawali ال atau nama orang)", b: "Isim nakirah (bertanwin), tanpa ال" },
  { aspect: "I'rab", a: "Rafa': dhammah (ـُ)", b: "Rafa': tanwin dhammah (ـٌ)" },
  { aspect: "Ketentuan jenis dan jumlah", a: "Mudzakkar/muannats; mufrad, mutsanna, jamak", b: "Mengikuti mubtada' (muannats ة, mutsanna ـَانِ, jamak ـُونَ / ـَاتٌ)" },
  { aspect: "Contoh", a: "الْبَيْتُ (rumah itu)", b: "كَبِيرٌ (besar)" },
];

/* ============================================================
   MATERI 03: FI'IL DAN FA'IL (الْجُمْلَةُ الْفِعْلِيَّةُ)
   Susunan pos sama: 6 pos pada peta Pasar Malam. Pos 1-5 = materi lalu evaluasi (5, 5, 7, 6, 7 soal), Pos 6 = skor.
   ============================================================ */
export const fiilfailPositions: MapPosition[] = [
  { id: 1, title: "Pengertian", subtitle: "Jumlah fi'liyah = fi'il + fa'il", icon: "🏪", arabic: "التَّعْرِيفُ", x: 0, y: 0, color: "#e03a5a" },
  { id: 2, title: "Jenis Fi'il", subtitle: "Madhi, mudhari', dan amr", icon: "🎪", arabic: "أَنْوَاعُ الْفِعْلِ", x: 0, y: 0, color: "#1e88e5" },
  { id: 3, title: "Jenis Fa'il", subtitle: "Bentuk, jenis kelamin, dan jumlah fa'il", icon: "🏮", arabic: "أَنْوَاعُ الْفَاعِلِ", x: 0, y: 0, color: "#1f9a58" },
  { id: 4, title: "Tanda-Tanda", subtitle: "Ciri fi'il dan ciri fa'il", icon: "🔎", arabic: "الْعَلَامَاتُ", x: 0, y: 0, color: "#8e44ad" },
  { id: 5, title: "I'rab", subtitle: "Fa'il marfu' dan kesesuaian fi'il", icon: "🎡", arabic: "الْإِعْرَابُ", x: 0, y: 0, color: "#f5a623" },
  { id: 6, title: "Latihan Soal", subtitle: "Skor setiap pos dan nilai akhir", icon: "🏆", arabic: "النَّتِيجَةُ", x: 0, y: 0, color: "#ec407a" },
];

const g = (t: string, hl = false): Seg => (hl ? { t, hl: true } : { t });
const SG = (name: string, rule: string, segs: Seg[], part: string, meaning: string, extra: { ar: string; id: string }[]) => ({ name, rule, segs, part, meaning, extra });
const V = (f: string, fi: string, a: string, ai: string, meaning: string, note?: string, obj?: [string, string]): VerbalExample =>
  ({ fiil: { ar: f, id: fi }, fail: { ar: a, id: ai }, ...(obj ? { obj: { ar: obj[0], id: obj[1] } } : {}), meaning, ...(note ? { note } : {}) });

export const fiilfailSlides: Record<number, Slide[]> = {
  1: [
    {
      kind: "definition", title: "Jumlah Fi'liyah: Fi'il Lebih Dulu, Lalu Fa'il", arabic: "الْجُمْلَةُ الْفِعْلِيَّةُ",
      text: "Kalimat yang diawali dengan kata kerja disebut jumlah fi'liyah. Pola dasarnya: fi'il (kata kerja) lalu fa'il (pelaku). Berbeda dengan bahasa Indonesia yang berpola subjek lalu predikat, dalam bahasa Arab kata kerja diletakkan lebih dulu daripada pelakunya.",
      examples: [
        { arabic: "كَتَبَ أَحْمَدُ", meaning: "Ahmad telah menulis" },
        { arabic: "ذَهَبَ الطَّالِبُ", meaning: "Siswa itu telah pergi" },
        { arabic: "جَلَسَ الْوَلَدُ", meaning: "Anak laki-laki itu telah duduk" },
        { arabic: "قَرَأَتْ عَائِشَةُ", meaning: "Aisyah telah membaca" },
        { arabic: "يَكْتُبُ الْمُدَرِّسُ", meaning: "Guru itu sedang menulis" },
        { arabic: "تَذْهَبُ فَاطِمَةُ", meaning: "Fatimah sedang pergi" },
      ],
    },
    {
      kind: "definition", title: "Definisi Fi'il", arabic: "الْفِعْلُ",
      text: "Fi'il adalah kata yang menunjukkan pekerjaan atau peristiwa yang terikat oleh waktu (kata kerja). Pada jumlah fi'liyah, fi'il berada di awal kalimat dan berfungsi sebagai predikat.",
      examples: [
        { arabic: "كَتَبَ", meaning: "telah menulis" },
        { arabic: "ذَهَبَ", meaning: "telah pergi" },
        { arabic: "جَلَسَ", meaning: "telah duduk" },
        { arabic: "يَقْرَأُ", meaning: "sedang membaca" },
        { arabic: "يَكْتُبُ", meaning: "sedang menulis" },
        { arabic: "يَذْهَبُ", meaning: "sedang pergi" },
      ],
    },
    {
      kind: "definition", title: "Definisi Fa'il", arabic: "الْفَاعِلُ",
      text: "Fa'il adalah isim (kata benda atau nama) yang melakukan pekerjaan. Letaknya selalu setelah fi'il. Dalam bahasa Indonesia, fa'il sama dengan subjek atau pelaku.",
      examples: [
        { arabic: "أَحْمَدُ", meaning: "fa'il pada: كَتَبَ أَحْمَدُ" },
        { arabic: "الطَّالِبُ", meaning: "fa'il pada: ذَهَبَ الطَّالِبُ" },
        { arabic: "فَاطِمَةُ", meaning: "fa'il pada: ذَهَبَتْ فَاطِمَةُ" },
        { arabic: "الْمُدَرِّسُ", meaning: "fa'il pada: يَكْتُبُ الْمُدَرِّسُ" },
        { arabic: "الْوَلَدُ", meaning: "fa'il pada: جَلَسَ الْوَلَدُ" },
        { arabic: "عَائِشَةُ", meaning: "fa'il pada: قَرَأَتْ عَائِشَةُ" },
      ],
    },
    {
      kind: "verbal", title: "Contoh Fi'il dan Fa'il", showRoles: true,
      intro: "Perhatikan setiap kalimat. Merah muda adalah fi'il (kata kerja), biru adalah fa'il (pelaku), dan abu-abu adalah objek bila ada.",
      items: [
        V("كَتَبَ", "telah menulis", "أَحْمَدُ", "Ahmad", "Ahmad telah menulis"),
        V("ذَهَبَ", "telah pergi", "الطَّالِبُ", "siswa itu", "Siswa itu telah pergi"),
        V("جَلَسَ", "telah duduk", "الْوَلَدُ", "anak laki-laki itu", "Anak laki-laki itu telah duduk"),
        V("قَرَأَ", "telah membaca", "أَحْمَدُ", "Ahmad", "Ahmad telah membaca Al-Qur'an", undefined, ["الْقُرْآنَ", "Al-Qur'an"]),
        V("يَكْتُبُ", "sedang menulis", "الْمُدَرِّسُ", "guru itu", "Guru itu sedang menulis pelajaran", undefined, ["الدَّرْسَ", "pelajaran"]),
        V("تَذْهَبُ", "sedang pergi", "فَاطِمَةُ", "Fatimah", "Fatimah sedang pergi"),
      ],
      tip: "Cara mudah: cari kata kerja di depan, itulah fi'il. Lalu tanya siapa yang melakukannya, itulah fa'il.",
    },
  ],
  2: [
    {
      kind: "definition", title: "Fi'il Madhi: Sudah Dilakukan", arabic: "الْفِعْلُ الْمَاضِي",
      text: "Fi'il madhi adalah kata kerja bentuk lampau, yaitu pekerjaan yang sudah dilakukan. Bentuk dasarnya berakhiran fathah.",
      examples: [
        { arabic: "كَتَبَ", meaning: "telah menulis" },
        { arabic: "ذَهَبَ", meaning: "telah pergi" },
        { arabic: "جَلَسَ", meaning: "telah duduk" },
        { arabic: "قَرَأَ", meaning: "telah membaca" },
        { arabic: "أَكَلَ", meaning: "telah makan" },
        { arabic: "شَرِبَ", meaning: "telah minum" },
      ],
    },
    {
      kind: "definition", title: "Fi'il Mudhari': Sedang atau Akan Dilakukan", arabic: "الْفِعْلُ الْمُضَارِعُ",
      text: "Fi'il mudhari' adalah kata kerja bentuk sekarang atau akan datang, yaitu pekerjaan yang sedang atau akan dilakukan. Awal katanya selalu diawali salah satu huruf أ ن ي ت.",
      examples: [
        { arabic: "يَكْتُبُ", meaning: "sedang menulis" },
        { arabic: "يَذْهَبُ", meaning: "sedang pergi" },
        { arabic: "يَجْلِسُ", meaning: "sedang duduk" },
        { arabic: "يَقْرَأُ", meaning: "sedang membaca" },
        { arabic: "يَأْكُلُ", meaning: "sedang makan" },
        { arabic: "يَشْرَبُ", meaning: "sedang minum" },
      ],
    },
    {
      kind: "definition", title: "Fi'il Amr: Perintah", arabic: "فِعْلُ الْأَمْرِ",
      text: "Fi'il amr adalah kata kerja perintah. Pelajaran ini fokus pada madhi dan mudhari', sedangkan fi'il amr menjadi pengetahuan tambahan.",
      examples: [
        { arabic: "اُكْتُبْ", meaning: "tulislah!" },
        { arabic: "اِذْهَبْ", meaning: "pergilah!" },
        { arabic: "اِجْلِسْ", meaning: "duduklah!" },
        { arabic: "اِقْرَأْ", meaning: "bacalah!" },
        { arabic: "كُلْ", meaning: "makanlah!" },
        { arabic: "اِشْرَبْ", meaning: "minumlah!" },
      ],
    },
    {
      kind: "verbal", title: "Contoh: Madhi dan Mudhari' dengan Fa'il yang Sama", showRoles: false,
      intro: "Lihat bagaimana bentuk fi'il berubah ketika waktunya berubah, sedangkan fa'il-nya tetap.",
      items: [
        V("كَتَبَ", "telah menulis", "أَحْمَدُ", "Ahmad", "Ahmad telah menulis", "Fi'il madhi: pekerjaan sudah dilakukan."),
        V("يَكْتُبُ", "sedang menulis", "أَحْمَدُ", "Ahmad", "Ahmad sedang menulis", "Fi'il mudhari': pekerjaan sedang atau akan dilakukan."),
        V("ذَهَبَ", "telah pergi", "الطَّالِبُ", "siswa itu", "Siswa itu telah pergi", "Fi'il madhi: pekerjaan sudah dilakukan."),
        V("يَذْهَبُ", "sedang pergi", "الطَّالِبُ", "siswa itu", "Siswa itu sedang pergi", "Fi'il mudhari': pekerjaan sedang atau akan dilakukan."),
        V("جَلَسَ", "telah duduk", "الْوَلَدُ", "anak laki-laki itu", "Anak laki-laki itu telah duduk", "Fi'il madhi: pekerjaan sudah dilakukan."),
        V("يَجْلِسُ", "sedang duduk", "الْوَلَدُ", "anak laki-laki itu", "Anak laki-laki itu sedang duduk", "Fi'il mudhari': pekerjaan sedang atau akan dilakukan."),
      ],
      tip: "Madhi artinya sudah, mudhari' artinya sedang atau akan, dan amr artinya perintah.",
    },
  ],
  3: [
    {
      kind: "signs", title: "Fa'il Berdasarkan Bentuknya",
      intro: "Fa'il selalu berupa isim. Bentuknya bisa nama orang, kata benda umum, atau profesi. Perhatikan bagian merah sebagai fa'il.",
      items: [
        SG("1. Nama orang laki-laki", "Nama laki-laki yang melakukan pekerjaan.", [g("كَتَبَ "), g("أَحْمَدُ", true)], "أَحْمَدُ", "Ahmad telah menulis",
          [X("ذَهَبَ يُوسُفُ", "Yusuf telah pergi"), X("جَلَسَ إِبْرَاهِيمُ", "Ibrahim telah duduk"), X("قَرَأَ أَحْمَدُ", "Ahmad telah membaca")]),
        SG("2. Nama orang perempuan", "Nama perempuan yang melakukan pekerjaan.", [g("ذَهَبَتْ "), g("فَاطِمَةُ", true)], "فَاطِمَةُ", "Fatimah telah pergi",
          [X("قَرَأَتْ عَائِشَةُ", "Aisyah telah membaca"), X("جَلَسَتْ خَدِيجَةُ", "Khadijah telah duduk"), X("كَتَبَتْ زَيْنَبُ", "Zainab telah menulis")]),
        SG("3. Kata benda umum", "Kata benda biasa yang diawali ال.", [g("جَلَسَ "), g("الْوَلَدُ", true)], "الْوَلَدُ", "anak laki-laki itu telah duduk",
          [X("ذَهَبَ الطَّالِبُ", "siswa itu telah pergi"), X("يَقْرَأُ الرَّجُلُ", "laki-laki itu sedang membaca"), X("تَجْلِسُ الْبِنْتُ", "anak perempuan itu sedang duduk")]),
        SG("4. Profesi", "Nama pekerjaan seseorang, seperti guru dan dokter.", [g("يَكْتُبُ "), g("الْمُدَرِّسُ", true)], "الْمُدَرِّسُ", "guru itu sedang menulis",
          [X("ذَهَبَ الطَّبِيبُ", "dokter itu telah pergi"), X("يَقْرَأُ الْمُعَلِّمُ", "guru itu sedang membaca"), X("جَلَسَ الْمُهَنْدِسُ", "insinyur itu telah duduk")]),
      ],
    },
    {
      kind: "signs", title: "Fa'il Mudzakkar dan Muannats",
      intro: "Fa'il bisa laki-laki (mudzakkar) atau perempuan (muannats). Fa'il muannats biasanya berakhiran ة atau berupa nama perempuan.",
      items: [
        SG("1. Fa'il mudzakkar", "Laki-laki tanpa ة di akhirnya.", [g("جَلَسَ "), g("الْوَلَدُ", true)], "الْوَلَدُ", "anak laki-laki itu",
          [X("الطَّالِبُ", "siswa"), X("الْمُدَرِّسُ", "guru laki-laki"), X("يُوسُفُ", "Yusuf")]),
        SG("2. Fa'il muannats berakhiran ة", "Kata benda perempuan sering berakhiran ة.", [g("الطَّالِبَ"), g("ةُ", true)], "ةُ", "siswi",
          [X("الْمُدَرِّسَةُ", "guru perempuan"), X("الطَّبِيبَةُ", "dokter perempuan"), X("الْمُعَلِّمَةُ", "guru perempuan")]),
        SG("3. Nama perempuan", "Nama perempuan umumnya muannats, banyak yang berakhiran ة.", [g("فَاطِمَ"), g("ةُ", true)], "ةُ", "Fatimah",
          [X("عَائِشَةُ", "Aisyah"), X("خَدِيجَةُ", "Khadijah"), X("مَرْيَمُ", "Maryam")]),
      ],
    },
    {
      kind: "signs", title: "Fa'il Berdasarkan Jumlahnya",
      intro: "Fa'il bisa satu (mufrad), dua (mutsanna), atau banyak (jamak). Perhatikan bagian merah sebagai penandanya.",
      items: [
        SG("1. Mufrad (satu)", "Satu pelaku, tanpa tambahan akhiran jumlah.", [g("الطَّالِبُ", true)], "الطَّالِبُ", "seorang siswa",
          [X("الْوَلَدُ", "seorang anak laki-laki"), X("الْمُعَلِّمُ", "seorang guru"), X("الطَّبِيبُ", "seorang dokter")]),
        SG("2. Mutsanna (dua)", "Dua pelaku, berakhiran ـَانِ.", [g("الطَّالِبَ"), g("انِ", true)], "ـَانِ", "dua siswa",
          [X("الْوَلَدَانِ", "dua anak laki-laki"), X("الْمُعَلِّمَانِ", "dua guru"), X("الطَّبِيبَانِ", "dua dokter")]),
        SG("3. Jamak salim", "Banyak pelaku dengan akhiran ـُونَ (laki-laki) atau ـَاتُ (perempuan).", [g("الْمُعَلِّمُ"), g("ونَ", true)], "ـُونَ", "para guru",
          [X("الطَّالِبُونَ", "para siswa"), X("الْمُدَرِّسُونَ", "para pengajar"), X("الطَّالِبَاتُ", "para siswi")]),
        SG("4. Jamak taksir", "Banyak pelaku dengan bentuk kata yang berubah.", [g("الطُّلَّابُ", true)], "الطُّلَّابُ", "para siswa",
          [X("الْأَوْلَادُ", "anak-anak laki-laki"), X("الْكُتَّابُ", "para penulis"), X("الْأَطْفَالُ", "anak-anak")]),
      ],
    },
    {
      kind: "verbal", title: "Contoh Berbagai Jenis Fa'il", showRoles: false,
      intro: "Setiap kalimat berikut memiliki fa'il dengan jenis yang berbeda.",
      items: [
        V("ذَهَبَ", "telah pergi", "يُوسُفُ", "Yusuf", "Yusuf telah pergi", "Fa'il nama orang laki-laki (mudzakkar, mufrad)."),
        V("ذَهَبَتْ", "telah pergi", "فَاطِمَةُ", "Fatimah", "Fatimah telah pergi", "Fa'il nama orang perempuan (muannats, mufrad)."),
        V("جَلَسَ", "telah duduk", "الطَّالِبُ", "siswa itu", "Siswa itu telah duduk", "Fa'il kata benda umum (mudzakkar, mufrad)."),
        V("كَتَبَ", "telah menulis", "الْمُدَرِّسُ", "guru itu", "Guru itu telah menulis pelajaran", "Fa'il profesi (mudzakkar, mufrad).", ["الدَّرْسَ", "pelajaran"]),
        V("يَذْهَبُ", "sedang pergi", "الطَّالِبَانِ", "dua siswa itu", "Dua siswa itu sedang pergi", "Fa'il mutsanna (dua). Fi'il tetap tunggal."),
        V("يَذْهَبُ", "sedang pergi", "الطُّلَّابُ", "para siswa itu", "Para siswa itu sedang pergi", "Fa'il jamak (banyak). Fi'il tetap tunggal."),
      ],
    },
  ],
  4: [
    {
      kind: "signs", title: "Tanda-Tanda Fi'il",
      intro: "Fi'il dikenali dari bentuk awal dan akhir katanya. Perhatikan bagian merah sebagai penandanya.",
      items: [
        SG("1. Madhi: berakhiran fathah", "Fi'il madhi pada umumnya berakhiran fathah.", [g("كَتَ"), g("بَ", true)], "بَ", "telah menulis",
          [X("ذَهَبَ", "telah pergi"), X("جَلَسَ", "telah duduk"), X("قَرَأَ", "telah membaca")]),
        SG("2. Madhi untuk perempuan: tambah تْ", "Jika fa'il perempuan, fi'il madhi ditambah تْ di akhirnya.", [g("كَتَبَ"), g("تْ", true)], "تْ", "dia (perempuan) telah menulis",
          [X("ذَهَبَتْ", "dia (perempuan) telah pergi"), X("جَلَسَتْ", "dia (perempuan) telah duduk"), X("قَرَأَتْ", "dia (perempuan) telah membaca")]),
        SG("3. Mudhari': berawalan يَ", "Fi'il mudhari' diawali huruf mudhara'ah, misalnya يَ untuk laki-laki.", [g("يَ", true), g("كْتُبُ")], "يَ", "sedang menulis",
          [X("يَذْهَبُ", "sedang pergi"), X("يَجْلِسُ", "sedang duduk"), X("يَقْرَأُ", "sedang membaca")]),
        SG("4. Mudhari' untuk perempuan: berawalan تَ", "Untuk fa'il perempuan, huruf depan mudhari' diganti تَ.", [g("تَ", true), g("كْتُبُ")], "تَ", "dia (perempuan) sedang menulis",
          [X("تَذْهَبُ", "dia (perempuan) sedang pergi"), X("تَجْلِسُ", "dia (perempuan) sedang duduk"), X("تَقْرَأُ", "dia (perempuan) sedang membaca")]),
      ],
    },
    {
      kind: "signs", title: "Tanda-Tanda Fa'il",
      intro: "Fa'il dikenali dari jenis kata, letak, dan harakat akhirnya. Perhatikan bagian merah.",
      items: [
        SG("1. Berupa isim", "Fa'il adalah nama atau kata benda, bukan kata kerja.", [g("كَتَبَ "), g("أَحْمَدُ", true)], "أَحْمَدُ", "Ahmad telah menulis",
          [X("ذَهَبَ الطَّالِبُ", "siswa itu telah pergi"), X("يَقْرَأُ الْوَلَدُ", "anak itu sedang membaca"), X("جَلَسَتْ فَاطِمَةُ", "Fatimah telah duduk")]),
        SG("2. Letaknya setelah fi'il", "Fi'il berada di depan, lalu fa'il menyusul di belakangnya.", [g("ذَهَبَ "), g("الطَّالِبُ", true)], "الطَّالِبُ", "siswa itu telah pergi",
          [X("يَكْتُبُ الْمُدَرِّسُ", "guru itu sedang menulis"), X("جَلَسَ الْوَلَدُ", "anak itu telah duduk"), X("قَرَأَتْ عَائِشَةُ", "Aisyah telah membaca")]),
        SG("3. Marfu': berakhiran dhammah", "Fa'il dibaca dhammah (ـُ) di akhir kata.", [g("أَحْمَ"), g("دُ", true)], "دُ", "Ahmad",
          [X("جَلَسَ الْوَلَدُ", "anak itu telah duduk"), X("ذَهَبَ الطَّالِبُ", "siswa itu telah pergi"), X("يَكْتُبُ الْمُدَرِّسُ", "guru itu sedang menulis")]),
        SG("4. Marfu': tanwin dhammah", "Fa'il nakirah (tanpa ال) dibaca tanwin dhammah (ـٌ).", [g("رَجُ"), g("لٌ", true)], "لٌ", "seorang laki-laki",
          [X("جَلَسَ رَجُلٌ", "seorang laki-laki telah duduk"), X("ذَهَبَ وَلَدٌ", "seorang anak telah pergi"), X("قَرَأَ طَالِبٌ", "seorang siswa telah membaca")]),
      ],
    },
    {
      kind: "verbal", title: "Contoh: Mengenali Fi'il dan Fa'il", showRoles: false,
      intro: "Temukan tanda fi'il dan tanda fa'il pada setiap kalimat.",
      items: [
        V("كَتَبَ", "telah menulis", "أَحْمَدُ", "Ahmad", "Ahmad telah menulis", "Fi'il madhi berakhiran fathah. Fa'il isim marfu' (dhammah)."),
        V("كَتَبَتْ", "telah menulis", "زَيْنَبُ", "Zainab", "Zainab telah menulis", "Fi'il madhi ditambah تْ karena fa'il perempuan. Fa'il marfu'."),
        V("يَقْرَأُ", "sedang membaca", "الْوَلَدُ", "anak itu", "Anak itu sedang membaca", "Fi'il mudhari' berawalan يَ. Fa'il isim marfu' (dhammah)."),
        V("تَقْرَأُ", "sedang membaca", "الْبِنْتُ", "anak perempuan itu", "Anak perempuan itu sedang membaca", "Fi'il mudhari' berawalan تَ karena fa'il perempuan."),
        V("جَلَسَ", "telah duduk", "رَجُلٌ", "seorang laki-laki", "Seorang laki-laki telah duduk", "Fa'il nakirah dibaca tanwin dhammah."),
        V("ذَهَبَ", "telah pergi", "الطَّالِبُ", "siswa itu", "Siswa itu telah pergi", "Fa'il berada setelah fi'il dan marfu' (dhammah)."),
      ],
    },
  ],
  5: [
    {
      kind: "signs", title: "I'rab 1: Fa'il Selalu Marfu'",
      intro: "I'rab fa'il adalah rafa' (marfu'). Pada kata tunggal dan jamak taksir, tandanya dhammah atau tanwin dhammah. Fa'il tidak boleh berharakat fathah atau kasrah.",
      items: [
        SG("1. Fa'il berakhiran dhammah", "Fa'il ma'rifat dibaca dhammah (ـُ) di akhir kata.", [g("جَلَسَ الْوَلَ"), g("دُ", true)], "دُ", "anak laki-laki itu telah duduk",
          [X("ذَهَبَ الطَّالِبُ", "siswa itu telah pergi"), X("يَشْرَبُ الْأُسْتَاذُ الشَّايَ", "guru itu sedang minum teh"), X("كَتَبَ الْمُدَرِّسُ", "guru itu telah menulis")]),
        SG("2. Fa'il nakirah bertanwin dhammah", "Fa'il tanpa ال dibaca tanwin dhammah (ـٌ).", [g("جَلَسَ رَجُ"), g("لٌ", true)], "لٌ", "seorang laki-laki telah duduk",
          [X("ذَهَبَ وَلَدٌ", "seorang anak telah pergi"), X("قَرَأَ طَالِبٌ", "seorang siswa telah membaca"), X("يَكْتُبُ مُدَرِّسٌ", "seorang guru sedang menulis")]),
        SG("3. Jamak taksir juga dhammah", "Fa'il jamak taksir tetap dibaca dhammah di akhir kata.", [g("ذَهَبَ الطُّلَّا"), g("بُ", true)], "بُ", "para siswa telah pergi",
          [X("يَذْهَبُ الْأَوْلَادُ", "anak-anak sedang pergi"), X("جَلَسَ الْأَطْفَالُ", "anak-anak telah duduk"), X("كَتَبَ الْكُتَّابُ", "para penulis telah menulis")]),
        SG("4. Bukan fathah atau kasrah", "Fa'il tidak boleh diakhiri fathah atau kasrah. Yang benar الْوَلَدُ, bukan الْوَلَدَ atau الْوَلَدِ.", [g("الْوَلَ"), g("دُ", true)], "دُ", "benar: dhammah",
          [X("يَشْرَبُ الْأُسْتَاذُ", "guru itu sedang minum (benar)"), X("جَلَسَ مُحَمَّدٌ", "Muhammad telah duduk (benar)"), X("ذَهَبَ الرَّجُلُ", "laki-laki itu telah pergi (benar)")]),
      ],
    },
    {
      kind: "signs", title: "I'rab 2: Fi'il Mengikuti Jenis Fa'il",
      intro: "Bentuk fi'il harus sesuai dengan jenis fa'il. Fa'il laki-laki memakai bentuk dasar fi'il. Fa'il perempuan memakai fi'il yang ditambah tanda perempuan.",
      items: [
        SG("1. Madhi, fa'il laki-laki", "Gunakan bentuk dasar fi'il madhi.", [g("قَرَأَ", true), g(" أَحْمَدُ")], "قَرَأَ", "Ahmad telah membaca",
          [X("ذَهَبَ الطَّالِبُ", "siswa itu telah pergi"), X("جَلَسَ الْوَلَدُ", "anak itu telah duduk"), X("كَتَبَ التِّلْمِيذُ", "siswa itu telah menulis")]),
        SG("2. Madhi, fa'il perempuan", "Tambahkan تْ di akhir fi'il madhi.", [g("قَرَأَ"), g("تْ", true), g(" عَائِشَةُ")], "تْ", "Aisyah telah membaca",
          [X("ذَهَبَتْ فَاطِمَةُ", "Fatimah telah pergi"), X("جَلَسَتِ الْبِنْتُ", "anak perempuan itu telah duduk"), X("كَتَبَتِ التِّلْمِيذَةُ", "siswi itu telah menulis")]),
        SG("3. Mudhari', fa'il laki-laki", "Fi'il mudhari' berawalan يَ.", [g("يَ", true), g("قْرَأُ أَحْمَدُ")], "يَ", "Ahmad sedang membaca",
          [X("يَذْهَبُ الطَّالِبُ", "siswa itu sedang pergi"), X("يَجْلِسُ الْوَلَدُ", "anak itu sedang duduk"), X("يَكْتُبُ التِّلْمِيذُ", "siswa itu sedang menulis")]),
        SG("4. Mudhari', fa'il perempuan", "Huruf depan mudhari' diganti تَ.", [g("تَ", true), g("قْرَأُ عَائِشَةُ")], "تَ", "Aisyah sedang membaca",
          [X("تَذْهَبُ فَاطِمَةُ", "Fatimah sedang pergi"), X("تَجْلِسُ الْبِنْتُ", "anak perempuan itu sedang duduk"), X("تَكْتُبُ التِّلْمِيذَةُ", "siswi itu sedang menulis")]),
      ],
    },
    {
      kind: "signs", title: "I'rab 3: Fi'il Tetap Tunggal",
      intro: "Jika fa'il disebutkan secara jelas, fi'il di awal kalimat tetap tunggal (mufrad), meskipun fa'il-nya dua atau banyak. Jenis kelaminnya tetap mengikuti fa'il.",
      items: [
        SG("1. Fa'il satu", "Fi'il tunggal untuk satu pelaku.", [g("يَذْهَبُ", true), g(" الطَّالِبُ")], "يَذْهَبُ", "seorang siswa sedang pergi",
          [X("يَقْرَأُ الْوَلَدُ", "seorang anak sedang membaca"), X("يَكْتُبُ الْمُدَرِّسُ", "seorang guru sedang menulis"), X("يَجْلِسُ الرَّجُلُ", "seorang laki-laki sedang duduk")]),
        SG("2. Fa'il dua", "Fi'il tetap يَذْهَبُ, bukan يَذْهَبَانِ.", [g("يَذْهَبُ", true), g(" الطَّالِبَانِ")], "يَذْهَبُ", "dua siswa sedang pergi",
          [X("يَقْرَأُ الْوَلَدَانِ", "dua anak sedang membaca"), X("جَلَسَ الرَّجُلَانِ", "dua laki-laki telah duduk"), X("كَتَبَ الْمُدَرِّسَانِ", "dua guru telah menulis")]),
        SG("3. Fa'il banyak", "Fi'il tetap يَذْهَبُ, bukan يَذْهَبُونَ.", [g("يَذْهَبُ", true), g(" الطُّلَّابُ")], "يَذْهَبُ", "para siswa sedang pergi",
          [X("يَقْرَأُ الْأَوْلَادُ", "anak-anak sedang membaca"), X("جَلَسَ الرِّجَالُ", "para laki-laki telah duduk"), X("كَتَبَ الْكُتَّابُ", "para penulis telah menulis")]),
        SG("4. Fa'il perempuan banyak", "Fi'il tetap tunggal dan muannats: تَذْهَبُ atau ذَهَبَتْ.", [g("تَذْهَبُ", true), g(" الطَّالِبَاتُ")], "تَذْهَبُ", "para siswi sedang pergi",
          [X("ذَهَبَتِ الطَّالِبَاتُ", "para siswi telah pergi"), X("تَقْرَأُ الْبَنَاتُ", "anak-anak perempuan sedang membaca"), X("جَلَسَتِ الْمُعَلِّمَاتُ", "para guru perempuan telah duduk")]),
      ],
    },
    {
      kind: "recap", title: "Rangkuman Pos 5: I'rab Fi'il dan Fa'il",
      intro: "Ingat empat kaidah berikut setiap kali menyusun jumlah fi'liyah.",
      points: [
        { head: "1. Urutan: fi'il lebih dulu", text: "Jumlah fi'liyah diawali fi'il (kata kerja), lalu fa'il (pelaku), dan objek bila ada.", examples: [X("كَتَبَ أَحْمَدُ", "Ahmad telah menulis")] },
        { head: "2. Fa'il marfu'", text: "Fa'il berupa isim dan harakat akhirnya dhammah atau tanwin dhammah, bukan fathah atau kasrah.", examples: [X("يَشْرَبُ الْأُسْتَاذُ الشَّايَ", "guru itu sedang minum teh")] },
        { head: "3. Fi'il mengikuti jenis fa'il", text: "Fa'il perempuan: madhi ditambah تْ, mudhari' berawalan تَ. Fa'il laki-laki memakai bentuk dasar.", examples: [X("قَرَأَتْ عَائِشَةُ", "Aisyah telah membaca"), X("تَقْرَأُ عَائِشَةُ", "Aisyah sedang membaca")] },
        { head: "4. Fi'il tetap tunggal", text: "Meskipun fa'il dua atau banyak, fi'il di awal kalimat tetap tunggal.", examples: [X("يَذْهَبُ الطَّالِبَانِ", "dua siswa sedang pergi"), X("يَذْهَبُ الطُّلَّابُ", "para siswa sedang pergi")] },
      ],
      tip: "Rumusnya: fi'il dulu, fa'il marfu', fi'il ikut jenis fa'il, dan fi'il tetap tunggal.",
    },
  ],
};

export const fiilfailSummaryRows = [
  { aspect: "Arti", a: "Kata kerja (predikat)", b: "Pelaku (subjek)" },
  { aspect: "Jenis kata", a: "Madhi, mudhari', dan amr", b: "Isim: nama orang, kata benda, profesi" },
  { aspect: "Letak", a: "Di awal kalimat", b: "Setelah fi'il" },
  { aspect: "Tanda", a: "Madhi berakhiran fathah; mudhari' berawalan أ ن ي ت", b: "Rafa': dhammah atau tanwin dhammah" },
  { aspect: "Kesesuaian", a: "Mengikuti jenis fa'il (madhi + تْ, mudhari' berawalan تَ) dan tetap tunggal", b: "Mudzakkar atau muannats; mufrad, mutsanna, jamak" },
  { aspect: "Contoh", a: "كَتَبَ (telah menulis)", b: "أَحْمَدُ (Ahmad)" },
];

/* ============================================================
   DAFTAR MATERI (halaman Kumpulan Materi)
   ============================================================ */
export type MateriId = "mubtada" | "isimfiil" | "fiilfail";
export type Materi = {
  id: MateriId; no: string; arabic: string; title: string;
  adventure: string; mapSub: string; bubble: string; // teks pada peta
  positions: MapPosition[]; slides: Record<number, Slide[]>;
  summary: { title: string; head: [string, string]; rows: { aspect: string; a: string; b: string }[] };
  help: { b: string; t: string }[]; // langkah 3-5 pada jendela Cara Bermain
  sidekick: string; // keterangan tombol Ringkasan Materi
  line?: string; // keterangan singkat pada kartu Kumpulan Materi yang digambar ulang
};

export const materiList: Materi[] = [
  {
    id: "isimfiil", no: "01", arabic: "الاِسْمُ وَالْفِعْلُ", title: "Isim dan Fi'il",
    adventure: "Isim dan Fi'il", mapSub: "الاِسْمُ وَالْفِعْلُ",
    bubble: "Ayo jelajahi rumah-rumah dan selesaikan misi untuk belajar isim dan fi'il!",
    positions: isimfiilPositions, slides: isimfiilSlides,
    summary: { title: "Ringkasan Isim dan Fi'il", head: ["Isim", "Fi'il"], rows: tableRows.map((r) => ({ aspect: r.aspect, a: r.isim, b: r.fiil })) },
    help: [
      { b: "Pos 1 sampai 3: baca materi.", t: "Pelajari isim, fi'il, dan perbedaannya, lalu kerjakan soal evaluasi." },
      { b: "Lihat kunci jawaban.", t: "Setiap pos menampilkan jawabanmu, jawaban yang benar, dan alasannya." },
      { b: "Pos 4 dan 5: uji dirimu.", t: "Soal evaluasi menyeluruh, lalu soal akhir yang lebih sulit." },
    ],
    sidekick: "Ciri isim dan fi'il yang sudah kamu pelajari",
  },
  {
    id: "mubtada", no: "02", arabic: "الْمُبْتَدَأُ وَالْخَبَرُ", title: "Mubtada' dan Khabar",
    adventure: "Mubtada' dan Khabar", mapSub: "الْمُبْتَدَأُ وَالْخَبَرُ",
    bubble: "Ayo selesaikan misi dan pahami susunan kalimatnya!",
    positions: mubtadaPositions, slides: mubtadaSlides,
    summary: { title: "Ringkasan Mubtada' dan Khabar", head: ["Mubtada'", "Khabar"], rows: mubtadaSummaryRows },
    help: [
      { b: "Pos 1 sampai 4: baca materi.", t: "Pelajari jumlah ismiyah, definisi, syarat, dan ketentuan mubtada' dan khabar, lalu kerjakan soal evaluasi." },
      { b: "Lihat kunci jawaban.", t: "Setiap pos menampilkan jawabanmu, jawaban yang benar, dan alasannya." },
      { b: "Pos 5: tantang dirimu.", t: "Soal akhir yang lebih sulit dari pos-pos sebelumnya." },
    ],
    sidekick: "Mubtada' dan khabar yang sudah kamu pelajari",
  },
  {
    id: "fiilfail", no: "03", arabic: "الْفِعْلُ وَالْفَاعِلُ", title: "Fi'il dan Fa'il", line: "Memahami kalimat verbal (jumlah fi'liyah).",
    adventure: "Fi'il dan Fa'il", mapSub: "الْفِعْلُ وَالْفَاعِلُ",
    bubble: "Ayo jelajahi pasar malam dan selesaikan misi untuk belajar fi'il dan fa'il!",
    positions: fiilfailPositions, slides: fiilfailSlides,
    summary: { title: "Ringkasan Fi'il dan Fa'il", head: ["Fi'il", "Fa'il"], rows: fiilfailSummaryRows },
    help: [
      { b: "Pos 1 sampai 5: baca materi.", t: "Pelajari pengertian, jenis fi'il, jenis fa'il, tanda-tandanya, dan i'rab, lalu kerjakan soal evaluasi." },
      { b: "Lihat kunci jawaban.", t: "Setiap pos menampilkan jawabanmu, jawaban yang benar, dan alasannya." },
      { b: "Pos 6: lihat hasil latihanmu.", t: "Skor setiap pos dan nilai akhir ada di pos terakhir." },
    ],
    sidekick: "Fi'il dan fa'il yang sudah kamu pelajari",
  },
];

export const materiById = Object.fromEntries(materiList.map((m) => [m.id, m])) as Record<MateriId, Materi>;
