import Hero from "@/components/Hero";
import Runner from "@/components/Runner";
import Work from "@/components/Work";
import Practice from "@/components/Practice";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";
import { Experience, Footer, Toolkit } from "@/components/Sections";

export default function Page() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <main>
        <Hero />
        <Runner />
        <Work />
        <Practice />
        <Experience />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
