import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";
import { FEATURES } from "@/lib/data";

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[var(--bg-section-alt)]">
      <Container>
        <SectionHeader
          overline="Why Choose Us"
          title="Everything You Need to Succeed"
          subtitle="Our proven methodology has helped hundreds of students achieve their dream university admissions."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}
