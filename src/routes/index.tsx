import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { ContactSection } from "@/components/ContactSection";
import { ProjectCard } from "@/components/ProjectCard";
import { Logo } from "@/components/Logo";
import { projects } from "@/data/projects";
import { Figma } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FILIPAVICI studio — Branding · Web · Creative Directing" },
      { name: "description", content: "Selected work by FILIPAVICI studio: branding, web, UI/UX, illustration and visual design." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <SiteHeader />

      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-end items-center px-4 pb-10 md:pb-16 text-center">
        <Logo className="mx-auto w-[92vw] md:w-[88vw] max-w-[1300px] h-auto text-yellow animate-title-pop" />
        <p
          className="font-display italic text-yellow text-base md:text-xl mt-4 animate-fade-up" style={{ animationDelay: "300ms" }}>
          studio
        </p>
        <p
          className="text-mint text-base md:text-xl mt-4 font-medium animate-fade-up"
          style={{ animationDelay: "500ms" }}
        >
          Branding | Web | Creative Directing
        </p>
      </section>

      {/* Socials strip */}
      <section className="px-6 md:px-12 py-12 border-t border-b border-white/20">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-6 text-mint">
          <a
            href="https://behance.net/filipavici"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl md:text-3xl font-bold hover:text-yellow transition-colors hover-lift"
          >
            Bē
          </a>
          <a
            href="https://dribbble.com/filipavici"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl md:text-3xl font-display italic hover:text-yellow transition-colors hover-lift"
          >
            dribbble
          </a>
          <a
            href="https://tiktok.com/@dzyef"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl md:text-3xl font-bold hover:text-yellow transition-colors hover-lift"
          >
            TikTok
          </a>
        </div>
      </section>

      {/* Tools */}
      <section className="px-6 md:px-12 py-20 text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
          {[
            { label: "UI/UX design", icon: <Figma className="w-10 h-10" /> },
            { label: "Branding", icon: <span className="text-3xl font-bold">Cc</span> },
            { label: "Visual design", icon: <span className="text-3xl font-bold">Ai</span> },
          ].map((t, i) => (
            <div key={t.label} className="flex flex-col items-center gap-4 animate-fade-up group cursor-pointer" style={{ animationDelay: `${i * 120}ms` }}>
              <div className="w-20 h-20 rounded-2xl glass flex items-center justify-center text-yellow icon-tile">
                {t.icon}
              </div>
              <p className="text-yellow font-semibold transition-colors group-hover:text-brand">{t.label}</p>
            </div>
          ))}
        </div>
        <p className="text-mint mt-10 text-sm md:text-base">
          The tools I have mastered to bring any vision into reality
        </p>
      </section>

      {/* Projects */}
      <section className="px-6 md:px-12 py-20 border-t border-white/20">
        <h2 className="text-center text-3xl md:text-4xl text-yellow font-display mb-12 animate-fade-up">
          My projects
        </h2>
        <div className="grid grid-cols-2 gap-x-6 md:gap-x-10 gap-y-12 max-w-6xl mx-auto">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      <ContactSection />

      <footer className="text-center text-mint/70 text-xs py-8">
        © {new Date().getFullYear()} FILIPAVICI studio
      </footer>
    </div>
  );
}
