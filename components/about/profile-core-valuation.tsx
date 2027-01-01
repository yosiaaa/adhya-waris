import { Microscope, Quote, Settings2, ShieldCheck } from "lucide-react";
import Container from "../layout/container";
import CardValue, { ValueProps } from "./card-value";
import Image from "next/image";

const values: ValueProps[] = [
  {
    title: "Distribusi Instrumen Analitikal",
    desc: "Menyediakan sistem kromatografi cair (HPLC), spektroskopi (UV-Vis & AAS), dan timbangan analitik presisi berstandar internasional untuk riset dan industri.",
    icon: Microscope,
  },
  {
    title: "Pengadaan Publik & TKDN",
    desc: "Memfasilitasi pengadaan instansi kementerian, balai riset, dan perguruan tinggi negeri via LPSE serta e-Katalog dengan instrumen bersertifikasi TKDN 40%–48%+.",
    icon: ShieldCheck,
  },
  {
    title: "Solusi Metode & Daya Lab",
    desc: "Mendampingi validasi metode uji sampel kimia/farmasi, jaminan ketersediaan suku cadang resmi, serta proteksi instrumen dari lonjakan daya via Online UPS laboratorium.",
    icon: Settings2,
  },
];

export default function ProfileCoreValuation() {
  return (
    <Container className="flex-col gap-8 bg-slate-50">
      <div className="flex items-start gap-5">
        <div className="flex flex-col gap-8 max-w-3xl">
          <p className="text-3xl font-semibold text-slate-900">
            Distribusi Resmi & Pengembang <br />
            <span className="bg-linear-to-r from-blue-400 to-blue-900 bg-clip-text text-transparent">
              Solusi Laboratorium
            </span>
          </p>
          <p className="text-base text-slate-900 leading-6">
            <span className="font-bold">PT Adhya Waris Saintifik</span> adalah
            penyedia solusi instrumen analitikal laboratorium presisi tinggi di
            Indonesia, mencakup lini HPLC, AAS, Spektrofotometer UV-Vis, dan
            timbangan analitik untuk kebutuhan riset maupun kendali mutu
            industri. Kami menghadirkan instrumen berstandar internasional yang
            telah tersertifikasi TKDN resmi 40%&ndash;48%+ guna mempermudah
            proses lelang via LPSE dan e-Katalog, lengkap dengan dukungan
            inspeksi pra-kirim, kalibrasi, serta teknisi domestik berlisensi.
          </p>
          <div className="flex items-start gap-2.5 py-3 px-4.5 bg-blue-300 border border-blue-300 rounded-xl">
            <Quote size={28} />
            <p className="text-xs text-blue-800 leading-4 font-medium">
              Nilai dasar kami memadukan “Adhya” sebagai komitmen keunggulan
              teknologi presisi, serta “Waris” sebagai dedikasi memelihara
              keandalan dan integritas kemitraan jangka panjang di laboratorium
              Anda.
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl">
          <Image
            src="/about-image.webp"
            alt="About image"
            width={500}
            height={500}
            loading="lazy"
            className="object-center object-cover bg-no-repeat"
          />
        </div>
      </div>
      <div className="flex items-center gap-5.75">
        {values.map((item) => (
          <CardValue
            title={item.title}
            key={item.title}
            desc={item.desc}
            icon={item.icon}
          />
        ))}
      </div>
    </Container>
  );
}
