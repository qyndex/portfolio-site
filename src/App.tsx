import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <Projects />
      <Contact />
    </div>
  );
}
