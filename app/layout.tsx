import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";
import { Navbar } from "@/components/chrome/Navbar";
import { MobileMenu } from "@/components/chrome/MobileMenu";
import { Cursor } from "@/components/chrome/Cursor";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { Footer } from "@/components/chrome/Footer";
import { getProfile } from "@/content/registry";

// Serve only the Latin faces and weights used by the portfolio.
const geistSans = localFont({ src: "./fonts/geist.woff2", variable: "--font-geist-sans" });
const geistMono = localFont({ src: "./fonts/geist-mono.woff2", variable: "--font-geist-mono" });
const instrumentSerif = localFont({
  variable: "--font-instrument",
  preload: false,
  src: [
    { path: "./fonts/instrument.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-italic.woff2", weight: "400", style: "italic" },
  ],
  adjustFontFallback: "Times New Roman",
});

const profile = getProfile();
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hemanth-polineni.vercel.app";
const titleDefault = `${profile.name} | ${profile.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: titleDefault, template: `%s — ${profile.name}` },
  description: profile.headline,
  openGraph: {
    title: titleDefault,
    description: profile.headline,
    url: siteUrl,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: titleDefault, description: profile.headline },
  robots: { index: true, follow: true },
};

// Runs before paint — applies the stored/system theme to avoid a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-svh">
        <Providers>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <ScrollProgress />
          <Cursor />
          <Navbar />
          <MobileMenu />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
