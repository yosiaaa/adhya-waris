"use client";

import Link from "next/link";
import Image from "next/image";
import { nav } from "@/config/nav";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { Menu, Sun, X } from "lucide-react";
import Divider from "../divider";
import LanguageSwitcher from "../language-switcher";
import { useState } from "react";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const pathname = usePathname();
  const closeMenu = () => setIsOpen(false);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <header
      className="bg-slate-50"
      onKeyDown={(e) => e.key === "Escape" && closeMenu()}
    >
      <div className="flex px-3 py-4 lg:px-20 lg:py-6 w-full justify-between">
        <Link href="/" onClick={closeMenu}>
          <span className="sr-only">Company Logo</span>
          <Image
            src="/logo.webp"
            alt="Logo Company Image"
            width={115}
            height={32}
            className="object-contain object-center"
          />
        </Link>
        <nav className="hidden lg:flex items-center gap-6">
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
        </nav>
        <div className="flex items-center gap-1.5">
          <Sun size={20} />
          <Divider />
          <LanguageSwitcher />
          <button
            type="button"
            className="p-1 lg:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          id="mobile-menu"
          className="absolute inset-x-0 top-full z-50 flex flex-col border-t border-slate-200 bg-slate-50 px-3 py-2 shadow-md lg:hidden"
        >
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                href={item.href}
                key={item.title}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-3 text-base font-semibold",
                  active
                    ? "bg-blue-50 text-blue-900"
                    : "text-slate-600 hover:text-blue-900",
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
