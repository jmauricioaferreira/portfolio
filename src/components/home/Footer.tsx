import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

export const Footer = () => {
  const t = useTranslations("Home.footer");
  const locale = useLocale();

  return (
    <footer className="flex flex-wrap justify-between gap-3 px-1 pt-5 font-dmmono text-xs text-ink/70">
      <span>© José Maurício Ferreira {new Date().getFullYear()}</span>
      <Link
        href={`/versao-antiga/${locale}`}
        className="underline underline-offset-4 hover:text-rust"
      >
        {t("oldVersion")}
      </Link>
      <span>{t("location")}</span>
    </footer>
  );
};
