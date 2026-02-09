"use client";

import { useCountUp } from "@/hooks/useCountUp";

interface StatCounterProps {
  value: number;
  label: string;
  suffix?: string;
}

export default function StatCounter({
  value,
  label,
  suffix = "",
}: StatCounterProps) {
  const { count, ref } = useCountUp(value);

  return (
    <div ref={ref} className="text-center p-4 sm:p-6 md:p-8">
      <span className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-600 leading-none tracking-tight">
        {count}
      </span>
      {suffix && (
        <span className="font-display text-xl sm:text-2xl md:text-3xl font-extrabold text-gold-400">
          {suffix}
        </span>
      )}
      <span className="block font-body text-xs sm:text-sm md:text-base font-medium text-[var(--text-secondary)] mt-1 sm:mt-2">
        {label}
      </span>
    </div>
  );
}
