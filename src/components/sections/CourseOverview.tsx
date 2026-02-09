"use client";

import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import StatCounter from "@/components/ui/StatCounter";
import { COURSE_STATS } from "@/lib/data";

export default function CourseOverview() {
  return (
    <section className="py-16 sm:py-20 md:py-24">
      <Container>
        <SectionHeader
          overline="Course Breakdown"
          title="IBA & BUP Admission Course"
          subtitle="A comprehensive 32-topic curriculum covering every subject you need for IBA and BUP admission tests."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {COURSE_STATS.map((stat) => (
            <StatCounter key={stat.label} {...stat} />
          ))}
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          <div className="bg-[var(--bg-card)] border-2 border-[var(--border-brand)] rounded-xl p-6 sm:p-8 text-center">
            <p className="font-display text-xl sm:text-2xl font-extrabold text-blue-600 mb-1">10+ IBA</p>
            <p className="font-body text-xs sm:text-sm text-[var(--text-secondary)]">Mock Tests</p>
          </div>
          <div className="bg-[var(--bg-card)] border-2 border-[var(--border-brand)] rounded-xl p-6 sm:p-8 text-center">
            <p className="font-display text-xl sm:text-2xl font-extrabold text-blue-600 mb-1">3–5 BUP</p>
            <p className="font-body text-xs sm:text-sm text-[var(--text-secondary)]">Mock Tests</p>
          </div>
          <div className="bg-[var(--bg-card)] border-2 border-[var(--border-brand)] rounded-xl p-6 sm:p-8 text-center">
            <p className="font-display text-xl sm:text-2xl font-extrabold text-blue-600 mb-1">3/week</p>
            <p className="font-body text-xs sm:text-sm text-[var(--text-secondary)]">Classes (2hr each) + Solve Classes</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
