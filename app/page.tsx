import Hero from "@/components/home/Hero";
import Problems, { Marquee } from "@/components/home/Problems";
import GrowthMap from "@/components/home/GrowthMap";
import Bento from "@/components/home/Bento";
import LaunchKit from "@/components/home/LaunchKit";
import Pricing from "@/components/home/Pricing";
import { Finder, ProfitCalc } from "@/components/home/Finder";
import { Contact, Faq, Segments, Team } from "@/components/home/Closing";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Problems />
      <GrowthMap />
      <Bento />
      <LaunchKit />
      <Pricing />
      <Finder />
      <ProfitCalc />
      <Segments />
      <Team />
      <Faq />
      <Contact />
    </>
  );
}
