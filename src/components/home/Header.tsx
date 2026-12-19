import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

const pill = "rounded-full px-3.5 py-2 hover:bg-sun hover:text-ink";

const languages = [
  { code: "pt", label: "PT", href: "/" },
  { code: "en", label: "EN", href: "/en" },
];

export const Header = () => {
  const t = useTranslations("Home.nav");
  const locale = useLocale();

  const navItems = [
    { label: t("experience"), href: "#exp" },
    { label: t("work"), href: "#entregas" },
    { label: t("stack"), href: "#stack" },
  ];

  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2 bg-cream/90 py-4 backdrop-blur-[10px]">
      <a
        href="#top"
        className="text-xl font-bold tracking-[-.03em] hover:text-rust"
      >
        José Maurício<span className="text-rust">.</span>
      </a>
      <nav
        aria-label={t("label")}
        className="order-last flex w-full gap-1.5 overflow-x-auto whitespace-nowrap text-[15px] font-medium md:order-none md:ml-auto md:w-auto"
      >
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className={pill}>
            {item.label}
          </a>
        ))}
        <Link href={`/versao-antiga/${locale}`} className={pill}>
          {t("oldVersion")}
        </Link>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-ink px-4 py-2 text-cream hover:bg-rust"
        >
          {t("resume")}
        </a>
      </nav>
      <ul
        aria-label={t("language")}
        className="flex rounded-full border-2 border-ink p-0.5 font-dmmono text-xs font-medium"
      >
        {languages.map((language) => {
          const isCurrent = language.code === locale;
          return (
            <li key={language.code}>
              <Link
                href={language.href}
                hrefLang={language.code}
                lang={language.code}
                aria-current={isCurrent ? "page" : undefined}
                className={`block rounded-full px-2.5 py-1.5 ${
                  isCurrent ? "bg-ink text-cream" : "hover:bg-sun"
                }`}
              >
                {language.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </header>
  );
};
