import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { Certificates } from "@/components/Certificates";
import { WhyChooseMe } from "@/components/WhyChooseMe";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Chris Ogbonnaya — Web Designer, UI/UX & Full-Stack Developer" },
      {
        name: "description",
        content:
          "Premium personal portfolio of Chris Ogbonnaya — Web Design, UI/UX, Graphic Design, Front-End & Back-End Development. Based in Lagos, working globally.",
      },
      { property: "og:title", content: "Chris Ogbonnaya — Premium Portfolio" },
      {
        property: "og:description",
        content:
          "I design beautiful digital experiences and build powerful web applications that help businesses grow.",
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
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Work />
        <Certificates />
        <WhyChooseMe />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-right" theme="dark" richColors />
    </div>
  );
}
