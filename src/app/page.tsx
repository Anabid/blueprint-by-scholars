import Hero from "@/components/sections/Hero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import CtaBanner from "@/components/sections/CtaBanner";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <CtaBanner
        title="Take the First Step Towards Your Success"
        description="Limited seats available. Classes starting soon."
      />
      <Testimonials />
    </>
  );
}
