import Image from "next/image";
import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-20 md:py-24">
      <Container>
        <SectionHeader
          overline="Success Stories"
          title="Our Students, Our Pride"
          subtitle="Real results from real students who trusted Blueprint to guide their journey."
        />

        {/* Success Stories Gallery */}
        <div className="mb-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { src: "/images/success-stories/iba-3.jpg", alt: "IBA Success Story" },
            { src: "/images/success-stories/bup-1.png", alt: "BUP Success Story" },
            { src: "/images/success-stories/iba-4.jpg", alt: "IBA Success Story" },
            { src: "/images/success-stories/bup-2.png", alt: "BUP Success Story" },
          ].map((img, i) => (
            <div key={i} className="rounded-xl overflow-hidden shadow-[var(--shadow-md)]">
              <Image
                src={img.src}
                alt={img.alt}
                width={400}
                height={400}
                className="w-full h-auto object-cover aspect-square"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </Container>
    </section>
  );
}
