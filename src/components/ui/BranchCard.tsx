import { MapPin, Phone } from "@phosphor-icons/react/dist/ssr";

interface BranchCardProps {
  name: string;
  address: string;
  phone: string;
}

export default function BranchCard({ name, address, phone }: BranchCardProps) {
  return (
    <div className="bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl p-6 sm:p-8 text-center transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out)] hover:border-blue-400">
      <div className="w-12 h-12 mx-auto mb-3 bg-[var(--color-error-bg)] rounded-full flex items-center justify-center text-[var(--color-error)]">
        <MapPin size={24} weight="bold" />
      </div>
      <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] mb-2">
        {name}
      </h3>
      <p className="font-body text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
        {address}
      </p>
      <a
        href={`tel:${phone.replace(/[\s-]/g, "")}`}
        className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-blue-500 no-underline hover:text-blue-600"
      >
        <Phone size={16} weight="bold" />
        {phone}
      </a>
    </div>
  );
}
