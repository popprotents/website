import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import Hero from './components/Hero';
import Intro from './components/Intro';
import UseCaseCards from './components/UseCaseCards';
import RiggingInfo from './components/RiggingInfo';
import BenefitsStrip from './components/BenefitsStrip';
import NeedToKnow from './components/NeedToKnow';
import BottomCTA from './components/BottomCTA';

export default function CustomStretchTents() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <BenefitsStrip />
        <UseCaseCards />
        <RiggingInfo />
        <NeedToKnow />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}
