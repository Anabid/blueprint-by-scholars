"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, List, X, Sun, Moon } from "@phosphor-icons/react";
import { useScrolled } from "@/hooks/useScrolled";
import { useTheme } from "@/lib/ThemeContext";
import { NAV_LINKS, CONTACT } from "@/lib/constants";
import Button from "@/components/ui/Button";
import MobileNav from "./MobileNav";

export default function Navbar() {
  const scrolled = useScrolled();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 h-[var(--nav-height)] z-[300] transition-all duration-[var(--duration-normal)] ease-[var(--ease-out)] ${
          scrolled
            ? "bg-[var(--bg-navbar-scrolled)] backdrop-blur-[12px] shadow-[var(--shadow-sm)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[var(--content-max-width)] mx-auto px-[var(--page-padding)] h-full flex items-center gap-4 lg:gap-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center no-underline shrink-0"
          >
            <Image
              src="/images/logos/logo-blue.png"
              alt="Blueprint By Scholars"
              width={180}
              height={45}
              className="h-8 sm:h-9 w-auto"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex" aria-label="Main navigation">
            <ul className="list-none p-0 m-0 flex gap-4 xl:gap-6">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`font-body text-sm font-semibold no-underline py-2 relative transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-blue-500 ${
                        isActive
                          ? "text-blue-600 font-bold after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-blue-500 after:rounded-full"
                          : "text-[var(--text-secondary)]"
                      }`}
                      {...(isActive ? { "aria-current": "page" as const } : {})}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 ml-auto">
            <a
              href={`tel:${CONTACT.phones[0].replace(/[\s-]/g, "")}`}
              className="flex items-center gap-2 font-mono text-sm font-medium text-[var(--text-secondary)] no-underline hover:text-blue-500"
            >
              <Phone size={16} weight="bold" />
              <span className="hidden xl:inline">{CONTACT.phones[0]}</span>
            </a>
            <button
              onClick={toggle}
              className="w-9 h-9 rounded-lg bg-transparent border-2 border-[var(--border-default)] flex items-center justify-center text-[var(--text-secondary)] cursor-pointer hover:border-blue-400 hover:text-blue-500 transition-colors duration-[var(--duration-fast)]"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? <Moon size={18} weight="bold" /> : <Sun size={18} weight="bold" />}
            </button>
            <Button variant="primary" size="sm" href="/contact">
              Enroll Now
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2 ml-auto">
            <button
              onClick={toggle}
              className="w-9 h-9 rounded-lg bg-transparent border-2 border-[var(--border-default)] flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? <Moon size={16} weight="bold" /> : <Sun size={16} weight="bold" />}
            </button>
            <button
              className="bg-transparent border-none text-[var(--text-primary)] cursor-pointer p-2"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X size={24} weight="bold" />
              ) : (
                <List size={24} weight="bold" />
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
