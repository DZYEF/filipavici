import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { ContactSection } from "@/components/ContactSection";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — FILIPAVICI studio" },
      { name: "description", content: "About FILIPAVICI studio — a designer working across branding, web and creative direction." },
      { property: "og:title", content: "About — FILIPAVICI studio" },
      { property: "og:description", content: "Designer working across branding, web and creative direction." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="pt-40 px-6 md:px-12 max-w-3xl mx-auto pb-24">
        <h1 className="font-display text-yellow text-5xl md:text-7xl leading-none animate-fade-up">
          About
        </h1>
        <div className="text-foreground/90 text-lg leading-relaxed mt-8 space-y-5 animate-fade-up" style={{ animationDelay: "120ms" }}>
          <p>
            FILIPAVICI is a one-person studio focused on branding, web and creative direction.
            I design identity systems, websites and product interfaces with an eye for typography,
            material and motion.
          </p>
          <p>
            My work spans editorial postcards, festival merch, generative geometric studies and
            full mobile product prototypes — always rooted in clear concept and craft.
          </p>
          <p className="text-mint">
            Currently open to selected collaborations.
          </p>
        </div>
      </section>
      <ContactSection />
    </div>
  );
}
