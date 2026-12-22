import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer, hoverScale, buttonHover } from '../utils/animations';
import { homeFunds } from '../data/homeFunds';
import { leadUrl } from '../services/leads';

const MotionLink = motion.create(Link);

const tabs = ['Equity', 'Debt', 'Hybrid', 'ELSS'];

const riskColors = {
  Low: 'bg-green-100 text-green-700',
  Moderate: 'bg-yellow-100 text-yellow-700',
  High: 'bg-red-100 text-red-700',
};

export default function TopFunds() {
  const [activeTab, setActiveTab] = useState('Equity');
  const funds = homeFunds[activeTab];

  return (
    <motion.section 
      className="py-14 sm:py-16 md:py-20 bg-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={staggerContainer}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div variants={fadeInUp} className="text-center mb-8 sm:mb-10">
          <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900">
            TOP PERFORMING MUTUAL FUNDS
          </h2>
          <div className="w-16 h-1 bg-brand-500 rounded-full mx-auto mt-3 mb-4 sm:mb-6" />
        </motion.div>

        {/* Tab pills */}
        <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10">
          {tabs.map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                tab === activeTab
                  ? 'bg-brand-500 hover:bg-brand-600 text-white shadow-md'
                  : 'border border-slate-300 text-slate-600 hover:border-brand-500 hover:text-brand-500'
              }`}
            >
              {tab}
            </motion.button>
          ))}
        </motion.div>

        {/* Fund Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={staggerContainer}
            className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5"
          >
            {funds.map((fund, i) => (
              <motion.div
                key={`${activeTab}-${i}`}
                variants={fadeInUp}
                whileHover="hover"
                className="bg-white border border-slate-100 rounded-xl sm:rounded-2xl p-3 sm:p-5 cursor-default"
              >
                <motion.div variants={hoverScale} className="h-full flex flex-col">
                  {/* Top row */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div
                      className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-100 rounded-lg sm:rounded-xl flex items-center justify-center text-slate-700 font-heading font-bold text-[10px] sm:text-sm shrink-0"
                    >
                      {fund.abbr}
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading font-bold text-[11px] sm:text-sm text-slate-800 truncate">
                        {fund.name}
                      </p>
                      <p className="text-[9px] sm:text-xs text-slate-400">{fund.house}</p>
                    </div>
                  </div>

                  {/* Returns row */}
                  <div className="flex gap-1 sm:gap-2 mb-3 sm:mb-4 flex-wrap">
                    <span className="text-[9px] sm:text-xs font-bold rounded-md px-1 sm:px-2 py-0.5 sm:py-1 bg-slate-100 text-slate-700">
                      1Y: {fund.y1}
                    </span>
                    <span className="text-[9px] sm:text-xs font-bold rounded-md px-1 sm:px-2 py-0.5 sm:py-1 bg-slate-100 text-slate-700">
                      3Y: {fund.y3}
                    </span>
                    <span className="text-[9px] sm:text-xs font-bold rounded-md px-1 sm:px-2 py-0.5 sm:py-1 bg-slate-100 text-slate-700">
                      5Y: {fund.y5}
                    </span>
                  </div>

                  {/* Bottom row */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-between mt-auto">
                    <span
                      className={`text-[9px] sm:text-xs font-medium rounded-md px-1.5 sm:px-2 py-0.5 sm:py-1 w-fit ${riskColors[fund.risk]}`}
                    >
                      {fund.risk} Risk
                    </span>
                    <MotionLink
                      to={leadUrl('mutual-funds', fund.slug)}
                      variants={buttonHover}
                      whileHover="hover"
                      whileTap="tap"
                      className="text-[10px] sm:text-sm bg-brand-500 hover:bg-brand-600 text-white rounded-lg px-2 sm:px-4 py-1.5 sm:py-2 font-semibold"
                    >
                      Invest Now
                    </MotionLink>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
