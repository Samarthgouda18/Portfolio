import Contact from './components/Contact';
import Footer from './components/Footer';
import HeroAbout from './components/HeroAbout';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroAbout />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
