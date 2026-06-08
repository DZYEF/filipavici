import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { ContactSection } from "@/components/ContactSection";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — FILIPAVICI studio" },
      { name: "description", content: "Selected projects: postcards, merchandise, geometric exploration and mobile UI." },
      { property: "og:title", content: "Work — FILIPAVICI studio" },
      { property: "og:description", content: "Selected projects across branding, illustration and product design." },
    ],
  }),
  component: Work,
});

function Work() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="pt-40 px-6 md:px-12 max-w-6xl mx-auto pb-20">
        <h1 className="font-display text-yellow text-5xl md:text-7xl leading-none animate-fade-up">
          Work
        </h1>
        <p className="text-mint mt-4 animate-fade-up" style={{ animationDelay: "100ms" }}>
          Scroll each project horizontally — tap to open the case study.
        </p>
        <div className="grid grid-cols-2 gap-x-6 md:gap-x-10 gap-y-12 mt-12">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>
      <ContactSection />
    </div>
  );
}
