/* Funds on the home page "Top performing mutual funds" section. SAMPLE returns. */
export const homeFunds = {
  Equity: [
    { abbr: 'QU', slug: 'home-quant-small-cap-fund', name: 'Quant Small Cap Fund', house: 'Quant MF', amc: 'quant-mf', y1: '+38%', y3: '+32%', y5: '+29%', risk: 'High' },
    { abbr: 'MA', slug: 'home-mirae-asset-large-cap', name: 'Mirae Asset Large Cap', house: 'Mirae Asset', amc: 'mirae-mf', y1: '+18%', y3: '+16%', y5: '+17%', risk: 'Moderate' },
    { abbr: 'PP', slug: 'home-parag-parikh-flexi-cap', name: 'Parag Parikh Flexi Cap', house: 'PPFAS', amc: 'ppfas-mf', y1: '+22%', y3: '+20%', y5: '+21%', risk: 'Moderate' },
    { abbr: 'HD', slug: 'home-hdfc-mid-cap-opp', name: 'HDFC Mid-Cap Opp', house: 'HDFC MF', amc: 'hdfc-mf', y1: '+28%', y3: '+24%', y5: '+22%', risk: 'High' },
    { abbr: 'SB', slug: 'home-sbi-bluechip-fund', name: 'SBI Bluechip Fund', house: 'SBI MF', amc: 'sbi-mf', y1: '+17%', y3: '+15%', y5: '+15%', risk: 'Low' },
    { abbr: 'AX', slug: 'home-axis-long-term-equity', name: 'Axis Long Term Equity', house: 'Axis MF', amc: 'axis-mf', y1: '+19%', y3: '+17%', y5: '+18%', risk: 'Moderate' },
  ],
  Debt: [
    { abbr: 'HB', slug: 'home-hdfc-bond-fund', name: 'HDFC Bond Fund', house: 'HDFC MF', amc: 'hdfc-mf', y1: '+8%', y3: '+7%', y5: '+7.5%', risk: 'Low' },
    { abbr: 'IG', slug: 'home-icici-gilt-fund', name: 'ICICI Gilt Fund', house: 'ICICI Pru', amc: 'icici-mf', y1: '+9%', y3: '+8%', y5: '+8%', risk: 'Low' },
    { abbr: 'AD', slug: 'home-axis-dynamic-bond', name: 'Axis Dynamic Bond', house: 'Axis MF', amc: 'axis-mf', y1: '+7.5%', y3: '+7%', y5: '+7.2%', risk: 'Low' },
    { abbr: 'SU', slug: 'home-sbi-magnum-ust', name: 'SBI Magnum UST', house: 'SBI MF', amc: 'sbi-mf', y1: '+6.5%', y3: '+6%', y5: '+6.5%', risk: 'Low' },
    { abbr: 'KS', slug: 'home-kotak-savings-fund', name: 'Kotak Savings Fund', house: 'Kotak MF', amc: 'kotak-mf', y1: '+6%', y3: '+5.8%', y5: '+6%', risk: 'Low' },
    { abbr: 'AF', slug: 'home-aditya-birla-float', name: 'Aditya Birla Float', house: 'ABSL', amc: 'absl-mf', y1: '+6.8%', y3: '+6.5%', y5: '+6.7%', risk: 'Low' },
  ],
  Hybrid: [
    { abbr: 'IB', slug: 'home-icici-balanced-adv', name: 'ICICI Balanced Adv', house: 'ICICI Pru', amc: 'icici-mf', y1: '+14%', y3: '+13%', y5: '+14%', risk: 'Moderate' },
    { abbr: 'HH', slug: 'home-hdfc-hybrid-equity', name: 'HDFC Hybrid Equity', house: 'HDFC MF', amc: 'hdfc-mf', y1: '+15%', y3: '+12%', y5: '+13%', risk: 'Moderate' },
    { abbr: 'SA', slug: 'home-sbi-equity-hybrid', name: 'SBI Equity Hybrid', house: 'SBI MF', amc: 'sbi-mf', y1: '+13%', y3: '+12%', y5: '+12.5%', risk: 'Moderate' },
    { abbr: 'KH', slug: 'home-kotak-equity-hybrid', name: 'Kotak Equity Hybrid', house: 'Kotak MF', amc: 'kotak-mf', y1: '+12%', y3: '+11%', y5: '+12%', risk: 'Moderate' },
    { abbr: 'CA', slug: 'home-canara-robeco-eq-hyb', name: 'Canara Robeco Eq Hyb', house: 'Canara Rob', amc: 'canara-mf', y1: '+14.5%', y3: '+13%', y5: '+13.5%', risk: 'Moderate' },
    { abbr: 'MS', slug: 'home-mirae-asset-hybrid', name: 'Mirae Asset Hybrid', house: 'Mirae Asset', amc: 'mirae-mf', y1: '+13%', y3: '+12%', y5: '+12.5%', risk: 'Moderate' },
  ],
  ELSS: [
    { abbr: 'QE', slug: 'home-quant-elss-tax-saver', name: 'Quant ELSS Tax Saver', house: 'Quant MF', amc: 'quant-mf', y1: '+30%', y3: '+28%', y5: '+26%', risk: 'High' },
    { abbr: 'ME', slug: 'home-mirae-asset-elss', name: 'Mirae Asset ELSS', house: 'Mirae Asset', amc: 'mirae-mf', y1: '+20%', y3: '+18%', y5: '+19%', risk: 'Moderate' },
    { abbr: 'AE', slug: 'home-axis-elss-tax-saver', name: 'Axis ELSS Tax Saver', house: 'Axis MF', amc: 'axis-mf', y1: '+16%', y3: '+14%', y5: '+15%', risk: 'Moderate' },
    { abbr: 'SE', slug: 'home-sbi-long-term-equity', name: 'SBI Long Term Equity', house: 'SBI MF', amc: 'sbi-mf', y1: '+18%', y3: '+16%', y5: '+17%', risk: 'Moderate' },
    { abbr: 'DE', slug: 'home-dsp-elss-tax-saver', name: 'DSP ELSS Tax Saver', house: 'DSP MF', amc: 'dsp-mf', y1: '+17%', y3: '+15%', y5: '+16%', risk: 'Moderate' },
    { abbr: 'KE', slug: 'home-kotak-elss-tax-saver', name: 'Kotak ELSS Tax Saver', house: 'Kotak MF', amc: 'kotak-mf', y1: '+15%', y3: '+14%', y5: '+15%', risk: 'Moderate' },
  ],
};

export const getHomeFund = (slug) => Object.values(homeFunds).flat().find((f) => f.slug === slug);
