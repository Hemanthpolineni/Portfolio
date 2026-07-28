"use client";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { getProfile } from "@/content/registry";

export function Footer() {
  const lenis = useLenis();
  const { name } = getProfile();

  const toTop = () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="container-x border-t border-line py-8">
      <div className="mx-auto flex w-full max-w-384 flex-wrap items-center justify-between gap-4">
        <span className="label-mono">
          © {new Date().getFullYear()} {name}. All rights reserved.
        </span>
        <button
          type="button"
          onClick={toTop}
          className="label-mono transition-colors hover:text-fg"
        >
          Back to top <span aria-hidden>↑</span>
        </button>
      </div>
    </footer>
  );
}
