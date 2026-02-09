import { MapPin, Monitor, Users } from "@phosphor-icons/react/dist/ssr";
import Button from "./Button";

interface PricingCardProps {
  mode: string;
  original: string;
  current: string;
  currency: string;
  discount: string;
  locations?: readonly string[];
  batchSize?: string;
  details?: readonly string[];
  featured?: boolean;
}

export default function PricingCard({
  mode,
  original,
  current,
  currency,
  discount,
  locations,
  batchSize,
  details,
  featured,
}: PricingCardProps) {
  return (
    <div
      className={`bg-[var(--bg-card)] border-2 rounded-2xl overflow-hidden text-center transition-all duration-[var(--duration-normal)] ease-[var(--ease-out)] hover:-translate-y-1 hover:shadow-[var(--shadow-lg)] ${
        featured
          ? "border-blue-500 shadow-[var(--shadow-blue)]"
          : "border-[var(--border-default)]"
      }`}
    >
      <div className="bg-blue-600 py-2.5 sm:py-3 px-4 sm:px-6">
        <span className="font-display text-base sm:text-lg font-extrabold text-white tracking-[0.1em] uppercase">
          {mode}
        </span>
      </div>

      <div className="py-8 px-5 sm:py-10 sm:px-8">
        <div className="mb-3">
          <span className="block font-mono text-base sm:text-lg font-medium text-[var(--text-secondary)] line-through decoration-[var(--color-error)] decoration-2">
            {original} {currency}
          </span>
          <span className="block font-display text-3xl sm:text-4xl font-extrabold text-blue-700 mt-1">
            {current} {currency}
          </span>
        </div>

        <p className="text-xs text-[var(--text-secondary)] italic mb-6">{discount}</p>

        {locations && (
          <ul className="list-none p-0 m-0 mb-4 flex flex-col gap-2 text-left">
            {locations.map((loc) => (
              <li
                key={loc}
                className="flex items-center gap-2 font-body text-sm sm:text-base font-semibold text-[var(--text-primary)]"
              >
                <MapPin
                  size={20}
                  weight="bold"
                  className="text-[var(--color-error)] shrink-0"
                />
                {loc}
              </li>
            ))}
          </ul>
        )}

        {batchSize && (
          <p className="flex items-center gap-2 font-body text-sm sm:text-base font-semibold text-[var(--text-primary)] mb-6 text-left">
            <Users size={20} weight="bold" className="text-blue-500 shrink-0" />
            {batchSize}
          </p>
        )}

        {details && (
          <ul className="list-none p-0 m-0 mb-6 flex flex-col gap-2 text-left">
            {details.map((detail, i) => (
              <li
                key={i}
                className="flex items-center gap-2 font-body text-sm sm:text-base font-semibold text-[var(--text-primary)]"
              >
                {i === 0 ? (
                  <Monitor
                    size={20}
                    weight="bold"
                    className="text-blue-500 shrink-0"
                  />
                ) : (
                  <Users
                    size={20}
                    weight="bold"
                    className="text-blue-500 shrink-0"
                  />
                )}
                {detail}
              </li>
            ))}
          </ul>
        )}

        <Button variant="primary" size="lg" href="/contact" className="w-full">
          Enroll Now
        </Button>
      </div>
    </div>
  );
}
