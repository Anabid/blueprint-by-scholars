"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon } from "@phosphor-icons/react";
import { useTheme } from "@/lib/ThemeContext";
import { NAV_LINKS } from "@/lib/constants";
import Button from "@/components/ui/Button";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  return (
    <div
      className={`fixed inset-0 z-[400] bg-[var(--bg-page)] flex flex-col gap-2 transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] lg:hidden ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
      style={{ paddingTop: "calc(var(--nav-height) + 1.5rem)", paddingLeft: "var(--page-padding)", paddingRight: "var(--page-padding)" }}
    >
      {NAV_LINKS.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className={`font-display text-lg sm:text-[22px] font-bold no-underline py-3 sm:py-4 border-b border-[var(--border-default)] ${
              isActive ? "text-blue-500" : "text-[var(--text-primary)]"
            }`}
          >
            {link.label}
          </Link>
        );
      })}

      {/* Theme toggle */}
      <button
        onClick={toggle}
        className="flex items-center gap-3 py-3 sm:py-4 border-b border-[var(--border-default)] bg-transparent border-x-0 border-t-0 cursor-pointer text-[var(--text-primary)] font-display text-lg sm:text-[22px] font-bold"
      >
        {theme === "light" ? <Moon size={22} weight="bold" /> : <Sun size={22} weight="bold" />}
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>

      <div className="mt-auto pb-6 sm:pb-8">
        <Button
          variant="primary"
          size="lg"
          href="/contact"
          className="w-full"
        >
          Enroll Now
        </Button>
      </div>
    </div>
  );
}
