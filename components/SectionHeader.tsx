interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle: string;
  headingId: string;
}

export function SectionHeader({
  number,
  title,
  subtitle,
  headingId,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 border-b border-neutral-800 pb-6">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span
          aria-hidden="true"
          className="font-display text-3xl leading-none text-[#E10600] sm:text-4xl"
        >
          {number}
        </span>
        <h2
          id={headingId}
          className="font-display text-4xl leading-none tracking-wide text-white sm:text-5xl"
        >
          <span className="sr-only">{number} </span>
          {title}
        </h2>
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
        {subtitle}
      </p>
    </div>
  );
}
