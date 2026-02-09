import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import PricingCard from "@/components/ui/PricingCard";
import { PRICING } from "@/lib/data";

export default function Pricing() {
  return (
    <section className="py-16 sm:py-20 md:py-24">
      <Container>
        <SectionHeader
          overline="Pricing"
          title="Affordable Excellence"
          subtitle="Choose the learning format that works best for you. Both options include the full course curriculum."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-[720px] mx-auto">
          <PricingCard
            mode={PRICING.offline.mode}
            original={PRICING.offline.original}
            current={PRICING.offline.current}
            currency={PRICING.offline.currency}
            discount={PRICING.offline.discount}
            locations={PRICING.offline.locations}
            batchSize={PRICING.offline.batchSize}
            featured={PRICING.offline.featured}
          />
          <PricingCard
            mode={PRICING.online.mode}
            original={PRICING.online.original}
            current={PRICING.online.current}
            currency={PRICING.online.currency}
            discount={PRICING.online.discount}
            details={PRICING.online.details}
            featured={PRICING.online.featured}
          />
        </div>
      </Container>
    </section>
  );
}
