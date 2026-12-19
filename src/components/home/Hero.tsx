import Image from "next/image";
import { useTranslations } from "next-intl";
import portrait from "@public/jmaf.png";

export const Hero = () => {
  const t = useTranslations("Home.hero");

  const stats = [
    { value: "4+", label: t("statYears"), bg: "bg-sun" },
    { value: "35%", label: t("statSpeed"), bg: "bg-aqua" },
  ];

  return (
    <section
      id="top"
      className="grid scroll-mt-24 grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-center gap-[clamp(24px,4vw,56px)] pb-[clamp(36px,6vw,72px)] pt-[clamp(28px,5vw,64px)]"
    >
      <div className="min-w-0">
        <div className="inline-flex items-center gap-2.5 rounded-full bg-mint px-3.5 py-2 text-sm font-semibold">
          <span
            className="h-[9px] w-[9px] rounded-full bg-ink"
            aria-hidden="true"
          />
          {t("badge")}
        </div>
        <h1 className="mt-[22px] text-[clamp(46px,8.4vw,112px)] font-bold leading-[.92] tracking-[-.05em]">
          {t.rich("title", {
            accent: (chunks) => (
              <span className="font-instrument font-normal italic tracking-[-.03em] text-rust">
                {chunks}
              </span>
            ),
          })}
        </h1>
        <p className="mt-6 max-w-[34ch] text-[clamp(18px,2vw,23px)] leading-normal text-ink/80">
          {t("intro")}
        </p>
        <div className="mt-[30px] flex flex-wrap gap-3">
          <a
            href="#entregas"
            className="rounded-2xl bg-ink px-[26px] py-4 text-base font-semibold text-cream hover:bg-rust"
          >
            {t("ctaWork")}
          </a>
          <a
            href="#contato"
            className="rounded-2xl border-2 border-ink px-[26px] py-4 text-base font-semibold hover:bg-sun"
          >
            {t("ctaContact")}
          </a>
        </div>
      </div>

      <div className="relative grid min-h-[380px] grid-cols-2 grid-rows-[1.3fr_1fr] gap-3.5">
        <div className="relative row-span-2 overflow-hidden rounded-[28px] bg-periwinkle">
          <Image
            src={portrait}
            alt={t("photoAlt")}
            fill
            priority
            sizes="(min-width: 1024px) 300px, 50vw"
            className="object-cover object-[50%_30%]"
          />
        </div>
        {stats.map((stat) => (
          <div
            key={stat.value}
            className={`flex flex-col justify-between rounded-[28px] p-[22px] ${stat.bg}`}
          >
            <div className="text-[clamp(48px,6vw,76px)] font-bold leading-[.9] tracking-[-.05em]">
              {stat.value}
            </div>
            <div className="text-[15px] font-medium">{stat.label}</div>
          </div>
        ))}
        <div className="absolute -left-3.5 top-[22px] -rotate-[4deg] rounded-[14px] bg-ink px-4 py-2.5 text-sm font-semibold text-cream shadow-[0_10px_24px_rgba(27,26,46,.25)] motion-safe:animate-float">
          React · Next.js · TypeScript
        </div>
      </div>
    </section>
  );
};
