import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import { Fab, Footer, Preloader } from "@/components/Chrome";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display", weight: ["500", "600", "700", "800"] });
const body = Inter({ subsets: ["latin"], variable: "--f-body" });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--f-serif", weight: "400", style: ["italic", "normal"] });

export const metadata: Metadata = {
  title: { default: "SellandGrow · E-commerce growth agency for Indian sellers", template: "%s · SellandGrow" },
  description: "Launch your store, run profitable Meta and Google ads, cut RTO and grow repeat sales. Plans from ₹4,999/month. Social media, influencer and AI reel services too.",
  openGraph: { title: "SellandGrow · Sell more. Grow smarter.", description: "E-commerce growth partner for Indian sellers. Plans from ₹4,999/month.", type: "website" },
};

export const viewport: Viewport = { themeColor: "#07070b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="progress" aria-hidden />
        <div className="grain" aria-hidden />
        <Preloader />
        <Cursor />
        <Motion />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Fab />
      </body>
    </html>
  );
}
