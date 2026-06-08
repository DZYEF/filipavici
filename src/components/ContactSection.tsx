import { useState } from "react";
import { Facebook, Instagram, Dribbble } from "lucide-react";
import { toast } from "sonner";

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill out every field");
      return;
    }
    toast.success("Message sent — I'll get back to you soon!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="px-6 md:px-12 py-20 border-t border-white/20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        <div className="animate-fade-up">
          <h2 className="text-3xl md:text-4xl text-mint font-display mb-6">
            Let's create together
          </h2>
          <div className="flex items-center gap-5 text-foreground/80">
            <a
              href="https://facebook.com/gabija.fp"
              target="_blank" rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-yellow transition-colors hover-lift inline-block"
            >
              <Facebook className="w-6 h-6" />
            </a>
            <a
              href="https://dribbble.com/filipavici"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dribbble"
              className="hover:text-yellow transition-colors hover-lift inline-block"
            >
              <Dribbble className="w-6 h-6" />
            </a>
            <a
              href="https://instagram.com/dzyef"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-yellow transition-colors hover-lift inline-block"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a
              href="https://behance.net/filipavici" target="_blank" rel="noopener noreferrer"
              aria-label="Behance"
              className="font-bold text-base hover:text-yellow transition-colors"
            >
              Bē
            </a>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4 animate-fade-up" style={{ animationDelay: "120ms" }}>
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-full px-6 py-4 bg-secondary/60 text-secondary-foreground placeholder:text-secondary-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-full px-6 py-4 bg-secondary/60 text-secondary-foreground placeholder:text-secondary-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <textarea
            placeholder="Type your message here"
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full rounded-3xl px-6 py-4 bg-secondary/60 text-secondary-foreground placeholder:text-secondary-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
          <div className="flex justify-center md:justify-start pt-2">
            <button
              type="submit"
              className="rounded-full bg-primary text-primary-foreground font-semibold px-12 py-3 hover:scale-105 transition-transform shadow-lg"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
