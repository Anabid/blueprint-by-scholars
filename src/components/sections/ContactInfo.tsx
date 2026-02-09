import { Phone, Envelope, FacebookLogo } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { CONTACT } from "@/lib/constants";

export default function ContactInfo() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[var(--bg-section-alt)]">
      <Container>
        <SectionHeader
          overline="Get in Touch"
          title="Contact Us"
          subtitle="Have questions? Reach out through any of the channels below."
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 md:gap-8 max-w-[900px] mx-auto">
          {/* Phone */}
          <div className="bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl p-6 sm:p-8 text-center hover:border-blue-400 transition-colors">
            <div className="w-12 h-12 mx-auto mb-3 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
              <Phone size={24} weight="bold" />
            </div>
            <h3 className="font-display text-base font-bold text-[var(--text-primary)] mb-3">
              Call Us
            </h3>
            {CONTACT.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/[\s-]/g, "")}`}
                className="block font-mono text-sm font-semibold text-blue-500 no-underline hover:text-blue-600 mb-1"
              >
                {phone}
              </a>
            ))}
          </div>

          {/* Email */}
          <div className="bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl p-6 sm:p-8 text-center hover:border-blue-400 transition-colors">
            <div className="w-12 h-12 mx-auto mb-3 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
              <Envelope size={24} weight="bold" />
            </div>
            <h3 className="font-display text-base font-bold text-[var(--text-primary)] mb-3">
              Email Us
            </h3>
            <a
              href={`mailto:${CONTACT.email}`}
              className="font-body text-sm font-semibold text-blue-500 no-underline hover:text-blue-600 break-all"
            >
              {CONTACT.email}
            </a>
          </div>

          {/* Facebook */}
          <div className="bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl p-6 sm:p-8 text-center hover:border-blue-400 transition-colors">
            <div className="w-12 h-12 mx-auto mb-3 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
              <FacebookLogo size={24} weight="bold" />
            </div>
            <h3 className="font-display text-base font-bold text-[var(--text-primary)] mb-3">
              Facebook
            </h3>
            <a
              href={CONTACT.facebook}
              className="font-body text-sm font-semibold text-blue-500 no-underline hover:text-blue-600"
              target="_blank"
              rel="noopener noreferrer"
            >
              Blueprint Education
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
