import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import Hero from './components/Hero';
import FabricIntro from './components/FabricIntro';
import FabricFeaturesGrid from './components/FabricFeaturesGrid';
import ColourSwatches from './components/ColourSwatches';
import BottomCTA from './components/BottomCTA';

export default function FabricAndColoursPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <FabricIntro />
        <FabricFeaturesGrid />
        <ColourSwatches />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}
