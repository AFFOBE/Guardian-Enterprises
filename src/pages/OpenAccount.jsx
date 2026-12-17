import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import { Container } from '../components/ui/Blocks';
import HeroVisual from '../components/ui/Visuals';

export default function OpenAccount() {
  const [params] = useSearchParams();
  const login = params.get('mode') === 'login';
  const [mobile, setMobile] = useState(params.get('mobile') || '');
  const [sent, setSent] = useState(false);

  return (
    <section className="bg-gradient-to-b from-[#F3F6FE] to-white py-12">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-navy/5">
          <h1 className="font-heading text-2xl font-extrabold text-navy">{login ? 'Login to Guardian' : 'Open your free Demat account'}</h1>
          <p className="mt-1 text-sm text-slate-500">{login ? 'Enter your registered mobile number.' : 'Takes less than 10 minutes. ₹0 account opening.'}</p>
          {sent ? (
            <div className="mt-8 rounded-2xl bg-emerald-50 p-5 text-center">
              <FiCheckCircle className="mx-auto text-3xl text-emerald-600" />
              <p className="mt-2 font-semibold text-emerald-700">Thank you! Our team will call you shortly on +91 {mobile}.</p>
              <Link to="/" className="mt-4 inline-block text-sm font-semibold text-brand-500">Back to home</Link>
            </div>
          ) : (
            <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); if (mobile.length === 10) setSent(true); }}>
              <label className="block text-sm font-medium text-slate-700">
                Mobile number
                <div className="mt-1.5 flex overflow-hidden rounded-lg border border-slate-300 focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/10">
                  <span className="flex items-center bg-slate-50 px-3 text-slate-500">+91</span>
                  <input value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" placeholder="10-digit mobile number" className="w-full px-3 py-3 outline-none" required />
                </div>
              </label>
              <button disabled={mobile.length !== 10} className="btn-shine w-full rounded-lg bg-brand-500 py-3 font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50">
                {login ? 'Continue' : 'Get Started'}
              </button>
              <p className="text-center text-[11px] text-slate-400">This is a request form — our team contacts you to complete onboarding.</p>
            </form>
          )}
          <div className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-sm text-slate-600">
            {['₹0 account opening & first-year AMC', 'Stocks, MFs, IPOs, bonds in one account', 'Free advisory from experts'].map((t) => (
              <p key={t} className="flex items-center gap-2"><FiCheckCircle className="text-emerald-500" /> {t}</p>
            ))}
          </div>
        </motion.div>
        <div className="hidden lg:block"><HeroVisual type="demat" /></div>
      </Container>
    </section>
  );
}
