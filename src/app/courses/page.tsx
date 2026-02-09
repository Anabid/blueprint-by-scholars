import CourseOverview from "@/components/sections/CourseOverview";
import CourseOutlineTable from "@/components/sections/CourseOutlineTable";
import Pricing from "@/components/sections/Pricing";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata = {
  title: "Courses — Blueprint By Scholars",
  description:
    "Comprehensive IBA & BUP admission course with 32 topics, mock tests, and 24/7 support. Offline and online options available.",
};

export default function CoursesPage() {
  return (
    <>
      <CourseOverview />
      <CourseOutlineTable />
      <Pricing />
      <CtaBanner
        title="Enroll Now & Save 2,000 BDT!"
        description="Limited-time discount available till the end of HSC Exam."
      />
    </>
  );
}
