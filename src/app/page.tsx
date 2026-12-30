import "./mora-trail.css";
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
    <>
      <HeroSection />
      <AboutSection />
      <WhatWeDoSection />
      <LandingEvents />
      <AchievementsSection />
      <MemoriesSection />
      <JoinSection />
    </>
  );
}
