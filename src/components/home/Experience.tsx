import { useTranslations } from "next-intl";
import { SectionHeading } from "./SectionHeading";

type Job = {
  tag: string;
  period: string;
  role: string;
  place: string;
  description: string;
};

const tagColors = ["bg-mint", "bg-periwinkle", "bg-butter"];

export const Experience = () => {
  const t = useTranslations("Home.experience");
  const jobs = t.raw("jobs") as Job[];

  return (
    <section id="exp" className="scroll-mt-20 py-[clamp(28px,5vw,64px)]">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <div className="mt-[clamp(22px,3vw,36px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3.5">
        {jobs.map((job, index) => (
          <article
            key={job.role}
            className="rounded-[28px] border-2 border-ink bg-white p-[clamp(22px,3vw,34px)]"
          >
            <div className="flex flex-wrap justify-between gap-2.5 font-dmmono text-xs">
              <span
                className={`rounded-full px-2.5 py-1 ${tagColors[index % tagColors.length]}`}
              >
                {job.tag}
              </span>
              <span>{job.period}</span>
            </div>
            <h3 className="mb-1 mt-[18px] text-[clamp(24px,2.8vw,34px)] font-bold leading-[1.05] tracking-[-.035em]">
              {job.role}
            </h3>
            <div className="text-[17px] font-medium text-rust">{job.place}</div>
            <p className="mt-3.5 text-base leading-relaxed text-ink/80">
              {job.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
