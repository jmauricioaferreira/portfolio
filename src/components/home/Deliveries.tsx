import { useTranslations } from "next-intl";
import { SectionHeading } from "./SectionHeading";

type Project = {
  eyebrow: string;
  title: string;
  description: string;
};

const featuredTags = ["React Query", "Vanilla Extract", "TypeScript"];
const projectColors = ["bg-periwinkle", "bg-aqua", "bg-mint"];

export const Deliveries = () => {
  const t = useTranslations("Home.work");
  const projects = t.raw("projects") as Project[];

  return (
    <section id="entregas" className="scroll-mt-20 py-[clamp(28px,5vw,64px)]">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <div className="mt-[clamp(22px,3vw,36px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3.5">
        <article className="col-span-full grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-[clamp(18px,3vw,40px)] rounded-[32px] bg-sun p-[clamp(24px,3.6vw,48px)]">
          <div className="min-w-0">
            <div className="font-dmmono text-xs">{t("featured.eyebrow")}</div>
            <h3 className="my-3.5 text-[clamp(30px,4.6vw,60px)] font-bold leading-[.98] tracking-[-.045em]">
              {t("featured.title")}
            </h3>
            <p className="max-w-[46ch] text-[17px] leading-[1.55]">
              {t("featured.description")}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm font-medium">
              {featuredTags.map((tag) => (
                <li key={tag} className="rounded-full bg-cream px-3 py-1.5">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-end gap-1.5">
            <div className="text-[clamp(90px,15vw,200px)] font-bold leading-[.8] tracking-[-.07em]">
              35%
            </div>
            <div className="text-[19px] font-semibold">
              {t("featured.statLabel")}
            </div>
          </div>
        </article>

        {projects.map((project, index) => (
          <article
            key={project.title}
            className={`rounded-[32px] p-[clamp(24px,3vw,36px)] transition-transform motion-safe:hover:-translate-y-1 ${projectColors[index % projectColors.length]}`}
          >
            <div className="font-dmmono text-xs">{project.eyebrow}</div>
            <h3 className="mb-3 mt-3.5 text-[clamp(26px,3vw,38px)] font-bold leading-none tracking-[-.04em]">
              {project.title}
            </h3>
            <p className="text-base leading-relaxed">{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
