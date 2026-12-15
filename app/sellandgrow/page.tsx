import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Problems, { Marquee } from "@/components/home/Problems";
import GrowthMap from "@/components/home/GrowthMap";
import Bento from "@/components/home/Bento";
import LaunchKit from "@/components/home/LaunchKit";
import Pricing from "@/components/home/Pricing";
import { Finder, ProfitCalc } from "@/components/home/Finder";
import { Contact, Faq } from "@/components/home/Closing";
import { faqs, platforms, problems, stages } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/sellandgrow/" },
  title: "Sell and Grow · E-commerce growth",
  description: "Sell and Grow by BrandZen: store launch, profit-first Meta and Google ads, RTO control and retention for Indian online sellers. Plans from ₹4,999/month.",
};

export default function SellandGrow() {
  return (
    <>
      <Hero />
      <Marquee items={platforms} />
      <Problems problems={problems} />
      <GrowthMap stages={stages} title={<>From first click<br />to <span className="serif sun">repeat buyer.</span></>} />
      <Bento />
      <LaunchKit />
      <Pricing />
      <Finder />
      <ProfitCalc />
      <Faq items={faqs} />
      <Contact heading="Let’s grow your sales." defaultNeeds={["Online store (Sell and Grow)"]} />
    </>
  );
}
