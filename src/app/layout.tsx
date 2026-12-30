import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// The font files are in the project, so the build does not depend on Google Fonts.
const newsreader = localFont({
  src: [
    { path: "../fonts/newsreader-latin.woff2", weight: "300 400", style: "normal" },
    { path: "../fonts/newsreader-italic-latin.woff2", weight: "300 400", style: "italic" },
  ],
  variable: "--font-newsreader", adjustFontFallback: "Times New Roman",
});
const geist = localFont({ src: "../fonts/geist-latin.woff2", weight: "100 900", variable: "--font-geist", adjustFontFallback: "Arial" });
const geistMono = localFont({ src: "../fonts/geist-mono-latin.woff2", weight: "400 500", variable: "--font-geist-mono", adjustFontFallback: false, fallback: ["monospace"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://rishi-sangare.github.io"),
  title: "Rishi Sangare · AI and backend engineer",
  description: "I build AI products and the tests that check them. Search, evaluation and agents, with measured results and their limits.",
  openGraph: {
    title: "Rishi Sangare · AI and backend engineer",
    description: "I build AI products and the tests that check them.",
    type: "website",
    images: [{ url: "/stills/share.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0c0b0a", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rishi Sangare",
  jobTitle: "AI / Backend Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
  sameAs: ["https://github.com/rishi-sangare", "https://www.linkedin.com/in/rishi-sangare", "https://huggingface.co/Rishi-19"],
};

// Before the first paint: can this device draw the 3D version? If the engine has not started after 9 seconds, show the plain page.
const canDraw = `(function(){var d=document.documentElement;try{if(document.createElement("canvas").getContext("webgl2"))d.classList.add("gl")}catch(e){}setTimeout(function(){if(document.querySelector(".st[data-engine]")&&!d.classList.contains("live"))d.classList.remove("gl")},9000)})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: canDraw }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
