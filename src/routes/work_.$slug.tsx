import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { ContactSection } from "@/components/ContactSection";
import { getProject, projects } from "@/data/projects";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/work_/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.title} — FILIPAVICI studio` },
          { name: "description", content: loaderData.project.description },
          { property: "og:title", content: `${loaderData.project.title} — FILIPAVICI studio` },
          { property: "og:description", content: loaderData.project.description },
          { property: "og:image", content: loaderData.project.images[0] },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <p className="text-mint">Project not found.</p>
      <Link to="/" className="underline text-yellow">
        Back home
      </Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center text-mint p-8">{error.message}</div>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <article className="pt-32 md:pt-40 px-6 md:px-12 max-w-6xl mx-auto">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-brand hover:opacity-80 transition-all mb-8 animate-fade-in"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          <span className="story-link-brand">Back</span>
        </Link>

        <header className="mb-12 animate-fade-up">
          <p className="text-mint text-sm md:text-base mb-3">{project.meta}</p>
          <h1 className="font-display text-yellow text-5xl md:text-7xl leading-none">
            {project.title}
          </h1>
          <p className="text-foreground/90 text-lg md:text-xl max-w-2xl mt-6 leading-relaxed">
            {project.description}
          </p>
          <dl className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-10 text-sm">
            <div>
              <dt className="text-mint/70 uppercase tracking-wider mb-1">Year</dt>
              <dd className="text-foreground">{project.year}</dd>
            </div>
            <div>
              <dt className="text-mint/70 uppercase tracking-wider mb-1">Role</dt>
              <dd className="text-foreground">{project.role}</dd>
            </div>
            <div>
              <dt className="text-mint/70 uppercase tracking-wider mb-1">Tools</dt>
              <dd className="text-foreground">{project.tools.join(", ")}</dd>
            </div>
          </dl>
        </header>

        <div className="space-y-8 pb-20">
          {project.images.map((src: string, i: number) => (
            <div
              key={i}
              className="rounded-3xl overflow-hidden hover-lift animate-fade-up"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <img
                src={src}
                alt={`${project.title} — visual ${i + 1}`}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
          ))}
        </div>

        <section className="border-t border-white/20 py-16">
          <h2 className="font-display text-yellow text-2xl md:text-3xl mb-8">More projects</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {others.map((p) => (
              <Link key={p.slug} to="/work/$slug" params={{ slug: p.slug }} className="group block">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden hover-lift bg-black/10 flex items-center justify-center p-2">
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    loading="lazy"
                    className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="text-mint mt-3 group-hover:text-yellow transition-colors">{p.title}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <ContactSection />
    </div>
  );
}
