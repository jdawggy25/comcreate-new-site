import { HeroSection } from "@/components/sections/homepage/HeroSection";
import { ScrollMarqueeSection } from "@/components/sections/homepage/ScrollMarqueeSection";
import { ValuePropsSection } from "@/components/sections/homepage/ValuePropsSection";
import { StatsSection } from "@/components/sections/homepage/StatsSection";
import { WhyChooseUsSection } from "@/components/sections/homepage/WhyChooseUsSection";
import { ServicesGridSection } from "@/components/sections/homepage/ServicesGridSection";
import { PortfolioSection } from "@/components/sections/homepage/PortfolioSection";
import { TestimonialsSection } from "@/components/sections/homepage/TestimonialsSection";
import { ClientLogosSection } from "@/components/sections/homepage/ClientLogosSection";
import { BlogSection } from "@/components/sections/homepage/BlogSection";
import { CTASection } from "@/components/sections/homepage/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ScrollMarqueeSection />
      <ValuePropsSection />
      <StatsSection />
      <WhyChooseUsSection />
      <ServicesGridSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ClientLogosSection />
      <BlogSection />
      <CTASection />
    </>
  );
}
