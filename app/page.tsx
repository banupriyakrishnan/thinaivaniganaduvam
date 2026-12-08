import About from '@/components/About';
import AnnouncementBar from '@/components/AnnouncementBar';
import ClientOverlays from '@/components/ClientOverlays';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import GiftBox from '@/components/GiftBox';
import Hero from '@/components/Hero';
import HowToOrder from '@/components/HowToOrder';
import JsonLd from '@/components/JsonLd';
import LandscapeCards from '@/components/LandscapeCards';
import Navbar from '@/components/Navbar';
import OpeningScreen from '@/components/OpeningScreen';
import Shop from '@/components/Shop';
import Testimonials from '@/components/Testimonials';
import WhyChooseUs from '@/components/WhyChooseUs';

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <OpeningScreen />

      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-earth px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <AnnouncementBar />
      <Navbar />

      <main id="main">
        <Hero />
        <LandscapeCards />
        <Shop />
        <GiftBox />
        <WhyChooseUs />
        <HowToOrder />
        <Testimonials />
        <About />
        <Contact />
      </main>

      <Footer />
      <ClientOverlays />
    </>
  );
}
