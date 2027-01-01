"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export default function DropdownMenuIcon({
  current,
  data,
}: {
  current: string;
  data: string[];
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            aria-label={`Change language, current: ${current?.label}`}
            className="gap-1 text-base font-semibold text-slate-600 data-popup-open:[&_svg]:rotate-180"
          />
        }
      >
        {current?.label}
        <ChevronDown className="size-5 transition-transform" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-24">
        <DropdownMenuRadioGroup value={language} onValueChange={setLanguage}>
          {languages.map((item) => (
            <DropdownMenuRadioItem
              key={item.value}
              value={item.value}
              closeOnClick
            >
              {item.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
