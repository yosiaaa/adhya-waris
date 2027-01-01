import { ChevronDown } from "lucide-react";
import Badge from "../badge";

export default function ControlBar() {
  return (
    <div className="flex flex-col bg-slate-100 gap-3 py-5 px-6 rounded-lg w-full">
      <div className="flex justify-between items-center w-full">
        <p className="text-sm leading-5 text-slate-600">
          Menampilkan{" "}
          <span className="text-slate-900 leading-5 font-medium">9</span> dari{" "}
          <span className="text-slate-900 leading-5 font-medium">9</span>{" "}
          Instrumen Terdaftar
        </p>
        <div className="flex items-center gap-1.5">
          <span className="text-sm text-slate-600 leading-5">Urutkan :</span>
          <button className="border flex items-center rounded-lg px-3 py-1.5">
            Terbaru Rilis
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
      <div className="w-full h-px bg-slate-200" />
      <div className="flex items-center gap-1.5">
        <span className="text-sm leading-6 text-slate-600">Filter Aktif :</span>
        <Badge label="e-Katalog" color="blue" />
        <Badge label="HPLC System" color="red" />
        <Badge label="Pangan & Agrikultur" color="red" />
      </div>
    </div>
  );
}
