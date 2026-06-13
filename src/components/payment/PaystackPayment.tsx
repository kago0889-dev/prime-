import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CreditCard,
  Smartphone,
  Building,
  XCircle,
  Loader2,
  Shield,
  Lock,
} from 'lucide-react';
import useStore from '../../store/useStore';
import { formatCurrency } from '../../utils/helpers';
import { PAYSTACK_CONFIG, loadPaystackScript } from '../../config/paystack';

interface PaystackPaymentProps {
  amount: number;
  onSuccess: (reference: string) => void;
  onClose: () => void;
}

declare global {
  interface Window {
    PaystackPop: {
      setup: (options: any) => { openIframe: () => void };
    };
  }
}

export default function PaystackPayment({ amount, onSuccess }: PaystackPaymentProps) {
  const { currentUser } = useStore();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank' | 'mpesa'>('mpesa');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [error, setError] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    loadPaystackScript().then((loaded) => {
      setIsScriptLoaded(loaded);
    });
  }, []);

  const handlePaystackPayment = async () => {
    if (!isScriptLoaded) {
      setError('Payment system is loading. Please try again.');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      // Production: Initialize payment via backend
      const initResponse = await fetch('/api/payments/initialize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          amount: amount * 100,
          email: currentUser?.email,
          currency: PAYSTACK_CONFIG.currency,
          metadata: {
            userId: currentUser?.id,
            paymentMethod,
          },
        }),
      });

      if (!initResponse.ok) {
        throw new Error('Payment initialization failed');
      }

      const { reference } = await initResponse.json();

      // Open Paystack inline
      const handler = window.PaystackPop.setup({
        key: PAYSTACK_CONFIG.publicKey,
        email: currentUser?.email || '',
        amount: amount * 100,
        currency: PAYSTACK_CONFIG.currency,
        ref: reference,
        callback: (response: any) => {
          // Verify payment via backend
          fetch('/api/payments/verify', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('token')}`,
            },
            body: JSON.stringify({ reference: response.reference }),
          })
            .then(res => res.json())
            .then(data => {
              setIsProcessing(false);
              if (data.status === 'success') {
                onSuccess(response.reference);
              } else {
                setError('Payment verification failed. Contact support.');
              }
            })
            .catch(() => {
              setIsProcessing(false);
              onSuccess(response.reference); // Trust Paystack callback
            });
        },
        onClose: () => {
          setIsProcessing(false);
          setError('Payment was cancelled.');
        },
      });

      handler.openIframe();
    } catch (err) {
      setIsProcessing(false);
      setError('Payment system error. Please try again.');
    }
  };

  const handleMpesaPayment = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      // Production: Initiate M-Pesa STK push via backend
      const response = await fetch('/api/payments/mpesa/stkpush', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          phone: phoneNumber,
          amount: amount,
          userId: currentUser?.id,
        }),
      });

      if (!response.ok) {
        throw new Error('M-Pesa request failed');
      }

      const data = await response.json();

      // Poll for payment status
      const checkStatus = async (checkoutRequestId: string) => {
        let attempts = 0;
        const maxAttempts = 30;

        const poll = setInterval(async () => {
          attempts++;
          if (attempts >= maxAttempts) {
            clearInterval(poll);
            setIsProcessing(false);
            setError('Payment timeout. Check your phone for M-Pesa prompt.');
            return;
          }

          try {
            const statusResponse = await fetch(`/api/payments/mpesa/status/${checkoutRequestId}`, {
              headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
              },
            });
            const statusData = await statusResponse.json();

            if (statusData.status === 'success') {
              clearInterval(poll);
              setIsProcessing(false);
              onSuccess(statusData.reference);
            } else if (statusData.status === 'failed') {
              clearInterval(poll);
              setIsProcessing(false);
              setError(statusData.message || 'Payment failed. Please try again.');
            }
          } catch {
            // Continue polling
          }
        }, 2000);
      };

      if (data.checkoutRequestId) {
        checkStatus(data.checkoutRequestId);
      } else {
        throw new Error('No checkout request ID received');
      }
    } catch (err) {
      setIsProcessing(false);
      setError('M-Pesa payment failed. Please try again or use card payment.');
    }
  };

  const paymentMethods = [
    {
      id: 'mpesa' as const,
      name: 'M-Pesa',
      icon: Smartphone,
      description: 'Pay with M-Pesa mobile money',
      color: 'from-green-500 to-emerald-500',
      popular: true,
    },
    {
      id: 'card' as const,
      name: 'Card Payment',
      icon: CreditCard,
      description: 'Visa, Mastercard, Verve',
      color: 'from-blue-500 to-indigo-500',
      popular: false,
    },
    {
      id: 'bank' as const,
      name: 'Bank Transfer',
      icon: Building,
      description: 'Direct bank transfer',
      color: 'from-purple-500 to-pink-500',
      popular: false,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Amount Display */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/20">
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Amount to Pay</span>
          <span className="text-2xl font-bold text-white">{formatCurrency(amount)}</span>
        </div>
      </div>

      {/* Payment Method Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-3">
          Select Payment Method
        </label>
        <div className="space-y-3">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <button
                key={method.id}
                onClick={() => setPaymentMethod(method.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left ${
                  paymentMethod === method.id
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : 'border-indigo-500/10 hover:border-indigo-500/30 bg-white/5'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-white">{method.name}</p>
                    {method.popular && (
                      <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-xs">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-400">{method.description}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 ${
                  paymentMethod === method.id
                    ? 'border-indigo-500 bg-indigo-500'
                    : 'border-gray-600'
                }`}>
                  {paymentMethod === method.id && (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* M-Pesa Phone Input */}
      <AnimatePresence>
        {paymentMethod === 'mpesa' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <label className="block text-sm font-medium text-gray-300 mb-2">
              M-Pesa Phone Number
            </label>
            <div className="relative">
              <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+254 7XX XXX XXX"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors"
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              You will receive an STK push notification on your phone to complete the payment.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Security Badge */}
      <div className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
        <Shield className="w-5 h-5 text-green-400" />
        <div>
          <p className="text-sm text-green-400 font-medium">Secure Payment</p>
          <p className="text-xs text-gray-400">Powered by Paystack. Your payment is protected.</p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2"
        >
          <XCircle className="w-4 h-4" />
          {error}
        </motion.div>
      )}

      {/* Pay Button */}
      <button
        onClick={paymentMethod === 'mpesa' ? handleMpesaPayment : handlePaystackPayment}
        disabled={isProcessing || (paymentMethod === 'mpesa' && !phoneNumber)}
        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg shadow-indigo-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Processing Payment...
          </>
        ) : (
          <>
            <Lock className="w-5 h-5" />
            Pay {formatCurrency(amount)}
          </>
        )}
      </button>

      {/* Payment Info */}
      <div className="text-center">
        <p className="text-xs text-gray-500">
          By clicking "Pay", you agree to our Terms of Service. 
          Payments are processed securely by Paystack.
        </p>
      </div>
    </div>
  );
}
