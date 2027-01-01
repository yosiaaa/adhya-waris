"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { InputIcon } from "../input-icon";
import AccordionCategory from "./accordion-category";
import Divider from "./divider";
import { filterCategories } from "@/config/filter-data";

export default function SidebarFilter() {
  const [selected, setSelected] = useState<string[]>([]);

  const handleToggle = (value: string, checked: boolean) => {
    setSelected((prev) =>
      checked ? [...prev, value] : prev.filter((item) => item !== value),
    );
  };

  return (
    <div className="flex flex-col px-4.5 py-6 gap-6 w-full max-w-79 bg-slate-100 rounded-xl">
      <div className="flex items-center justify-between">
        <span className="text-xl leading-7 font-semibold text-slate-900">
          Filter Produk
        </span>
        <button
          type="button"
          onClick={() => setSelected([])}
          className="text-red-600 text-xs leading-4 font-medium"
        >
          Hapus Filter
        </button>
      </div>
      <Divider />
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold leading-5 text-slate-900">
          CARI SERI/MODEL
        </span>
        <InputIcon placeholder="Cari Produk" icon={Search} />
      </div>
      <Divider />
      <AccordionCategory
        data={filterCategories}
        selected={selected}
        onToggle={handleToggle}
      />
    </div>
  );
}
