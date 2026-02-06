import { HeroSlider } from "@/components/sections/HeroSlider";
import { AwardsBadges } from "@/components/sections/AwardsBadges";
import { StatsCounter } from "@/components/sections/StatsCounter";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { NewsStrip } from "@/components/sections/NewsStrip";
import { CareersStrip } from "@/components/sections/CareersStrip";
import { CTABanner } from "@/components/sections/CTABanner";
import { StructuredData } from "@/components/seo/StructuredData";
import { generateOrganizationSchema, generateWebsiteSchema } from "@/lib/structuredData";

export default function Home() {
  return (
    <>
      <StructuredData data={[generateOrganizationSchema(), generateWebsiteSchema()]} />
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
