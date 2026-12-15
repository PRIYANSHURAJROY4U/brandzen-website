import type { Metadata, Viewport } from "next";
import { Sora, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import { Fab, Footer, Preloader } from "@/components/Chrome";
import ContactPopup from "@/components/ContactPopup";

const display = Sora({ subsets: ["latin"], variable: "--f-display", weight: ["400", "500", "600", "700", "800"] });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--f-serif", weight: "400", style: ["italic", "normal"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://brandzen.in"),
  alternates: { canonical: "/" },
  title: { default: "BrandZen · Brand. Sell. Grow.", template: "%s · BrandZen" },
  description: "BrandZen is a marketing agency in India for brand identity, social media, Meta and Google ads, local SEO, websites and AI reels. Sell and Grow, our e-commerce arm, grows online sellers from ₹4,999/month.",
  openGraph: { title: "BrandZen · Brand. Sell. Grow.", description: "Brand identity, social media, ads, local SEO, AI reels and e-commerce growth. A calm, senior team from India’s tier-1 colleges.", type: "website", url: "https://brandzen.in", siteName: "BrandZen", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#0b0a12" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* apply the saved theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('bz-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}" }} />
      </head>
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
        <ContactPopup />
      </body>
    </html>
  );
}
