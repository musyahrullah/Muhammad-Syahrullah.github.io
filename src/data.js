const BASE_URL = import.meta.env.BASE_URL;

const Image = {
  HeroImage: `${BASE_URL}assets/syahrul.jpg`,
};

export default Image;

export const listTools = [
  {
    id: 1,
    gambar: `${BASE_URL}assets/tools/vscode.png`,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: `${BASE_URL}assets/tools/reactjs.png`,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: `${BASE_URL}assets/tools/nextjs.png`,
    nama: "Next JS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: `${BASE_URL}assets/tools/tailwind.png`,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: `${BASE_URL}assets/tools/bootstrap.png`,
    nama: "Bootstrap",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: `${BASE_URL}assets/tools/js.png`,
    nama: "Javascript",
    ket: "Language",
    dad: "600",
  },
  {
    id: 7,
    gambar: `${BASE_URL}assets/tools/nodejs.png`,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "700",
  },
  {
    id: 8,
    gambar: `${BASE_URL}assets/tools/github.png`,
    nama: "Github",
    ket: "Repository",
    dad: "800",
  },
  {
    id: 9,
    gambar: `${BASE_URL}assets/tools/ai.png`,
    nama: "Adobe Illustrator",
    ket: "Design App",
    dad: "900",
  },
  {
    id: 10,
    gambar: `${BASE_URL}assets/tools/canva.png`,
    nama: "Canva",
    ket: "Design App",
    dad: "1000",
  },
  {
    id: 11,
    gambar: `${BASE_URL}assets/tools/figma.png`,
    nama: "Figma",
    ket: "Design App",
    dad: "1100",
  },
];

export const certificateGroups = [
  {
    id: "kompetensi",
    title: "Sertifikat Kompetensi",
    certificates: [
      {
        src: `${BASE_URL}assets/sertifikat1.jpg`,
        title: "Junior Network Administrator",
      },
      {
        src: `${BASE_URL}assets/sertifikat2.jpg`,
        title: "Teknisi Komputer Muda",
      },
    ],
  },
  {
    id: "lainnya",
    title: "Sertifikat Lainnya",
    certificates: [],
  },
];

export const listProyek = [
  //{
  // id: 1,
  // gambar: `${BASE_URL}assets/proyek/proyek1.webp`,
  // nama: "",
  // desk: "",
  // tools: ["", "", "", ""],
  // dad: "200",
  // },
  {
    id: 2,
    gambar: [
      `${BASE_URL}assets/Website Umkm Desa Japanan.png`,
      `${BASE_URL}assets/Website Umkm Desa Japanan-2.jpg`,
    ],
    nama: "Website Umkm Desa Japanan",
    desk: "Website UMKM Desa Japanan sebagai media informasi dan promosi usaha.",
    //tools: [],
    dad: "300",
  },
  {
    id: 3,
    gambar: [
      `${BASE_URL}assets/Website umkm mamayo.png`,
      `${BASE_URL}assets/Website umkm mamayo-2.png`,
    ],
    nama: "Website umkm mamayo",
    desk: "Final Project Website UMKM Mamayo untuk memperkenalkan usaha dan informasi produknya kepada pelanggan.",
    //tools: ["", "", "", ""],
    dad: "400",
  },
  {
    id: 4,
    gambar: [
      `${BASE_URL}assets/Sistem pendaftaran siswa baru.jpg`,
      `${BASE_URL}assets/Sistem pendaftaran siswa baru-2.png`,
    ],
    nama: "Sistem pendaftaran siswa baru",
    desk: "Final Project Sistem pendaftaran siswa baru untuk menyampaikan informasi penerimaan dan memudahkan calon siswa mendaftar secara online.",
    //tools: ["", "", "", ""],
    dad: "500",
  },
  {
    id: 5,
    gambar: [
      `${BASE_URL}assets/Sistem Informasi Yayasan Panti Asuhan Harapan Ibu.jpg`,
      `${BASE_URL}assets/Sistem Informasi Yayasan Panti Asuhan Harapan Ibu-2.jpg`,
    ],
    nama: "Sistem Informasi Yayasan Panti Asuhan Harapan Ibu",
    desk: "Tugas Akhir Sistem informasi untuk menyajikan profil dan kegiatan Yayasan Panti Asuhan Harapan Ibu.",
    /*tools: ["", "", "", ""],*/
    dad: "600",
  },
  {
    id: 6,
    gambar: [
      `${BASE_URL}assets/Sistem e-antivirus.jpg`,
      `${BASE_URL}assets/Sistem e-antivirus-2.jpg`,
    ],
    nama: "Sistem e-antivirus",
    desk: "Sistem e-antivirus sebagai informasi pencatatan ruang server Dinas Kominfo Kabupaten Kediri.",
    /*tools: ["", "", ""],*/
    dad: "700",
  },
];
