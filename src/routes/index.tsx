import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/HeroSection";
import { Marquee } from "@/components/Marquee";
import { TestimonialSection } from "@/components/TestimonialSection";
import { PricingSection } from "@/components/PricingSection";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { ProjectsSection } from "@/components/ProjectsSection";
import { PartnerSection } from "@/components/PartnerSection";
import { Footer } from "@/components/Footer";
import { CopyrightBar } from "@/components/CopyrightBar";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Viktor Oddy — Creative Design Studio" },
      { name: "description", content: "The creative studio of Viktor Oddy. Bold design for teams building the next wave." },
      { property: "og:title", content: "Viktor Oddy — Creative Design Studio" },
      { property: "og:description", content: "Bold design for teams building the next wave." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-white text-[#051A24] pb-32">
      <main>
        <HeroSection />
        <Marquee />
        <TestimonialSection />
        <PricingSection />
        <TestimonialCarousel />
        <ProjectsSection />
        <PartnerSection />
        <Footer />
        <CopyrightBar />
      </main>
      <BottomNav />
    </div>
  );
}
