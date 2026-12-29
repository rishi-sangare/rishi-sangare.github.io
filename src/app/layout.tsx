import type { Metadata, Viewport } from "next";
import { Newsreader, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", weight: ["300", "400"], style: ["normal", "italic"] });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", weight: ["400", "500"] });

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
