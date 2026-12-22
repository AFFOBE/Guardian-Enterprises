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
      <AppDownload />
    </>
  );
}
