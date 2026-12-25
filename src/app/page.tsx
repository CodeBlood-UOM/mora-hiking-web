import Link from "next/link";
// LandingEvents supplies both the Activities and Explore sections on the home page.
import LandingEvents from "@/components/events/LandingEvents";
import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import WhatWeDoSection from "@/components/landing/WhatWeDoSection";
import AchievementsSection from "@/components/landing/AchievementsSection";
import MemoriesSection from "@/components/landing/MemoriesSection";
import JoinSection from "@/components/landing/JoinSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <WhatWeDoSection />
      <header className="bg-[#edf3e8] bg-[url('/event-ridges.svg')] bg-size-[108%_auto] bg-bottom-right bg-no-repeat px-5 pt-10 pb-[34vw] md:bg-size-[62%_auto] md:py-16">
        <div className="mx-auto max-w-5xl">
          <h1 className="mb-6 max-w-sm text-5xl font-bold tracking-tight">Mora Hiking Club</h1>
          <Link href="/events" className="inline-block rounded-xl bg-forest px-5 py-3 font-semibold text-white">Browse events →</Link>
        </div>
      </header>
      <LandingEvents />
      <AchievementsSection />
      <MemoriesSection />
      <JoinSection />
    </main>
  );
}
