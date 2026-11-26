import CoffeeCanvasBackground from "@/components/3d/CoffeeCanvasBackground";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ArsenalSection from "@/components/sections/ArsenalSection";
import CredentialsSection from "@/components/sections/CredentialsSection";
import ContactFooterSection from "@/components/sections/ContactFooterSection";
import ScrollToTop from "@/components/ui/ScrollToTop";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#F5EFE6] text-[#1A110B]">
      {/* Ultra-Lightweight 60fps 3D Perspective Coffee & Beige Canvas + Natural Camera Zoom */}
      <CoffeeCanvasBackground />

      {/* Foreground Architectural Portfolio Content */}
      <main className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <ArsenalSection />
        <CredentialsSection />
        <ContactFooterSection />
      </main>

      <ScrollToTop />
    </div>
  );
}
