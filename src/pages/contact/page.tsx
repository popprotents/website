// ... existing code ...
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';
import Hero from './components/Hero';
import ContactSection from './components/ContactSection';
import ProcessSection from '../products/custom-stretch-tents/components/ProcessSection';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import BottomCTA from './components/BottomCTA';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <ContactSection />
        <ProcessSection />
        <TestimonialsCarousel />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}