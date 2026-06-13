// ===========================================
// Paystack Configuration
// ===========================================

// These should be loaded from environment variables in production
export const PAYSTACK_CONFIG = {
  // Replace with your actual Paystack public key
  publicKey: 'pk_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  
  // Supported banks for bank transfer
  supportedBanks: [
    { id: 'KCB', name: 'KCB Bank', code: '01' },
    { id: 'EQUITY', name: 'Equity Bank', code: '68' },
    { id: 'SCB', name: 'Standard Chartered', code: '02' },
    { id: 'DTB', name: 'Diamond Trust Bank', code: '63' },
    { id: 'ABSA', name: 'ABSA Bank Kenya', code: '03' },
    { id: 'COOP', name: 'Co-operative Bank', code: '11' },
    { id: 'NCBA', name: 'NCBA Bank', code: '07' },
  ],

  // M-Pesa configuration - Replace with actual values
  mpesa: {
    businessShortCode: '174379',
    passkey: 'YOUR_MPESA_PASSKEY',
    callbackUrl: 'https://api.primereturns.co.ke/api/payments/mpesa/callback',
  },

  // Currency
  currency: 'KES',
  
  // Transaction fees
  fees: {
    card: 2.5, // 2.5%
    bank: 0,   // Free
    mpesa: 0,  // Free
  },
};

// Paystack inline script loader
export const loadPaystackScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (document.querySelector('script[src="https://js.paystack.co/v2/inline.js"]')) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v2/inline.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};
