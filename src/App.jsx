import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import ProblemStatement from './components/sections/ProblemStatement';
import Features from './components/sections/Features';
import HowItWorks from './components/sections/HowItWorks';
import Pricing from './components/sections/Pricing';
import PaymentIntegrations from './components/sections/PaymentIntegrations';
import UseCases from './components/sections/UseCases';
import Testimonials from './components/sections/Testimonials';
import Security from './components/sections/Security';
import Integrations from './components/sections/Integrations';
import FAQ from './components/sections/FAQ';
import CTA from './components/sections/CTA';
import Footer from './components/sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <main>
        <Hero />
        <ProblemStatement />
        <Features />
        <HowItWorks />
        <Pricing />
        <PaymentIntegrations />
        <UseCases />
        <Testimonials />
        <Security />
        <Integrations />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
