import Hero from "@/components/Hero";
import BengaluruShow from "@/components/showcase/BengaluruShow";
import Roster from "@/components/Roster";
import ShowcaseTeaser from "@/components/ShowcaseTeaser";
import Manifesto from "@/components/Manifesto";
import TakeoverTape from "@/components/TakeoverTape";
import Services from "@/components/Services";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <BengaluruShow />
      <Roster />
      <ShowcaseTeaser />
      <Manifesto />
      <TakeoverTape />
      <Services />
      <Contact />
    </>
  );
}
