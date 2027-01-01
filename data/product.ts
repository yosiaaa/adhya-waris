export type Product = {
  id: number;
  slug: string;
  name: string;
  type: string;
  description: string;
  image: string;
  tkdn?: number;
  eKatalog: boolean;
  category: string;
  sectors: string[];
  releasedAt: string;
};

// These keys must match the `value` of each option in config/filter-data
export const filterGroups = {
  compliance: { "e-katalog": "e-Katalog", tkdn: "TKDN" },
  category: {
    hplc: "HPLC System",
    aas: "AAS",
    "uv-vis": "Spektrofotometer UV-Vis",
    balance: "Timbangan Analitik",
    ups: "Online UPS",
  },
  sector: {
    pharma: "Farmasi & Kosmetik",
    food: "Pangan & Agrikultur",
    environment: "Lingkungan & Air",
    research: "Riset & Universitas",
  },
} as const;

// Sample data: replace with your real products or API response
const samples = [
  {
    name: "SUV-1200 Series UV-Vis Double Beam",
    category: "uv-vis",
    sectors: ["environment", "pharma"],
  },
  {
    name: "SUV-1100 Series UV-Vis Single Beam",
    category: "uv-vis",
    sectors: ["research"],
  },
  {
    name: "SUV-1300 Series UV-Vis Scanning",
    category: "uv-vis",
    sectors: ["environment", "food"],
  },
  {
    name: "HPLC System Sample A",
    category: "hplc",
    sectors: ["pharma", "food"],
  },
  { name: "HPLC System Sample B", category: "hplc", sectors: ["research"] },
  { name: "AAS Sample A", category: "aas", sectors: ["environment", "food"] },
  {
    name: "Analytical Balance Sample A",
    category: "balance",
    sectors: ["pharma", "research"],
  },
  {
    name: "Analytical Balance Sample B",
    category: "balance",
    sectors: ["food"],
  },
  { name: "Online UPS Sample A", category: "ups", sectors: ["research"] },
];

export const products: Product[] = samples.map((item, index) => ({
  ...item,
  id: index + 1,
  slug: item.name.toLowerCase().replace(/\s+/g, "-"),
  type: "SPECTROPHOTOMETRY SYSTEM",
  description:
    "Spektrofotometer berkas ganda dengan layar sentuh 10,1 inci dan memori internal 1024 MB untuk penyimpanan data.",
  image: "/images/suv-1200.png",
  tkdn: 40.36,
  eKatalog: true,
  releasedAt: `2026-${String(9 - index).padStart(2, "0")}-01`,
}));
