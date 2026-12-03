import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Stack from '../components/sections/Stack';
import Expertise from '../components/sections/Expertise';
import Testimonials from '../components/sections/Testimonials';
import Contact from '../components/sections/Contact';
import { useTitle } from '../lib/hooks';

// Section order: projects right after the hero; the stack section follows
// About. The two photo sections (Hero and Stack) are kept apart.
export default function Home() {
  useTitle();
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Stack />
      <Experience />
      <Expertise />
      <Testimonials />
      <Contact />
    </>
  );
}
