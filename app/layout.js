import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import ScrollEffects from "@/components/ScrollEffects";
import { site } from "@/data/site";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono" });

export const metadata = {
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: `Portfolio of ${site.fullName} (${site.name}): full stack developer, front-end specialist and artist.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${mono.variable}`}>
      <body>
        <ScrollEffects />
        <Intro />
        <noscript><style>{".hero .rv{opacity:1!important;transform:none!important;animation:none!important}.draw{stroke-dashoffset:0!important;animation:none!important}.mask-w>span{transform:none!important}.reveal{opacity:1!important;transform:none!important}.intro{display:none!important}"}</style></noscript>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
