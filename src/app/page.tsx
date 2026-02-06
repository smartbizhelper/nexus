import { HeroSlider } from "@/components/sections/HeroSlider";
import { AwardsBadges } from "@/components/sections/AwardsBadges";
import { StatsCounter } from "@/components/sections/StatsCounter";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { NewsStrip } from "@/components/sections/NewsStrip";
import { CareersStrip } from "@/components/sections/CareersStrip";
import { CTABanner } from "@/components/sections/CTABanner";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <AwardsBadges />
      <StatsCounter />
      <FeaturedWork />
      <NewsStrip />
      <CareersStrip />
      <CTABanner />
    </>
  );
}
