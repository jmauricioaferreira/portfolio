import { Contact } from "@components/home/Contact";
import { Deliveries } from "@components/home/Deliveries";
import { Experience } from "@components/home/Experience";
import { Footer } from "@components/home/Footer";
import { Header } from "@components/home/Header";
import { Hero } from "@components/home/Hero";
import { Stack } from "@components/home/Stack";
import { setRequestLocale } from "next-intl/server";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen bg-cream font-grotesk text-ink antialiased selection:bg-sun selection:text-ink">
      <div className="mx-auto w-full max-w-[1240px] px-[clamp(16px,3vw,36px)] pb-7">
        <Header />
        <main>
          <Hero />
          <Experience />
          <Deliveries />
          <Stack />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
