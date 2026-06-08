import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { ContactSection } from "@/components/ContactSection";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — FILIPAVICI studio" },
      { name: "description", content: "Get in touch with FILIPAVICI studio for branding, web and creative direction projects." },
      { property: "og:title", content: "Contact — FILIPAVICI studio" },
      { property: "og:description", content: "Let's create together — reach out for collaborations." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="pt-40 px-6 md:px-12 max-w-3xl mx-auto pb-8">
        <h1 className="font-display text-yellow text-5xl md:text-7xl leading-none animate-fade-up">
          Contact
        </h1>
        <p className="text-foreground/90 text-lg mt-6 animate-fade-up" style={{ animationDelay: "100ms" }}>
          Have a project in mind? Drop a message below — I usually reply within a couple of days.
        </p>
      </section>
      <ContactSection />
    </div>
  );
}
