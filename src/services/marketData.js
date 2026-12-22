/*
  Market data used by the Stocks page and the stock lead form.
  Now: sample numbers from src/data/markets.js.
  Later: inside loadNiftyTop(), fetch from our backend (Angel One SmartAPI quote, using `token`)
  and return the same shape. Pages do not need to change.
*/
import { niftyTop10 } from '../data/markets';

let cache = niftyTop10;

export async function loadNiftyTop() {
  // Later: cache = await (await fetch('/api/market/nifty-top')).json();
  return cache;
}

export const getStock = (symbol) => cache.find((s) => s.symbol === symbol) || null;

export const dayChange = (s) => {
  const value = s.ltp - s.close;
  return { value, pct: (value / s.close) * 100 };
};
