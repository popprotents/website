import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import Hero from './components/Hero';
import Intro from './components/Intro';
import EquipmentCategories from './components/EquipmentCategories';
import BottomCTA from './components/BottomCTA';

export default function RiggingEquipmentPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <EquipmentCategories />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}
