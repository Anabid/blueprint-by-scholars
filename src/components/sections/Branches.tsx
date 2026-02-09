import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import BranchCard from "@/components/ui/BranchCard";
import { BRANCHES } from "@/lib/data";

export default function Branches() {
  return (
    <section className="py-16 sm:py-20 md:py-24">
      <Container>
        <SectionHeader
          overline="Our Branches"
          title="Find Us Near You"
          subtitle="Visit any of our conveniently located branches across Dhaka."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {BRANCHES.map((branch) => (
            <BranchCard key={branch.name} {...branch} />
          ))}
        </div>
      </Container>
    </section>
  );
}
