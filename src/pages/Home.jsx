import HeroBanner from '../components/HeroBanner';
import TransparentPricing from '../components/TransparentPricing';
import ProductsShowcase from '../components/ProductsShowcase';
import SeamlessInvesting from '../components/SeamlessInvesting';
import PickInvestment from '../components/PickInvestment';
import LegacyStats from '../components/LegacyStats';
import BuiltForInvestors from '../components/BuiltForInvestors';
import LearnSection from '../components/LearnSection';
import Calculators from '../components/Calculators';
import TopFunds from '../components/TopFunds';
import Testimonials from '../components/Testimonials';
import AppDownload from '../components/AppDownload';
import { Section, SectionHeading, FAQ } from '../components/ui/Blocks';

export default function Home() {
  return (
    <>
      <HeroBanner />
      <TransparentPricing />
      <ProductsShowcase />
      <SeamlessInvesting />
      <PickInvestment />
      <LegacyStats />
      <BuiltForInvestors />
      <LearnSection />
      <Calculators />
      <TopFunds />
      <Testimonials />
      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="FAQs" title="Frequently asked questions" />
        <FAQ items={[
          { q: 'What is Guardian Enterprises?', a: 'Guardian Enterprises is a financial services company offering mutual funds, stock investing, IPOs, insurance, loans, bonds and advisory — all in one place.' },
          { q: 'How do I open a Demat account?', a: 'Enter your mobile number, complete KYC with PAN and Aadhaar, link your bank account and e-sign. Your account is usually ready within 10 minutes.' },
          { q: 'What are the charges?', a: '₹0 account opening, ₹0 delivery brokerage, and a flat ₹20 per executed order for intraday, F&O and commodities. See the Pricing page for details.' },
          { q: 'Is my money safe?', a: 'Your securities are held in your own demat account with CDSL, and funds move only between your registered bank account and the platform.' },
        ]} />
      </Section>
      <AppDownload />
    </>
  );
}
