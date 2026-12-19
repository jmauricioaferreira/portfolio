import { useTranslations } from "next-intl";

const groups = [
  {
    className: "bg-ink text-cream",
    items: ["TypeScript", "JavaScript (ES6+)", "React", "Next.js", "Node.js"],
  },
  {
    className: "bg-periwinkle",
    items: [
      "Zustand",
      "React Query",
      "Vanilla Extract",
      "Tailwind",
      "Storybook",
    ],
  },
  {
    className: "bg-sun",
    items: ["Git", "GitLab CI", "GitHub", "Vercel", "HTML5 · CSS3"],
  },
];

export const Stack = () => {
  const t = useTranslations("Home.stack");

  return (
    <section id="stack" className="scroll-mt-20 py-[clamp(28px,5vw,64px)]">
      <h2 className="mb-[clamp(22px,3vw,36px)] text-[clamp(34px,5.4vw,68px)] font-bold leading-none tracking-[-.045em]">
        {t("title")}
      </h2>
      <ul className="flex flex-wrap gap-2.5 text-[clamp(17px,2vw,22px)] font-semibold">
        {groups.flatMap((group) =>
          group.items.map((item) => (
            <li
              key={item}
              className={`rounded-full px-5 py-3 ${group.className}`}
            >
              {item}
            </li>
          )),
        )}
      </ul>
    </section>
  );
};
