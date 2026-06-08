import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";

const navLinks = [
  { to: "/about", label: "About" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-12 py-4 md:py-6 animate-fade-in">
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="block shrink-0 text-brand" onClick={() => setOpen(false)}>
          <Logo className="h-5 sm:h-6 md:h-8 w-auto" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12 text-base text-brand">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeProps={{ className: "font-semibold underline underline-offset-4" }}
              className="hover:opacity-70 transition-opacity"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-brand p-2 -mr-2"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden mt-4 glass rounded-2xl p-4 flex flex-col gap-3 text-base text-brand animate-fade-up">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              activeProps={{ className: "font-semibold underline underline-offset-4" }}
              className="px-2 py-1 hover:opacity-70 transition-opacity"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
