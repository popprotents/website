import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';
import Hero from './components/Hero';
import Intro from './components/Intro';
import ProductsGrid from './components/ProductsGrid';
import ExploreFurther from './components/ExploreFurther';
import BottomCTA from './components/BottomCTA';
import CertificationBanner from '@/components/feature/CertificationBanner';

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <CertificationBanner />
        <ProductsGrid />
        <ExploreFurther />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}
