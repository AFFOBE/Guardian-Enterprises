/*
  Insurance partners & categories — as shared by the client.
  This file is the single source of truth for the Insurance menu, category pages and partner pages.
  Shape is kept flat & JSON-like so it can later be served from admin.guardian-enterprises.

  Each insurer:  id (also its logo file name), name, kind, color (fallback badge), stats (indicative), applyUrl (future deep link)
  Each category: slug, label, providers (ordered list of insurer ids)
*/
import { TbHeartHandshake, TbUmbrella, TbHeartbeat, TbFlame, TbCar, TbBuildingFactory2 } from 'react-icons/tb';

export const insurers = {
  // Life
  'hdfc-life': { name: 'HDFC Life', kind: 'life', color: '#E31E24', stats: { csr: '99.5%', since: '2000' } },
  'icici-prudential': { name: 'ICICI Prudential Life', kind: 'life', color: '#B02A30', stats: { csr: '99.2%', since: '2000' } },
  'axis-max-life': { name: 'Axis Max Life', kind: 'life', color: '#97144D', stats: { csr: '99.6%', since: '2000' } },
  'tata-aia': { name: 'Tata AIA Life', kind: 'life', color: '#1C4F9C', stats: { csr: '99.1%', since: '2001' } },
  'pnb-metlife': { name: 'PNB MetLife', kind: 'life', color: '#0090DA', stats: { csr: '99.1%', since: '2001' } },
  'kotak-life': { name: 'Kotak Life', kind: 'life', color: '#ED1C24', stats: { csr: '98.3%', since: '2001' } },
  // Health & general
  'hdfc-ergo': { name: 'HDFC ERGO', kind: 'general', color: '#E31E24', stats: { hospitals: '13,000+', garages: '8,000+', since: '2002' } },
  'care-health': { name: 'Care Health', kind: 'health', color: '#FFD200', stats: { hospitals: '22,900+', since: '2012' } },
  'niva-bupa': { name: 'Niva Bupa', kind: 'health', color: '#0A66C2', stats: { hospitals: '10,000+', since: '2008' } },
  'icici-lombard': { name: 'ICICI Lombard', kind: 'general', color: '#B02A30', stats: { hospitals: '10,000+', garages: '5,900+', since: '2001' } },
  'manipal-cigna': { name: 'ManipalCigna Health', kind: 'health', color: '#E87722', stats: { hospitals: '8,700+', since: '2014' } },
  'indusind-general': { name: 'IndusInd General (Reliance)', kind: 'general', color: '#8B1D2C', stats: { hospitals: '10,000+', garages: '8,200+', since: '2000' } },
  'go-digit': { name: 'Go Digit', kind: 'general', color: '#111111', stats: { hospitals: '16,400+', garages: '9,000+', since: '2017' } },
};

const lifeOrder = ['hdfc-life', 'icici-prudential', 'axis-max-life', 'tata-aia', 'pnb-metlife', 'kotak-life'];

export const insuranceCategories = [
  { slug: 'life', label: 'Life Insurance', short: 'Life', desc: 'Savings, ULIP & guaranteed plans', icon: TbHeartHandshake, providers: lifeOrder },
  { slug: 'term', label: 'Term Insurance', short: 'Term', desc: '₹1 Cr cover from ₹490/month', icon: TbUmbrella, providers: lifeOrder },
  { slug: 'health', label: 'Health Insurance', short: 'Health', desc: 'Cashless at 10,000+ hospitals', icon: TbHeartbeat, providers: ['hdfc-ergo', 'care-health', 'niva-bupa', 'icici-lombard', 'manipal-cigna', 'indusind-general'] },
  { slug: 'fire', label: 'Fire Insurance', short: 'Fire', desc: 'Protect property, stock & assets', icon: TbFlame, providers: ['icici-lombard', 'indusind-general', 'go-digit'] },
  { slug: 'motor', label: 'Motor Insurance (Car / Bike)', short: 'Motor', desc: 'Car & bike cover in 2 minutes', icon: TbCar, providers: ['go-digit', 'icici-lombard', 'indusind-general', 'hdfc-ergo'] },
  { slug: 'home-factory', label: 'Home / Factory Insurance', short: 'Home / Factory', desc: 'Home, plant, machinery & stock', icon: TbBuildingFactory2, providers: ['indusind-general', 'go-digit', 'icici-lombard'] },
];

