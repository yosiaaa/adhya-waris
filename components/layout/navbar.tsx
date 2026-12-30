"use client";

import Link from "next/link";
import Image from "next/image";
import { nav } from "@/config/nav";

import { usePathname } from "next/navigation";
import { cn } from "cn";
import { Sun } from "lucide-react";
import Container from "./container";
import Divider from "../divider";
import LanguageSwitcher from "../language-switcher";
export default function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <header className="bg-slate-50">
      <div className="flex px-20 py-6 justify-between">
        <Link href="/">
          <span className="sr-only">Company Logo</span>
          <Image
            src="/logo.webp"
            alt="Logo Company Image"
            width={115}
            height={32}
            className="object-contain object-center"
          />
        </Link>
        <div className="flex items-center gap-6">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                href={item.href}
                key={item.title}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "font-semibold text-base",
                  active
                    ? "font-semibold text-blue-900"
                    : "text-slate-600 hover:text-blue-900",
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <Sun size={20} />
          <Divider />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
