import type { Metadata } from "next";
import HeroSection from "@/components/hero/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ChooseYourRide from "@/components/fleet/ChooseYourRide";
import BookingJourney from "@/components/booking/BookingJourney";
import DestinationsSection from "@/components/sections/DestinationsSection";
import StatsSection from "@/components/sections/StatsSection";
import PricingSection from "@/components/sections/PricingSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import OfficeTrustSection from "@/components/sections/OfficeTrustSection";
import RoutesStrip from "@/components/sections/RoutesStrip";

export const metadata: Metadata = {
  title: "Premium Taxi Service in Indore | Airport, Ujjain, Omkareshwar",
  description:
    "Dharvika Tours & Travels — Indore's premium taxi service. Airport pick & drop, Ujjain Mahakal taxi, Omkareshwar, Innova Crysta, Fortuner, Tempo Traveller. Call +91 7777888081.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <ChooseYourRide />
      <BookingJourney />
      <DestinationsSection />
      <RoutesStrip />
      <PricingSection />
      <TestimonialsSection />
      <OfficeTrustSection />
      <FAQSection />
    </>
  );
}
