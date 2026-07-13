import { Hero } from "@/components/Hero";
import { NeedHelp } from "@/components/NeedHelp";
import { Expenses } from "@/components/Expenses";
import { MovingBanner } from "@/components/MovingBanner";
import { Gallery } from "@/components/Gallery";
import { AnimalMessage } from "@/components/AnimalMessage";
import { DonateSection } from "@/components/DonateSection";

export default function Home() {
  return (
    <>
      <Hero />
      <NeedHelp />
      <Expenses />
      <MovingBanner />
      <Gallery />
      <AnimalMessage />
      <DonateSection />
    </>
  );
}
