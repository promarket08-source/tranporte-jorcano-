import BackgroundCanvas from './components/BackgroundCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Nichos from './components/Nichos';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import VideoShowcase from './components/VideoShowcase';
import CaseStudies from './components/CaseStudies';
import WhyChooseUs from './components/WhyChooseUs';
import ChatBot from './components/ChatBot';
import { MessageCircle } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <BackgroundCanvas />
      
      <a
        href="https://wa.me/tu-numero"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-28 bg-[#25d366] text-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-[0_10px_25px_rgba(37,211,102,0.4)] z-[100] animate-pulse-green transition-transform hover:scale-110"
      >
        <MessageCircle className="w-8 h-8 fill-white" />
      </a>

      <ChatBot />

      <Navbar />
      
      <main>
        <Hero />
        <Nichos />
        <WhyChooseUs />
        <VideoShowcase />
        <CaseStudies />
        <Pricing />
        <Contact />
        <Testimonials />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
