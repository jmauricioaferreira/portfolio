import { AboutMeSection } from "@components/sections/AboutMeSection";
import { ContactSection } from "@components/sections/Contact";
import { HelloSection } from "@components/sections/HelloSection";
import { MyWorkSection } from "@components/sections/MyWorkSection";
import SectionsObserver from "@components/sections/SectionsObserver";
import { Divider } from "@components/shared/Divider";
import { Header } from "@components/shared/Header";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("OldVersion");

  return (
    <>
      <SectionsObserver />
      <main className="flex flex-col overflow-x-hidden">
        <Header />
        <div className="flex flex-col bg-gradient-primary">
          <HelloSection />
          <Divider />
        </div>
        <AboutMeSection />
        <div className="bg-gradient-primary">
          <MyWorkSection />
        </div>
        <ContactSection />
      </main>
      <Link
        href={locale === "en" ? "/en" : "/"}
        className="fixed bottom-8 right-8 z-50 rounded-full bg-title-gradient-start px-6 py-3 font-quicksand text-custom-14 font-semibold text-gradient-start shadow-lg custom-hover-effect"
      >
        {t("backToNew")}
      </Link>
    </>
  );
}
