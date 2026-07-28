"use client";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { useUI } from "@/context/ui-context";
import { SECTIONS } from "@/lib/constants";
import { getProfile } from "@/content/registry";

const EASE = [0.16, 1, 0.3, 1] as const;

export function MobileMenu() {
  const { menuOpen, setMenuOpen } = useUI();
  const lenis = useLenis();
  const { socials } = getProfile();

  useEffect(() => {
    if (menuOpen) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, lenis]);

  const go = (id: string) => () => {
    setMenuOpen(false);
    window.setTimeout(() => {
      const selector = `#${id}`;
      if (lenis) lenis.scrollTo(selector, { offset: -24 });
      else document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
    }, 320);
  };

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="container-x fixed inset-0 z-40 flex flex-col justify-between bg-bg pb-10 pt-28 md:hidden"
        >
          <nav className="flex flex-col gap-2">
            {SECTIONS.map((s, i) => (
              <motion.a
                key={s.id}
                href={`#${s.id}`}
                onClick={go(s.id)}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.22 + i * 0.08, duration: 0.6, ease: EASE }}
                className="text-h1"
              >
                {s.label}
              </motion.a>
            ))}
          </nav>
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-muted">
            {socials.map((s) => (
              <a key={s.label} href={s.href} className="transition-colors hover:text-fg">
                {s.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
