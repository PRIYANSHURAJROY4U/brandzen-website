import { BzHero, Pillars, Services } from "@/components/bz/BzHome";
import Problems, { Marquee } from "@/components/home/Problems";
import GrowthMap from "@/components/home/GrowthMap";
import { Contact, Faq, Segments, Team } from "@/components/home/Closing";
import { bzFaqs, bzProblems, capabilities, method } from "@/content/site";

export default function Home() {
  return (
    <>
      <BzHero />
      <Marquee items={capabilities} label="What we do" />
      <Pillars />
      <Services />
      <Problems problems={bzProblems} />
      <GrowthMap
        stages={method}
        id="method"
        kicker="The Zen method"
        title={<>Calm process.<br /><span className="serif sun">Loud results.</span></>}
      />
      <Segments />
      <Team />
      <Faq items={bzFaqs} />
      <Contact />
    </>
  );
}
