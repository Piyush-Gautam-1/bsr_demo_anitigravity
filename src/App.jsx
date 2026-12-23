import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Infrastructure from './components/Infrastructure';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('CNC Machining');

  return (
    <div className="min-h-screen bg-white text-[#101C2C]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onSelectService={setSelectedService} />
        <WhyChooseUs />
        <Infrastructure />
        <Contact
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
    </div>
  );
}
