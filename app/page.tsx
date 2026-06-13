import { Hero } from "@/components/sections/Hero";
import { IntroStory } from "@/components/sections/IntroStory";
import { Marquee } from "@/components/sections/Marquee";
import { FieldsShowcase } from "@/components/sections/FieldsShowcase";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { NewsletterCTA } from "@/components/sections/NewsletterCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroStory />
      <Marquee />
      <FieldsShowcase />
      <HowItWorks />
      <TrustStrip />
      <NewsletterCTA />
    </>
  );
}
