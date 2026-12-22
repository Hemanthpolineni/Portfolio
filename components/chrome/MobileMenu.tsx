"use client";
import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { useUI } from "@/context/ui-context";
import { SECTIONS } from "@/lib/constants";
import { getProfile } from "@/content/registry";

export function MobileMenu() {
  const { menuOpen, setMenuOpen } = useUI();
  const lenis = useLenis();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!menuOpen || !dialog) return;
    const desktop = matchMedia("(min-width: 48rem)");
    const close = () => setMenuOpen(false);
    desktop.addEventListener("change", close);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    dialog.showModal();
    return () => {
      desktop.removeEventListener("change", close);
      dialog.close();
      document.body.style.overflow = previous;
      lenis?.start();
    };
  }, [menuOpen, lenis, setMenuOpen]);

  return (
    <dialog ref={ref} id="mobile-menu" aria-label="Navigation" onCancel={() => setMenuOpen(false)}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-bg text-fg open:flex open:flex-col">
      <div className="container-x flex min-h-full flex-col gap-10 py-6" data-lenis-prevent="">
        <button aria-label="Close menu" className="ml-auto grid size-11 place-items-center" onClick={() => setMenuOpen(false)}><X /></button>
        <nav className="flex flex-col gap-4">
          {SECTIONS.map(s => (
            <a key={s.id} href={`/#${s.id}`} onClick={() => setMenuOpen(false)}
              className="serif text-h1">{s.label}</a>
          ))}
        </nav>
        <div className="mt-auto flex flex-wrap gap-5 pb-6">
          {getProfile().socials.map(s => <a key={s.href} href={s.href} onClick={() => setMenuOpen(false)}>{s.label} <ArrowUpRight aria-hidden className="inline size-[1em] shrink-0" /></a>)}
        </div>
      </div>
    </dialog>
  );
}