export const getCategory = (slug) => insuranceCategories.find((c) => c.slug === slug);
export const getInsurer = (id) => (insurers[id] ? { id, ...insurers[id] } : null);
export const categoryProviders = (slug) => (getCategory(slug)?.providers || []).map(getInsurer);
export const allInsurerIds = [...new Set(insuranceCategories.flatMap((c) => c.providers))];

/** Plans offered per category (indicative; to be managed from admin later). */
export const categoryPlans = {
  life: [
    { name: 'Guaranteed Savings Plan', type: 'Savings', cover: '₹25 L', premium: 'from ₹5,000/mo' },
    { name: 'Market-linked ULIP', type: 'ULIP', cover: '₹12 L', premium: 'from ₹2,500/mo' },
    { name: 'Child Education Plan', type: 'Child', cover: '₹20 L', premium: 'from ₹3,000/mo' },
    { name: 'Retirement & Pension Plan', type: 'Annuity', cover: 'Lifelong income', premium: 'from ₹10,000/mo' },
  ],
  term: [
    { name: 'Pure Term Plan', type: 'Term', cover: '₹1 Cr', premium: 'from ₹490/mo' },
    { name: 'Term with Return of Premium', type: 'TROP', cover: '₹1 Cr', premium: 'from ₹1,150/mo' },
    { name: 'Term + Critical Illness', type: 'Term + CI', cover: '₹1 Cr + ₹25 L', premium: 'from ₹780/mo' },
    { name: 'Women\'s Term Plan', type: 'Term', cover: '₹1 Cr', premium: 'from ₹420/mo' },
  ],
  health: [
    { name: 'Individual Health Plan', type: 'Individual', cover: '₹5 L – ₹1 Cr', premium: 'from ₹550/mo' },
    { name: 'Family Floater Plan', type: 'Family', cover: '₹10 L', premium: 'from ₹1,200/mo' },
    { name: 'Senior Citizen Plan', type: 'Parents', cover: '₹5 L', premium: 'from ₹1,800/mo' },
    { name: 'Super Top-up', type: 'Top-up', cover: '₹50 L', premium: 'from ₹250/mo' },
  ],
  fire: [
    { name: 'Standard Fire & Special Perils', type: 'SFSP', cover: 'As per asset value', premium: 'Get quote' },
    { name: 'Shop & Office Package', type: 'SME', cover: '₹10 L – ₹5 Cr', premium: 'from ₹2,500/yr' },
    { name: 'Stock / Inventory Cover', type: 'Floater', cover: 'Declared value', premium: 'Get quote' },
    { name: 'Earthquake & Flood Add-on', type: 'Add-on', cover: 'With base policy', premium: 'Get quote' },
  ],
  motor: [
    { name: 'Comprehensive Car Insurance', type: 'Car', cover: 'Own damage + TP', premium: 'from ₹2,094/yr' },
    { name: 'Third-party Car Insurance', type: 'Car', cover: 'Mandatory TP', premium: 'from ₹2,094/yr' },
    { name: 'Two-wheeler Insurance', type: 'Bike', cover: 'Comprehensive / TP', premium: 'from ₹538/yr' },
    { name: 'Zero Depreciation Add-on', type: 'Add-on', cover: 'Full parts claim', premium: 'Get quote' },
  ],
  'home-factory': [
    { name: 'Home Insurance', type: 'Home', cover: 'Structure + contents', premium: 'from ₹1,500/yr' },
    { name: 'Factory Package Policy', type: 'Factory', cover: 'Plant, stock & building', premium: 'Get quote' },
    { name: 'Machinery Breakdown', type: 'Engineering', cover: 'Repair / replacement', premium: 'Get quote' },
    { name: 'Burglary & Workmen Compensation', type: 'Liability', cover: 'As required', premium: 'Get quote' },
  ],
};
