import { useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import MarketTicker from './components/MarketTicker';
import Footer from './components/Footer';
import Home from './pages/Home';
import { TradeRoute, ProductRoute, InsuranceRoute, InsurerRoute, LoanRoute } from './pages/ProductPage';
import { InsuranceHub, LoansHub } from './pages/Hubs';
import MTF from './pages/MTF';
import { IPOHub, IPODetail, AllotmentStatus } from './pages/IPO';
import CorporateBonds from './pages/CorporateBonds';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Gallery from './pages/Gallery';
import News, { NewsArticle } from './pages/News';
import { BlogHub, BlogPost } from './pages/Blog';
import { CalculatorsHub, CalculatorPage } from './pages/Calculators';
import { FundsExplore, FundDetail } from './pages/Funds';
import OpenAccount from './pages/OpenAccount';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-heading text-7xl font-extrabold text-brand-500">404</p>
      <p className="mt-2 text-slate-500">This page doesn't exist.</p>
      <Link to="/" className="mt-6 rounded-md bg-brand-500 px-5 py-2.5 font-semibold text-white">Back to home</Link>
    </div>
  );
}

function App() {
  return (
    <div className="font-body">
      <ScrollManager />
      <Navbar />
      <MarketTicker />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trade/:slug" element={<TradeRoute />} />
          <Route path="/products/insurance" element={<InsuranceHub />} />
          <Route path="/products/insurance/:slug/:provider" element={<InsurerRoute />} />
          <Route path="/products/insurance/:slug" element={<InsuranceRoute />} />
          <Route path="/products/loans" element={<LoansHub />} />
          <Route path="/products/loans/:slug" element={<LoanRoute />} />
          <Route path="/products/ipo" element={<IPOHub />} />
          <Route path="/products/ipo/allotment-status" element={<AllotmentStatus />} />
          <Route path="/products/ipo/company/:slug" element={<IPODetail />} />
          <Route path="/products/ipo/:view" element={<IPOHub />} />
          <Route path="/products/mtf" element={<MTF />} />
          <Route path="/products/corporate-bonds" element={<CorporateBonds />} />
          <Route path="/products/:slug" element={<ProductRoute />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:category" element={<News />} />
          <Route path="/news/article/:slug" element={<NewsArticle />} />
          <Route path="/blog" element={<BlogHub />} />
          <Route path="/blog/category/:category" element={<BlogHub />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/calculators" element={<CalculatorsHub />} />
          <Route path="/calculators/:slug" element={<CalculatorPage />} />
          <Route path="/mutual-funds" element={<FundsExplore />} />
          <Route path="/mutual-funds/category/:category" element={<FundsExplore />} />
          <Route path="/mutual-funds/amc/:amc" element={<FundsExplore />} />
          <Route path="/mutual-funds/fund/:slug" element={<FundDetail />} />
          <Route path="/open-account" element={<OpenAccount />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
