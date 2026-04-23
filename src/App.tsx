import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Admin from './pages/Admin';

function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <Projects />
      <Contact />
      <footer className="py-8 text-center text-gray-400 text-sm">
        <a href="/admin" className="hover:text-gray-600 transition-colors" aria-label="Admin login">
          Admin
        </a>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
