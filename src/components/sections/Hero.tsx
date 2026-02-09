import Image from "next/image";
import { UNIVERSITIES } from "@/lib/data";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function Hero() {
  return (
    <section className="relative overflow-hidden diagonal-stripe" style={{ background: "var(--gradient-hero)" }}>
      <div className="max-w-[var(--content-max-width)] mx-auto px-[var(--page-padding)] py-16 sm:py-20 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text */}
          <div className="text-center md:text-left">
            <Badge variant="solid-gold" className="mb-4">
              Admission Ongoing
            </Badge>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-[1.1] tracking-tight mb-3">
              IBA BBA
            </h1>
            <p className="font-display text-lg sm:text-xl md:text-[1.75rem] font-bold text-blue-200 mb-6">
              Design Your Success
            </p>

            {/* University pills */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center md:justify-start">
              {UNIVERSITIES.map((uni) => (
                <span
                  key={uni}
                  className="font-display text-xs sm:text-sm font-bold text-white px-3 sm:px-4 py-1.5 sm:py-2 border-2 border-white/25 rounded-lg"
                >
                  {uni}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex gap-3 sm:gap-4 flex-wrap justify-center md:justify-start">
              <Button variant="secondary" size="lg" href="/contact">
                Enroll Now
              </Button>
              <Button variant="ghost-light" size="lg" href="/courses">
                View Courses
              </Button>
            </div>
          </div>

          {/* Success Stories Collage */}
          <div className="order-first md:order-last">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-[400px] mx-auto md:max-w-none">
              <div className="rounded-xl overflow-hidden shadow-[var(--shadow-xl)] translate-y-4">
                <Image
                  src="/images/success-stories/iba-1.jpg"
                  alt="IBA success story"
                  width={400}
                  height={400}
                  className="w-full h-auto object-cover aspect-[3/4]"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-[var(--shadow-xl)] -translate-y-4">
                <Image
                  src="/images/success-stories/iba-2.jpg"
                  alt="IBA success story"
                  width={400}
                  height={400}
                  className="w-full h-auto object-cover aspect-[3/4]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
