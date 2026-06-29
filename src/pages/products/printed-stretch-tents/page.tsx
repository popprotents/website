import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import Hero from './components/Hero';
import Intro from './components/Intro';
import HowItWorks from './components/HowItWorks';
import FabricSpecs from './components/FabricSpecs';
import PrintedGallery from './components/PrintedGallery';
import BottomCTA from './components/BottomCTA';

export default function PrintedStretchTents() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <HowItWorks />
        <FabricSpecs />
        <PrintedGallery />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}
