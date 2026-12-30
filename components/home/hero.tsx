import Image from "next/image";
import { Search } from "lucide-react";
import { Input } from "../ui/input";
import BrandMarquee from "./brand-marquee";
import ButtonCTA from "../button-cta";

export default function Hero() {
  return (
    <section className="bg-slate-50">
      {/* Image area */}
      <div className="relative isolate min-h-150 px-4 pt-16 md:min-h-205.25 md:pt-28">
        <Image
          src="/hero_image.webp"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="-z-20 object-cover object-bottom"
        />
        {/* Fade so the text stays readable */}
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-slate-50 from-20% via-slate-50/70 via-45% to-transparent to-75%" />

        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h1 className="text-3xl font-bold leading-tight text-blue-900 md:text-5xl md:leading-tight">
            Solusi Instrumen Laboratorium Berpresisi dan Berkelanjutan
          </h1>

          <p className="mt-4 max-w-180 text-base text-slate-600 md:text-lg">
            Dapatkan alat analitik berkualitas terbaik yang disesuaikan dengan
            kebutuhan fasilitas Anda, lengkap dengan jaminan servis dan
            pendampingan aplikasi
          </p>

          <form
            action="/products"
            role="search"
            className="mt-6 flex w-full max-w-130 flex-col gap-2 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
              <Input
                type="search"
                name="q"
                aria-label="Cari produk"
                placeholder="Cari instrumen lab atau spesifikasi alat..."
                className="h-12 bg-slate-100 pl-10"
              />
            </div>
            <ButtonCTA title="Cari Produk" />
          </form>
        </div>
      </div>

      {/* Brand strip */}
      <div className="px-4 py-6 flex flex-col gap-6 text-center">
        <p className="text-base leading-6 font-medium text-slate-600">
          Didukung oleh Brand Analitik Terpercaya
        </p>
        <BrandMarquee />
      </div>
    </section>
  );
}
