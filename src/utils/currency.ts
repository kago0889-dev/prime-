// ===========================================
// Prime Returns Currency Configuration
// All monetary values in KES (Kenyan Shilling)
// ===========================================

export const CURRENCY = {
  code: 'KES',
  symbol: 'KSh',
  name: 'Kenyan Shilling',
  locale: 'en-KE',
};

export const formatKES = (amount: number): string => {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: 'currency',
    currency: CURRENCY.code,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatKESDetailed = (amount: number): string => {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: 'currency',
    currency: CURRENCY.code,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const parseKES = (value: string): number => {
  return parseFloat(value.replace(/[^0-9.-]+/g, ''));
};

// Investment Plans in KES
export const INVESTMENT_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    minAmount: 1000,
    roi: 2.5,
    duration: 30,
    description: 'Perfect for beginners. Start your investment journey with minimal risk.',
    color: 'from-blue-500 to-cyan-500',
    icon: '🚀',
  },
  {
    id: 'silver',
    name: 'Silver',
    minAmount: 5000,
    roi: 3,
    duration: 30,
    description: 'Steady growth plan for consistent investors seeking reliable returns.',
    color: 'from-slate-400 to-slate-300',
    icon: '🥈',
  },
  {
    id: 'gold',
    name: 'Gold',
    minAmount: 20000,
    roi: 5,
    duration: 30,
    description: 'Premium plan for serious investors. Higher returns with proven strategies.',
    color: 'from-yellow-500 to-amber-500',
    icon: '🥇',
  },
  {
    id: 'platinum',
    name: 'Platinum',
    minAmount: 50000,
    roi: 7,
    duration: 30,
    description: 'Elite investment tier. Maximum returns for high-value investors.',
    color: 'from-purple-500 to-indigo-500',
    icon: '💎',
  },
];

// Platform Limits in KES
export const LIMITS = {
  MIN_DEPOSIT: 500,
  MIN_WITHDRAWAL: 10000,
  WITHDRAWAL_FEE_PERCENTAGE: 5,
  MIN_REFERRALS_FOR_WITHDRAWAL: 1,
};
