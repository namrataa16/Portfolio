import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Activities } from './components/Activities';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#17121C] text-[#F4F2F7]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Education />
        <Activities />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
