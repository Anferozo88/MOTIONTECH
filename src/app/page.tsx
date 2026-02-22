import HeroSection from "@/components/HeroSection";
import BrandsSection from "@/components/BrandsSection";
import StatsCounter from "@/components/StatsCounter";
import WhyUsSection from "@/components/WhyUsSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import NewsPreview from "@/components/NewsPreview";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandsSection />
      <StatsCounter />
      <WhyUsSection />
      <ServicesSection />
      <TestimonialsSection />
      <NewsPreview />
      <ContactSection />
    </>
  );
}
