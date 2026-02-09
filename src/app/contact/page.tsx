import Branches from "@/components/sections/Branches";
import ContactInfo from "@/components/sections/ContactInfo";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata = {
  title: "Contact — Blueprint By Scholars",
  description:
    "Find our branches in Farmgate, Mouchak, and Uttara. Call 01581 455910 or email blueprinteducationbd@gmail.com.",
};

export default function ContactPage() {
  return (
    <>
      <Branches />
      <ContactInfo />
      <CtaBanner
        title="Enroll Now & Save 2,000 BDT!"
        description="Limited-time discount available till the end of HSC Exam."
      />
    </>
  );
}
