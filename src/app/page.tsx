import "./summit-white.css";
/* ============================================================================
 * MORA HIKING CLUB — HOME (LANDING) PAGE
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/app/page.tsx
 * Folder: 02-landing-and-media-kavindu
 *
 * Assembles every team member's landing page section in a cohesive visual flow:
 * 1. HeroSection         (Kavindu)
 * 2. AboutSection        (Kavindu — Club Story, Vision & 4 Brand Guide Values)
 * 3. WhatWeDoSection     (Kavindu — Hiking, Trekking, Mountaineering & Conservation)
 * 4. LandingEvents       (Sandun  — Live Upcoming Activities & Destinations)
 * 5. AchievementsSection (Tharini — Live Club Statistics in Numbers)
 * 6. MemoriesSection     (Kavindu — Live Photo Journal from /gallery)
 * 7. JoinSection         (Dumindu — Call to Action & Membership Benefits)
 * ============================================================================ */

import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import WhatWeDoSection from "@/components/landing/WhatWeDoSection";
import LandingEvents from "@/components/events/LandingEvents";
import AchievementsSection from "@/components/landing/AchievementsSection";
import MemoriesSection from "@/components/landing/MemoriesSection";
import JoinSection from "@/components/landing/JoinSection";

export const metadata = {
  title: "Mora Hiking Club | University of Moratuwa",
  description:
    "Explore Sri Lanka's trails with the Mora Hiking Club at the University of Moratuwa. The Trail Never Ends.",
};

export default function Home() {
  return (
    <div className="summit-white flex flex-col">
      <HeroSection />
      <AboutSection />
      <WhatWeDoSection />
      <LandingEvents />
      <AchievementsSection />
      <MemoriesSection />
      <JoinSection />
    </div>
  );
}
