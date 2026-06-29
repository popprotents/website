import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import Hero from './components/Hero';
import Intro from './components/Intro';
import TentGrid from './components/TentGrid';
import FabricFeatures from './components/FabricFeatures';
import NeedToKnow from './components/NeedToKnow';
import BottomCTA from './components/BottomCTA';

export default function StandardStretchTents() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <TentGrid />
        <FabricFeatures />
        <NeedToKnow />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}
