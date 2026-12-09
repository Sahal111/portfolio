// GANTI SEMUA ISI FILE INI dengan data kamu sendiri.
// Foto/karya: isi `src` dengan path gambar (mis. '/img/logo1.jpg' di folder public/img).
// Kalau `src` kosong, tampil kotak placeholder.

export const profile = {
  name: "Muhammad Sahal Anwar Hadi",
  role: "Software Developer & Networking",
  photo: "", // mis. '/img/me.png' (PNG transparan, foto cutout)
  bio1: "Hi, I'm Muhammad Sahal Anwar Hadi, a student at Universitas Nahdlatul Ulama Indonesia who builds software and works with networks and servers.",
  bio2: "My work spans a school information system, an AI-assisted menu recommender, a digital election platform in development, and networking labs in Cisco Packet Tracer and Windows Server.",
  stats: [],
  phone: "+62 812 0000 0000",
  ig: "@username",
  email: "email@domain.com",
};

// Diambil dari teknologi di repo; hapus yang belum kamu kuasai.
export const skills = {
  groups: [
    { n: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Vite"] },
    { n: "Backend", items: ["Laravel", "FastAPI", "Python"] },
    { n: "Data", items: ["PostgreSQL", "MySQL", "Supabase", "Redis"] },
    { n: "Tools", items: ["Git", "Docker", "RabbitMQ"] },
    {
      n: "Data & AI",
      items: [
        "Pandas",
        "NumPy",
        "scikit-learn",
        "OpenCV",
        "Pillow",
        "Matplotlib",
        "Jupyter",
      ],
    },
    {
      n: "Networking",
      items: [
        "Cisco Packet Tracer",
        "Static routing",
        "EIGRP",
        "OSPF",
        "Windows Server",
        "Active Directory",
      ],
    },
  ],
  tools: [
    { k: "Re", c: "#61DAFB", bg: "#06242e" },
    { k: "Py", c: "#FFD43B", bg: "#1d2b3a" },
    { k: "La", c: "#FF5A4F", bg: "#330000" },
    { k: "Dk", c: "#4AA8FF", bg: "#001E36" },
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

