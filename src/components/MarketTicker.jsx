import { TbTriangleFilled, TbTriangleInvertedFilled } from 'react-icons/tb';

// Indicative values for display; connect to a market-data feed for live prices.
const items = [
  ['NIFTY 50', '24,768.30', '+206.45', '+0.84%', true],
  ['SENSEX', '81,765.86', '+640.15', '+0.79%', true],
  ['BANK NIFTY', '53,412.70', '+487.20', '+0.92%', true],
  ['NIFTY IT', '43,120.15', '-156.30', '-0.36%', false],
  ['NIFTY MIDCAP 100', '57,233.40', '+512.85', '+0.90%', true],
  ['INDIA VIX', '13.42', '-0.38', '-2.75%', false],
  ['GOLD', '76,842', '+366', '+0.48%', true],
  ['USD/INR', '84.91', '+0.05', '+0.06%', true],
  ['CRUDE OIL', '5,912', '-44', '-0.74%', false],
];

export default function MarketTicker() {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-b border-slate-200 bg-white">
      <div className="flex w-max animate-ticker">
        {row.map(([n, v, c, p, up], i) => (
          <div key={i} className="flex items-center gap-2 whitespace-nowrap border-r border-slate-100 px-5 py-2 text-[12.5px]">
            <span className="font-semibold text-slate-700">{n}</span>
            <span className="font-medium text-slate-900">{v}</span>
            <span className={`flex items-center gap-1 font-medium ${up ? 'text-emerald-600' : 'text-rose-500'}`}>
              {up ? <TbTriangleFilled size={8} /> : <TbTriangleInvertedFilled size={8} />}
              {c} ({p})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
