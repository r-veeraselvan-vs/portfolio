import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { BeyondCoding } from './components/BeyondCoding';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { NotFound } from './components/NotFound';

export function App() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isRoot = pathname === '/' || pathname === '/index.html';

  if (!isRoot) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-white text-[#073B4C]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <BeyondCoding />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
