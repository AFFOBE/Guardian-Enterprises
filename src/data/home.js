/* Home page blocks that the admin panel can edit (defaults). */

export const pricingDefault = {
  title: 'TRANSPARENT PRICING. NO HIDDEN CHARGES.',
  cards: [
    { amount: '₹0', label: 'Account Opening Charges' },
    { amount: '₹0', label: 'Advisory Fee for First Year' },
    { amount: '₹0', label: 'Commission on Mutual Fund SIPs' },
    { amount: '₹0', label: 'Demat Account Maintenance' },
  ],
};

/** Legacy section: 4 counters. `number` counts up, `suffix` is added after it. */
export const legacyDefault = [
  { number: 15, suffix: '+', label: 'Years of Trust' },
  { number: 10000, suffix: '+', label: 'Happy Investors' },
  { number: 500, suffix: '+', label: 'Authorised Partners' },
  { number: 1, suffix: ' Lakh+', label: 'App Downloads' },
];
