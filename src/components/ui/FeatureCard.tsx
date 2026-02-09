import {
  Notebook,
  ChalkboardTeacher,
  Headset,
  Lightning,
  Target,
  Timer,
} from "@phosphor-icons/react/dist/ssr";

const iconMap = {
  Notebook,
  ChalkboardTeacher,
  Headset,
  Lightning,
  Target,
  Timer,
} as const;

interface FeatureCardProps {
  icon: keyof typeof iconMap;
  title: string;
  description: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
}: FeatureCardProps) {
  const Icon = iconMap[icon];

  return (
    <div className="bg-[var(--bg-card)] border-2 border-[var(--border-brand)] rounded-xl p-6 sm:p-8 text-center transition-all duration-[var(--duration-normal)] ease-[var(--ease-out)] hover:border-blue-400 hover:shadow-[var(--shadow-md)]">
      <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
        <Icon size={28} weight="bold" className="sm:hidden" />
        <Icon size={32} weight="bold" className="hidden sm:block" />
      </div>
      <h3 className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)] mb-2">
        {title}
      </h3>
      <p className="font-body text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
        {description}
      </p>
    </div>
  );
}
