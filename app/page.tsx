import Header from '@/components/header';
import Hero from '@/components/hero';
import TrustStrip from '@/components/trust-strip';
import Services from '@/components/services';
import About from '@/components/about';
import Benefits from '@/components/benefits';
import HowItWorks from '@/components/how-it-works';
import Testimonials from '@/components/testimonials';
import CtaSection from '@/components/cta-section';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="bg-[var(--color-bg-base)]">
      <Header />
      <Hero />
      <TrustStrip />
      <Benefits />
      <HowItWorks />
      <Services />
      <About />
      <Testimonials />
      <CtaSection />
      <Footer />
    </main>
  );
}
