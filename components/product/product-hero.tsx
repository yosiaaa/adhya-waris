import Container from "@/components/layout/container";

export default function ProductHero() {
  return (
    <section className="relative w-full bg-[url(/product_hero_background.webp)] bg-cover bg-center bg-no-repeat">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#F8FAFC_0%,#F8FAFC00_100%)]" />

      <Container className="relative flex-col">
        <div className="flex min-h-60 max-w-xl flex-col justify-center gap-3 py-12">
          <h1 className="text-2xl font-semibold leading-8 text-blue-950 md:text-3xl md:leading-9">
            Instrumen Laboratorium Presisi Tinggi{" "}
            <br className="hidden md:block" />
            Berstandar TKDN dan e-Katalog Resmi
          </h1>
          <p className="text-sm leading-5 text-slate-600">
            Eksplorasi lini kromatografi cair, spektroskopi, timbangan analitik,
            serta sistem proteksi daya laboratorium yang terverifikasi resmi
            untuk keandalan riset industri dan kelancaran pengadaan instansi
            publik.
          </p>
        </div>
      </Container>
    </section>
  );
}
