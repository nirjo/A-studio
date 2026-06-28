import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Products } from "@/components/sections/Products";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Workflow } from "@/components/sections/Workflow";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Products />
      <Workflow />
      <WhyChooseUs />
      <Portfolio />
      <Reviews />
      <FAQ />
      <Contact />
    </>
  );
}
