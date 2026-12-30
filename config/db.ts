import { ArrowRight } from "lucide-react";
import type { CardProps } from "@/components/card";

export type Product = CardProps & { id: string };

const suv1200: CardProps = {
  imageProduct: "/products/suv_1200_double_beam.webp",
  category: "Spectrophotometry System",
  productTitle: "SUV-1200 Series UV-Vis Double Beam",
  productDesc:
    "Spektrofotometer berkas ganda dengan layar sentuh 10,1 inci dan memori internal 1024 MB untuk pengujian mandiri tanpa PC.",
  badges: [
    { label: "TKDN 40,36%", color: "red" },
    { label: "e-Katalog", color: "blue" },
  ],
  linkText: "Detail Spesifikasi",
  href: "/products/suv-1200",
  icon: ArrowRight,
};

const optimizedAccuration: CardProps = {
  imageProduct: "/products/optimized_accuration.webp",
  category: "Spectrophotometry System",
  productTitle: "SUV-1200 Series UV-Vis Double Beam",
  productDesc:
    "Spektrofotometer berkas ganda dengan layar sentuh 10,1 inci dan memori internal 1024 MB untuk pengujian mandiri tanpa PC.",
  badges: [
    { label: "TKDN 40,36%", color: "red" },
    { label: "e-Katalog", color: "blue" },
  ],
  linkText: "Detail Spesifikasi",
  href: "/products/suv-1200",
  icon: ArrowRight,
};

// Six copies, as in the design. Replace with real entries as you add products.
export const dataProduct: Product[] = Array.from({ length: 6 }, (_, i) => ({
  ...suv1200,
  id: `suv-1200-${i + 1}`,
}));

export const dataOptimized: Product[] = Array.from({ length: 6 }, (_, i) => ({
  ...optimizedAccuration,
  id: `optimized-accuration-${i + 1}`,
}));
