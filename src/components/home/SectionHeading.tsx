type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  dark?: boolean;
};

export const SectionHeading = ({
  title,
  subtitle,
  dark,
}: SectionHeadingProps) => {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-3">
      <h2 className="m-0 text-[clamp(34px,5.4vw,68px)] font-bold leading-none tracking-[-.045em]">
        {title}
      </h2>
      {subtitle && (
        <span
          className={`font-instrument text-[clamp(20px,2.4vw,30px)] italic ${
            dark ? "text-cream/[.72]" : "text-ink/[.65]"
          }`}
        >
          {subtitle}
        </span>
      )}
    </div>
  );
};
