import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import ManifestoSection from "@/components/home/ManifestoSection";
import CapabilitiesGrid from "@/components/home/CapabilitiesGrid";
import FeaturedWork from "@/components/home/FeaturedWork";
import ClientsMarquee from "@/components/home/ClientsMarquee";

export const metadata: Metadata = {
  title: "Meridian Advisory Group | Strategic Sovereignty",
  description:
    "Strategic management and business transformation consultancy for global leaders navigating unprecedented market shifts.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ManifestoSection />
      <CapabilitiesGrid />
      <FeaturedWork />
      <ClientsMarquee />
    </>
  );
}
