import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-svh flex-col items-center justify-center gap-8 text-center">
      <span className="font-mono text-xs uppercase tracking-widest text-muted">Error 404</span>
      <h1 className="text-display font-medium leading-none">404</h1>
      <p className="max-w-md text-lead text-muted">
        This page drifted off the grid. Let&apos;s get you back.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full bg-fg px-7 py-3.5 text-sm text-bg transition-opacity hover:opacity-90"
      >
        <ArrowLeft size={16} /> Back home
      </Link>
    </section>
  );
}
