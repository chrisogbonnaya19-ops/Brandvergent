import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Certificates } from "@/components/Certificates";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "BrandVergent — Premium Brand, Product & Growth Studio" },
      {
        name: "description",
        content:
          "BrandVergent is a premium technology studio crafting distinctive brands, refined digital products, and marketing experiences for ambitious teams worldwide.",
      },
      { property: "og:title", content: "BrandVergent — Premium Brand, Product & Growth Studio" },
      {
        property: "og:description",
        content:
          "Where brand, product, and engineering converge. A senior studio building work that stands out and stands up over time.",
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
        <Services />
        <Work />
        <Certificates />
        <Process />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-right" richColors />
    </div>
  );
}
