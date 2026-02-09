interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
  narrow?: boolean;
}

export default function Container({
  children,
  className = "",
  wide,
  narrow,
}: ContainerProps) {
  const maxW = wide
    ? "max-w-[1440px]"
    : narrow
      ? "max-w-[800px]"
      : "max-w-[1200px]";

  return (
    <div
      className={`w-full mx-auto px-[var(--page-padding)] ${maxW} ${className}`}
    >
      {children}
    </div>
  );
}
