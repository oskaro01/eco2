'use client';

import Navbar from '@/components/academy/Navbar';
import HeroSection from '@/components/academy/HeroSection';
import FeaturesSection from '@/components/academy/FeaturesSection';
import PricingSection from '@/components/academy/PricingSection';
import CurriculumSection from '@/components/academy/CurriculumSection';
import WhySection from '@/components/academy/WhySection';
import TestimonialsSection from '@/components/academy/TestimonialsSection';
import CertificateSection from '@/components/academy/CertificateSection';
import FAQSection from '@/components/academy/FAQSection';
import CTASection from '@/components/academy/CTASection';
import Footer from '@/components/academy/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <CurriculumSection />
      <WhySection />
      <TestimonialsSection />
      <CertificateSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
