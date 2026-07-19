import Petals from "@/components/common/Petals.jsx";
import Navbar from "@/components/layout/Navbar.jsx";
import Footer from "@/components/layout/Footer.jsx";
import HeroSection from "@/components/sections/HeroSection.jsx";
import AnniversarySection from "@/components/sections/AnniversarySection.jsx";
import LegacySection from "@/components/sections/LegacySection.jsx";
import MonksSection from "@/components/sections/MonksSection.jsx";
import ServicesSection from "@/components/sections/ServicesSection.jsx";
import EventSection from "@/components/sections/EventSection.jsx";
import GallerySection from "@/components/sections/GallerySection.jsx";
import TimelineSection from "@/components/sections/TimelineSection.jsx";
import ContactSection from "@/components/sections/ContactSection.jsx";
import DonateSection from "@/components/sections/DonateSection.jsx";
import TestimonialSection from "@/components/sections/TestimonialSection.jsx";
import NewsSection from "@/components/sections/NewsSection.jsx";

export default function Home() {
  return (
    <div className="relative">
      <Petals />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AnniversarySection />
        <LegacySection />
        <MonksSection />
        <ServicesSection />
        <EventSection />
        <GallerySection />
        <TimelineSection />
        <ContactSection />
        <DonateSection />
        <TestimonialSection />
        <NewsSection />
      </main>
      <Footer />
    </div>
  );
}
