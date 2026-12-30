import Divider from "../divider";
import Container from "../layout/container";
import { Fragment } from "react";
import {
  BadgeCheck,
  CircleCheckBig,
  Layers,
  Wrench,
  type LucideIcon,
} from "lucide-react";

type CoreValueProp = {
  title: string;
  desc: string;
  icon?: LucideIcon;
};

const stats: CoreValueProp[] = [
  {
    title: "10+ Tahun",
    desc: "Pengalaman Industri",
  },
  {
    title: "150+",
    desc: "Mitra Lab & Industri",
  },
  {
    title: "40%+",
    desc: "Sertifikasi TKDN",
  },
];

const features: CoreValueProp[] = [
  {
    title: "Sertifikasi TKDN Resmi",
    desc: "Mendukung kelancaran pengadaan instrumen berstandar TKDN untuk riset dan industri.",
    icon: BadgeCheck,
  },
  {
    title: "Akurasi & Presisi Tinggi",
    desc: "Teknologi optik mutakhir untuk menjamin konsistensi dan validitas hasil pengujian.",
    icon: CircleCheckBig,
  },
  {
    title: "Dukungan Purna Jurnal",
    desc: "Garansi resmi, instalasi, kalibrasi, dan pendampingan oleh teknisi bersertifikat.",
    icon: Wrench,
  },
  {
    title: "Ekosistem Terintegrasi",
    desc: "Solusi utuh perangkat analitikal, software olah data, hingga sistem proteksi daya.",
    icon: Layers,
  },
];

export default function CoreValue() {
  return (
    <Container className="flex-col bg-slate-50">
      <div className="flex flex-col gap-9 bg-[url(/core_value_background.webp)] p-9 rounded-lg bg-no-repeat bg-cover bg-center">
        <div className="flex justify-between mb-0.5">
          <span className="text-slate-50 font-semibold self-start text-3xl leading-9">
            Solusi Terpercaya untuk <br />
            Standar Laboratorium Modern
          </span>
          <p className="text-base leading-6 text-slate-200">
            Menggabungkan rekam jejak teruji, kepatuhan <br />
            regulasi TKDN, dan dukungan teknis menyeluruh.
          </p>
        </div>
        <div className="flex justify-between w-full max-w-2xl mx-auto items-center">
          {stats.map((item, index) => (
            <Fragment key={item.title}>
              {index > 0 && <Divider />}
              <div className="flex flex-col gap-2">
                <span className="text-4xl font-semibold text-slate-50">
                  {item.title}
                </span>
                <span className="text-base leading-6 text-slate-200">
                  {item.desc}
                </span>
              </div>
            </Fragment>
          ))}
        </div>
        <div className="flex justify-between items-center border-t py-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col gap-2">
                {Icon && <Icon size={32} stroke="#FFFFFF" />}
                <span className="text-lg font-semibold text-slate-50">
                  {item.title}
                </span>
                <span className="text-base leading-6 text-slate-200">
                  {item.desc}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Container>
  );
}
