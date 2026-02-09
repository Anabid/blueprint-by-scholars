type BadgeVariant =
  | "blue"
  | "gold"
  | "success"
  | "error"
  | "neutral"
  | "solid-blue"
  | "solid-gold";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  pill?: boolean;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  blue: "bg-blue-50 text-blue-600",
  gold: "bg-gold-100 text-gold-600",
  success: "bg-[var(--color-success-bg)] text-[var(--color-success)]",
  error: "bg-[var(--color-error-bg)] text-[var(--color-error)]",
  neutral: "bg-slate-100 text-slate-500",
  "solid-blue": "bg-blue-600 text-white",
  "solid-gold": "bg-gold-400 text-blue-900",
};

export default function Badge({
  children,
  variant = "blue",
  pill,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 font-display text-xs font-bold tracking-wide leading-none whitespace-nowrap uppercase
        ${pill ? "rounded-full" : "rounded-xs"}
        ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
