interface TestimonialCardProps {
  name: string;
  college: string;
  rank: string;
  isTop: boolean;
  quote: string;
}

export default function TestimonialCard({
  name,
  college,
  rank,
  isTop,
  quote,
}: TestimonialCardProps) {
  return (
    <article className="bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl p-6 sm:p-8 relative transition-all duration-[var(--duration-normal)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]">
      <span
        className={`absolute top-3 right-3 sm:top-4 sm:right-4 text-[10px] sm:text-xs font-display font-extrabold tracking-[0.1em] px-2.5 sm:px-3 py-1 rounded-xs ${
          isTop
            ? "bg-gradient-to-br from-gold-400 to-gold-500 text-blue-900"
            : "bg-blue-600 text-white"
        }`}
      >
        {rank}
      </span>

      <div className="flex items-center gap-3 sm:gap-4 mb-4">
        <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 border-2 border-blue-200 flex items-center justify-center text-blue-600 font-display font-bold text-base sm:text-lg shrink-0">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)]">
            {name}
          </h4>
          <p className="font-body text-xs sm:text-sm text-blue-500 italic mt-0.5">
            {college}
          </p>
        </div>
      </div>

      <blockquote className="m-0">
        <span className="font-accent text-3xl sm:text-4xl text-blue-200 leading-[0.5] block mb-2">
          &ldquo;
        </span>
        <p className="font-body text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {quote}
        </p>
      </blockquote>
    </article>
  );
}
