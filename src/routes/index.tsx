import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Certificates } from "@/components/Certificates";
import { Skills } from "@/components/Skills";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { StickyCTA } from "@/components/StickyCTA";
import { BackgroundFX } from "@/components/BackgroundFX";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Ogbonnaya Onyekachi Chris — UI/UX Designer & Frontend Developer" },
      {
        name: "description",
        content:
          "Portfolio of Ogbonnaya Onyekachi Chris — UI/UX designer and frontend developer crafting distinctive brands, refined interfaces, and premium web experiences.",
      },
      {
        property: "og:title",
        content: "Ogbonnaya Onyekachi Chris — Designer & Developer",
      },
      {
        property: "og:description",
        content:
          "Premium portfolio: UI/UX, web design, frontend & backend development, branding, and graphic design.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Loader />
      <ScrollProgress />
      <CustomCursor />
      <BackgroundFX />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work />
        <Certificates />
        <Skills />
        <Process />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <StickyCTA />
      <Toaster position="bottom-right" richColors />
    </div>
  );
}
