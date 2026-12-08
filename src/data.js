// GANTI SEMUA ISI FILE INI dengan data kamu sendiri.
// Foto/karya: isi `src` dengan path gambar (mis. '/img/logo1.jpg' di folder public/img).
// Kalau `src` kosong, tampil kotak placeholder.

export const profile = {
  name: "Muhammad Sahal Anwar Hadi",
  role: "Graphic Designer",
  photo: "", // mis. '/img/me.png' (PNG transparan, foto cutout)
  bio1: "Halo, saya Muhammad Sahal Anwar Hadi. Presentasi ini adalah kumpulan karya terbaik yang menunjukkan skill, kreativitas, dan pertumbuhan profesional saya.",
  bio2: "Lewat portofolio ini, ide saya ubah jadi visual yang bersih, berani, dan meninggalkan kesan.",
  stats: [
    { n: 50, l: "Projects" },
    { n: 3, l: "Tahun" },
    { n: 20, l: "Klien" },
  ],
  phone: "+62 812 0000 0000",
  ig: "@username",
  email: "email@domain.com",
};

export const skills = {
  list: [
    { n: "Branding", v: 90 },
    { n: "Social Media Posts", v: 85 },
    { n: "Print Media Designs", v: 80 },
    { n: "Video Editing", v: 70 },
  ],
  tools: [
    { k: "Ps", n: "Photoshop", v: 90, c: "#31A8FF", bg: "#001E36" },
    { k: "Ai", n: "Illustrator", v: 85, c: "#FF9A00", bg: "#330000" },
    { k: "Pr", n: "Premiere Pro", v: 70, c: "#9999FF", bg: "#00005B" },
    { k: "Id", n: "InDesign", v: 65, c: "#FF3366", bg: "#49021F" },
  ],
};

export const marquee = ["PROJECT", "SERTIFIKAT"];

// Tiap kategori punya 9 tile; layout kolase (c = kolom, r = baris) sudah diatur, jangan ubah `s`.
export const layout = [
  "c3 r3",
  "c3 r2",
  "c2 r1",
  "c1 r1",
  "c2 r2",
  "c2 r2",
  "c2 r1",
  "c1 r1",
  "c1 r1",
];
const make = (names) => names.map((t, i) => ({ t, s: layout[i], src: '' }))

export const categories = [
  {
    id: "project",
    title: "Project",
    script: "Karya Saya",
    tiles: make([
      "Project 1",
      "Project 2",
      "Project 3",
      "Project 4",
      "Project 5",
      "Project 6",
      "Project 7",
      "Project 8",
      "Project 9",
    ]),
  },
  {
    id: "sertifikat",
    title: "Sertifikat",
    script: "Pencapaian",
    tiles: make([
      "Sertifikat 1",
      "Sertifikat 2",
      "Sertifikat 3",
      "Sertifikat 4",
      "Sertifikat 5",
      "Sertifikat 6",
      "Sertifikat 7",
      "Sertifikat 8",
      "Sertifikat 9",
    ]),
  },
]

// Tile Project diambil otomatis dari GitHub (placeholder dipakai kalau gagal/offline).
export const github = {
  user: 'Sahal111',
  // repo yang tidak ingin ditampilkan (nama persis)
  exclude: ['Sahal111', 'HelloWorld', 'codingan', 'kls-TI', 'Portfolio'],
}
