import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import Container from "@/components/layout/container";

export type FooterProp = {
  title: string;
  links: {
    label: string;
    href: string;
    external?: boolean;
  }[];
};

const columns: FooterProp[] = [
  {
    title: "Company",
    links: [
      { label: "Beranda", href: "/" },
      { label: "Produk", href: "/produk" },
      { label: "Artikel & Berita", href: "/artikel" },
      { label: "Tentang Kami", href: "/tentang-kami" },
      { label: "Hubungi Kami", href: "/hubungi-kami" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "+62 21 38741115", href: "tel:+622138741115" },
      { label: "info@adhyawaris.co.id", href: "mailto:info@adhyawaris.co.id" },
      {
        label: "www.adhyawaris.co.id",
        href: "https://www.adhyawaris.co.id",
      },
    ],
  },
  {
    title: "Social Media",
    links: [
      { label: "Tiktok", href: "#", external: true },
      { label: "Instagram", href: "#", external: true },
      { label: "Facebook", href: "#", external: true },
      { label: "LinkedIn", href: "#", external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-blue-800 bg-[url(/core_value_background.webp)] bg-cover bg-center bg-no-repeat text-slate-200">
      <Container className="flex-col">
        <div className="flex w-full flex-col gap-8 py-12">
          <div className="flex flex-col justify-between gap-10 lg:flex-row">
            {/* Brand */}
            <div className="flex max-w-xs flex-col gap-4">
              <Image
                src="/logo_white.webp"
                alt="Adhya Waris Saintifik"
                width={166}
                height={44}
                className="h-11 w-auto self-start"
              />
              <p className="text-sm leading-5">
                Distributor resmi instrumen laboratorium analitikal terpercaya
                dan pengembang produk bersertifikasi TKDN di Indonesia.
              </p>
              <address className="flex gap-2 text-sm not-italic leading-5">
                <MapPin className="size-4 shrink-0" />
                <span>
                  Ruko Arya Kemuning Blok A No. 4, Cilodong, Kota Depok, Jawa
                  Barat 16415
                </span>
              </address>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              {columns.map((column) => (
                <div key={column.title} className="flex flex-col gap-4">
                  <h3 className="text-xs font-semibold uppercase text-white">
                    {column.title}
                  </h3>
                  <ul className="flex flex-col gap-3 text-sm">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={
                            link.external ? "noopener noreferrer" : undefined
                          }
                          className="inline-flex items-center gap-1 hover:text-white"
                        >
                          {link.label}
                          {link.external && <ArrowUpRight className="size-4" />}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/30 pt-8 text-center text-sm">
            © 2026 PT Adhya Waris Saintifik. All rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
}
