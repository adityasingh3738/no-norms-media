import type { Metadata } from "next";
import ShowcaseHero from "@/components/showcase/ShowcaseHero";
import BengaluruShow from "@/components/showcase/BengaluruShow";
import MumbaiGallery from "@/components/showcase/MumbaiGallery";
import RoadmapMap from "@/components/showcase/RoadmapMap";
import ShowcaseCTA from "@/components/showcase/ShowcaseCTA";

export const metadata: Metadata = {
  title: "No Norms Showcase",
  description: "Our live performance series — No Norms artists sharing one stage, one city at a time.",
};

export default function ShowcasePage() {
  return (
    <>
      <ShowcaseHero />
      <BengaluruShow />
      <MumbaiGallery />
      <RoadmapMap />
      <ShowcaseCTA />
    </>
  );
}
