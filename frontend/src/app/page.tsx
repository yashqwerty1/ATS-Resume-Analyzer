import Navbar from "@/components/Navbar/Navbar";

import Hero from "@/components/Hero/Hero";

import UploadSection from "@/components/Upload/UploadSection";

import FeaturesSection from "@/components/Features/FeaturesSection";

import AIAnalysisTerminal from "@/components/Analysis/AIAnalysisTerminal";

import TrustedCompanies from "@/components/Sections/TrustedCompanies";

import HowItWorks from "@/components/Sections/HowItWorks";

import PricingSection from "@/components/Pricing/PricingSection";

import TestimonialsSection from "@/components/Testimonials/TestimonialsSection";

import CTASection from "@/components/Sections/CTASection";

import FAQSection from "@/components/Sections/FAQSection";

import Footer from "@/components/Footer/Footer";

import BackgroundScene from "@/scenes/BackgroundScene";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#040816] text-white">
      <BackgroundScene />

      <Navbar />

      {/* HERO */}

      <Hero />

      {/* OTHER SECTIONS */}

      <UploadSection />

      <FeaturesSection />

      <AIAnalysisTerminal />

      <TrustedCompanies />

      <HowItWorks />

      <TestimonialsSection />

      <PricingSection />

      <FAQSection />

      <CTASection />

      <Footer />

      <div className="h-24" />
    </main>
  );
}
