"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { useUI } from "@/context/ui-context";
import { ThemeToggle } from "./ThemeToggle";
import { SECTIONS } from "@/lib/constants";
import { getProfile } from "@/content/registry";
import { cn } from "@/lib/utils";

/** Initials for the masthead mark — "Hemanth Polineni" → "HP". */
const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export function Navbar() {
  const lenis = useLenis();
  const { menuOpen, toggleMenu, setMenuOpen } = useUI();
  const { name } = getProfile();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const selector = `#${id}`;
    if (lenis) lenis.scrollTo(selector, { offset: -24 });
    else document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="container-x fixed inset-x-0 top-0 z-50 pt-4">
      {/* Contracts from a full-width bar into a centered glass island on scroll. */}
      <div
        className={cn(
          "mx-auto flex items-center justify-between gap-group rounded-full border transition-all duration-700 ease-expo",
          scrolled
            ? "glass border-line px-4 py-2 md:max-w-[27rem] md:justify-center md:gap-8 md:px-6"
            : "max-w-384 border-transparent px-3 py-3 md:px-4",
        )}
      >
        <a
          href="#hero"
          onClick={go("hero")}
          aria-label={`${name} — back to top`}
          className={cn(
            "shrink-0 overflow-hidden text-xl font-semibold leading-none tracking-tight text-fg transition-all duration-700 ease-expo",
            scrolled && "md:pointer-events-none md:w-0 md:-translate-x-2 md:opacity-0",
          )}
        >
          {initialsOf(name)}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={go(s.id)}
              className="label-mono transition-colors hover:text-fg"
            >
              {s.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex shrink-0 items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="grid size-7 place-items-center text-muted transition-colors hover:text-fg"
          >
            {menuOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>
    </header>
  );
}
