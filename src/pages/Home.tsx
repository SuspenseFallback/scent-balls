import { About } from '../components/About';
import { CartDrawer } from '../components/CartDrawer';
import { Faq } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { HowItWorks } from '../components/HowItWorks';
import { MadeBetter } from '../components/MadeBetter';
import { Marquee } from '../components/Marquee';
import { Order } from '../components/Order';
import { Problem } from '../components/Problem';
import { Proof } from '../components/Proof';
import { StickyBar } from '../components/StickyBar';
import { StripeBand } from '../components/StripeBand';
import { UseCases } from '../components/UseCases';
import { WhyDifferent } from '../components/WhyDifferent';
import { Crew } from '../components/Crew';
import { CartProvider } from '../lib/cart';

export function Home() {
  return (
    <CartProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <Problem />
        <StripeBand />
        <HowItWorks />
        <WhyDifferent />
        <StripeBand flip />
        <Crew />
        <UseCases />
        <MadeBetter />
        <Proof />
        <About />
        <StripeBand />
        <Faq />
        <Order />
      </main>
      <Footer />
      <StickyBar />
      <CartDrawer />
    </CartProvider>
  );
}
