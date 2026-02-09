import Link from "next/link";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "ghost-light";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-blue-500 text-white shadow-[var(--shadow-blue)] hover:bg-blue-400 active:bg-blue-600",
  secondary:
    "bg-gold-400 text-blue-900 hover:bg-gold-300 active:bg-gold-500",
  outline:
    "bg-transparent text-blue-500 border-blue-500 hover:bg-blue-50",
  ghost:
    "bg-transparent text-blue-500 border-transparent hover:bg-blue-50",
  "ghost-light":
    "bg-transparent text-white border-white/30 hover:bg-white/10 hover:border-white/50",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-[52px] px-8 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
  onClick,
  type = "button",
  disabled,
}: ButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 border-2 border-transparent cursor-pointer
    font-display font-bold rounded-lg no-underline whitespace-nowrap select-none
    transition-all duration-[var(--duration-fast)] ease-[var(--ease-out)]
    focus-visible:outline-none focus-visible:shadow-[var(--shadow-glow)]
    active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`;

  const classes = `${base} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
