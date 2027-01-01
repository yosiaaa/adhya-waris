export type FilterOption = { value: string; label: string; count: number };

export type FilterCategory = {
  value: string;
  title: string;
  options: FilterOption[];
};

export const filterCategories: FilterCategory[] = [
  {
    value: "compliance",
    title: "Kepatuhan Pengadaan",
    options: [
      { value: "e-katalog", label: "Tayang di e-Katalog", count: 10 },
      { value: "tkdn", label: "Bersertifikat TKDN", count: 10 },
    ],
  },
  {
    value: "instrument",
    title: "Kategori Instrumen",
    options: [
      { value: "hplc", label: "Kromatografi Cair (HPLC)", count: 10 },
      { value: "aas", label: "Spektrometri Serapan Atom (AAS)", count: 10 },
      { value: "uv-vis", label: "Spektrofotometer UV-Vis", count: 10 },
      { value: "balance", label: "Timbangan Analitik", count: 10 },
      { value: "ups", label: "Proteksi Daya Online UPS", count: 10 },
    ],
  },
  {
    value: "sector",
    title: "Sektor & Bidang Aplikasi",
    options: [
      { value: "pharma", label: "Farmasi, Obat, & Kosmetik", count: 10 },
      { value: "food", label: "Pangan, Pakan, & Agrikultur", count: 10 },
      { value: "environment", label: "Pengujian Lingkungan & Air", count: 10 },
      { value: "research", label: "Riset Sains & Universitas", count: 10 },
    ],
  },
];
