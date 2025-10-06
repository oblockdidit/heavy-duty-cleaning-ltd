import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />

      {currentPage === 'home' && <Hero onNavigate={setCurrentPage} />}
      {currentPage === 'services' && <Services />}
      {currentPage === 'about' && <About />}
      {currentPage === 'contact' && <Contact />}

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;
