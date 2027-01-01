import Container from "@/components/layout/container";

export default function AboutHero() {
  return (
    <section className="relative w-full bg-[url(/product_hero_background.webp)] bg-cover bg-center bg-no-repeat">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#F8FAFC_0%,#F8FAFC00_100%)]" />

      <Container className="relative flex-col">
        <div className="flex min-h-60 max-w-xl flex-col justify-center gap-3 py-12">
          <h1 className="text-2xl font-semibold leading-8 text-blue-900 md:text-3xl md:leading-9">
            Membangun Kemandirian dan Presisi <br />
            Laboratorium Analitikal di Indonesia.
          </h1>
          <p className="text-sm leading-5 text-slate-600">
            Distributor resmi instrumen saintifik berstandar internasional dan
            pengembang solusi <br /> pengujian bersertifikasi TKDN untuk
            institusi riset, industri, dan sektor publik.
          </p>
        </div>
      </Container>
    </section>
  );
}
