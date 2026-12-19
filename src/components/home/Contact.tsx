import { useTranslations } from "next-intl";
import { SectionHeading } from "./SectionHeading";

const outline =
  "rounded-[14px] border-2 border-cream px-[22px] py-3.5 text-cream hover:bg-cream hover:text-ink";

const links = [
  {
    label: "LinkedIn ↗",
    href: "https://www.linkedin.com/in/jmauricioaferreira/",
  },
  { label: "GitHub ↗", href: "https://github.com/jmauricioaferreira" },
];

export const Contact = () => {
  const t = useTranslations("Home.contact");

  return (
    <section
      id="contato"
      className="relative mt-[clamp(20px,3vw,40px)] scroll-mt-20 overflow-hidden rounded-[40px] bg-ink p-[clamp(28px,5vw,64px)] text-cream"
    >
      <SectionHeading title={t("title")} subtitle={t("subtitle")} dark />
      <a
        href="mailto:jmauricio.a.ferreira@gmail.com"
        className="mt-[clamp(22px,3vw,40px)] inline-block break-all border-b-[3px] border-cream text-[clamp(18px,2.4vw,30px)] font-semibold tracking-[-.03em] text-cream hover:border-sun hover:text-sun"
      >
        jmauricio.a.ferreira@gmail.com
      </a>
      <div className="mt-7 flex flex-wrap gap-3 font-semibold">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[14px] bg-cream px-[22px] py-3.5 text-ink hover:bg-sun"
        >
          {t("resume")}
        </a>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={outline}
            {...(link.href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
};
