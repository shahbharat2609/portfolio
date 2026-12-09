import { Nav } from "./components/nav";
import { Hero } from "./components/hero";
import { Intro } from "./components/intro";
import { Stack } from "./components/stack";
import { Projects } from "./components/projects";
import { ExperienceSection } from "./components/experience";
import { Contact } from "./components/contact";
import { Footer } from "./components/footer";
import { PortraitJourney } from "./components/portrait-journey";

export default function App() {
  return (
    <>
      <Nav />
      <PortraitJourney />
      <main>
        <Hero />
        <Intro />
        <Stack />
        <Projects />
        <ExperienceSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
