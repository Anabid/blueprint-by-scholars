interface SectionHeaderProps {
  overline?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}

export default function SectionHeader({
  overline,
  title,
  subtitle,
  light,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`text-center max-w-[640px] mx-auto mb-8 sm:mb-12 ${className}`}>
      {overline && (
        <p
          className={`font-display text-[0.625rem] sm:text-[0.6875rem] font-bold tracking-[0.1em] uppercase mb-2 ${
            light ? "text-blue-300" : "text-blue-500"
          }`}
        >
          {overline}
        </p>
      )}
      <h2
        className={`font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-3 ${
          light ? "text-white" : "text-[var(--text-primary)]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`font-body text-sm sm:text-base leading-relaxed ${
            light ? "text-blue-200" : "text-[var(--text-secondary)]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
