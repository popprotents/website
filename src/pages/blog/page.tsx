import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';
import Hero from './components/Hero';
import BlogContent from './components/BlogContent';
import FAQSection from './components/FAQSection';
import BottomCTA from './components/BottomCTA';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <BlogContent />
        <FAQSection />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}