import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 sm:px-6 py-3 transition-all duration-500 ${
          scrolled
            ? "glass shadow-[var(--shadow-glass)] mx-3 sm:mx-auto"
            : "bg-transparent border border-transparent"
        }`}
      >
        <a href="#home" className="cursor-pointer group flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[color:var(--accent)] font-[Sora] font-bold text-[color:var(--accent-foreground)]">
            H
          </span>
          <span className="font-[Sora] font-semibold tracking-tight hidden sm:inline">
            Harsha<span className="text-[color:var(--ink-soft)]">.dev</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="cursor-pointer px-3 py-2 text-sm font-medium text-[color:var(--ink-soft)] hover:text-[color:var(--ink)] rounded-full hover:bg-white/50 transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Menu"
            className="cursor-pointer md:hidden grid h-10 w-10 place-items-center rounded-full glass-soft"
            onClick={() => setOpen((v) => !v)}
          >
            <div className="flex flex-col gap-1">
              <span className="block h-0.5 w-5 bg-[color:var(--ink)]" />
              <span className="block h-0.5 w-5 bg-[color:var(--ink)]" />
            </div>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden mx-4 mt-2 glass rounded-2xl p-3 animate-fade-in">
          <div className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/60"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
