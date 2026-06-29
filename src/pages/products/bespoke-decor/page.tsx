import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import InspirationGallery from './components/InspirationGallery';
import BottomCTA from './components/BottomCTA';

export default function BespokeDecor() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <HowItWorks />
        <InspirationGallery />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}
