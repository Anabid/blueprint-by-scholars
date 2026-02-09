import { Phone } from "@phosphor-icons/react/dist/ssr";
import Button from "@/components/ui/Button";
import { CONTACT } from "@/lib/constants";

interface CtaBannerProps {
  title: string;
  description?: string;
}

export default function CtaBanner({ title, description }: CtaBannerProps) {
  return (
    <section
      className="relative overflow-hidden py-12 sm:py-16 md:py-20 diagonal-stripe"
      style={{ background: "var(--gradient-brand)" }}
      aria-label="Enrollment call to action"
    >
      <div className="max-w-[var(--content-max-width)] mx-auto px-[var(--page-padding)] flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 relative z-10">
        <div className="text-center md:text-left">
          <h2 className="font-display text-xl sm:text-2xl md:text-[1.75rem] font-extrabold text-white tracking-tight mb-2">
            {title}
          </h2>
          {description && (
            <p className="font-body text-sm sm:text-base text-blue-200">{description}</p>
          )}
        </div>
        <div className="flex gap-3 sm:gap-4 shrink-0 flex-col sm:flex-row w-full sm:w-auto">
          <Button variant="secondary" size="lg" href="/contact">
            Enroll Now
          </Button>
          <Button
            variant="ghost-light"
            size="lg"
            href={`tel:${CONTACT.phones[0].replace(/[\s-]/g, "")}`}
          >
            <Phone size={20} weight="bold" />
            Call Us
          </Button>
        </div>
      </div>
    </section>
  );
}
