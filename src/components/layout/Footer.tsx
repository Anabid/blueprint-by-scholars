import Link from "next/link";
import Image from "next/image";
import {
  FacebookLogo,
  Envelope,
  WhatsappLogo,
  MapPin,
  Monitor,
  Phone,
} from "@phosphor-icons/react/dist/ssr";
import { CONTACT, SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-blue-200 pt-12 sm:pt-16" role="contentinfo">
      <div className="max-w-[var(--content-max-width)] mx-auto px-[var(--page-padding)] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-8 sm:gap-10">
        {/* Brand */}
        <div className="sm:col-span-2 md:col-span-1">
          <Link href="/" className="no-underline inline-block">
            <Image
              src="/images/logos/logo-white.png"
              alt="Blueprint By Scholars"
              width={180}
              height={45}
              className="h-8 w-auto brightness-0 invert"
            />
          </Link>
          <p className="font-accent text-sm italic text-blue-300 mt-3">
            {SITE.tagline}
          </p>
          <div className="flex gap-3 mt-4">
            <a
              href={CONTACT.facebook}
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-white/8 flex items-center justify-center text-blue-200 no-underline hover:bg-white/15 hover:text-white transition-colors duration-[var(--duration-fast)]"
            >
              <FacebookLogo size={20} weight="bold" />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              aria-label="Email"
              className="w-10 h-10 rounded-full bg-white/8 flex items-center justify-center text-blue-200 no-underline hover:bg-white/15 hover:text-white transition-colors duration-[var(--duration-fast)]"
            >
              <Envelope size={20} weight="bold" />
            </a>
            <a
              href={CONTACT.whatsapp}
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-full bg-white/8 flex items-center justify-center text-blue-200 no-underline hover:bg-white/15 hover:text-white transition-colors duration-[var(--duration-fast)]"
            >
              <WhatsappLogo size={20} weight="bold" />
            </a>
          </div>
        </div>

        {/* Courses */}
        <div>
          <h4 className="font-display text-base font-bold text-white mb-4">
            Courses
          </h4>
          <ul className="list-none p-0 m-0 flex flex-col gap-3">
            <li>
              <Link
                href="/courses"
                className="flex items-center gap-2 font-body text-sm text-blue-200 no-underline hover:text-white"
              >
                IBA & BUP Admission
              </Link>
            </li>
          </ul>
        </div>

        {/* Branches */}
        <div>
          <h4 className="font-display text-base font-bold text-white mb-4">
            Our Branches
          </h4>
          <ul className="list-none p-0 m-0 flex flex-col gap-3">
            {["Farmgate", "Mouchak", "Uttara"].map((b) => (
              <li
                key={b}
                className="flex items-center gap-2 font-body text-sm text-blue-200"
              >
                <MapPin size={16} weight="bold" />
                {b}
              </li>
            ))}
            <li className="flex items-center gap-2 font-body text-sm text-blue-200">
              <Monitor size={16} weight="bold" />
              Online
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-base font-bold text-white mb-4">
            Contact
          </h4>
          <ul className="list-none p-0 m-0 flex flex-col gap-3">
            {CONTACT.phones.map((phone) => (
              <li key={phone}>
                <a
                  href={`tel:${phone.replace(/[\s-]/g, "")}`}
                  className="flex items-center gap-2 font-body text-sm text-blue-200 no-underline hover:text-white"
                >
                  <Phone size={16} weight="bold" />
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 font-body text-sm text-blue-200 no-underline hover:text-white"
              >
                <Envelope size={16} weight="bold" />
                Email Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 sm:mt-12 py-6 border-t border-white/8 text-center">
        <p className="text-xs text-blue-300 max-w-[var(--content-max-width)] mx-auto px-[var(--page-padding)]">
          &copy; {new Date().getFullYear()} Blueprint Education. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
