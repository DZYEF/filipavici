import { Link } from "@tanstack/react-router";
import type { Project } from "@/data/projects";
import { useRef } from "react";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <article className="animate-fade-up" style={{ animationDelay: `${index * 80}ms` }}>
      <div className="relative group/arrows">
        {/* Left Button */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm opacity-0 group-hover/arrows:opacity-100 transition-opacity hidden md:flex"
          aria-label="Scroll left"
        >
          ←
        </button>

        {/* The Scrollable Div */}
        <div
          ref={scrollRef}
          className="scroll-x flex gap-3 pb-3 -mx-2 px-2 no-scrollbar scroll-smooth"
        >
          {project.images.map((item: any, i: number) => {
            // This logic handles both: "url.png" AND { src: "url.png", rounded: true }
            const src = typeof item === "string" ? item : item.src;
            const hasRoundedProp = typeof item === "object" && item !== null && item.rounded;

            return (
              <Link
                key={i}
                to="/work/$slug"
                params={{ slug: project.slug }}
                className="shrink-0 w-full h-[clamp(180px,38vw,315px)] rounded-2xl overflow-hidden hover-lift group bg-black/10 flex items-center justify-center p-2"
              >
                <img
                  src={src}
                  alt={`${project.title} ${i + 1}`}
                  loading="lazy"
                  className={`max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105 ${
                    hasRoundedProp ? "rounded-2xl" : ""
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Right Button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm opacity-0 group-hover/arrows:opacity-100 transition-opacity hidden md:flex"
          aria-label="Scroll right"
        >
          →
        </button>
      </div>

      <Link to="/work/$slug" params={{ slug: project.slug }} className="block group">
        <h3 className="text-mint text-lg md:text-xl font-semibold mt-3 group-hover:text-yellow transition-colors">
          {project.title}
        </h3>
        <p className="text-mint/80 text-sm mt-1">{project.meta}</p>
      </Link>
    </article>
  );
}