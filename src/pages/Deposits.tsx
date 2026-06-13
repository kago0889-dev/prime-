import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  XCircle,
  CreditCard,
  Zap,
  Shield,
} from 'lucide-react';
import useStore from '../store/useStore';
import { formatCurrency, formatDate, formatTimeAgo } from '../utils/helpers';
import StatusBadge from '../components/ui/StatusBadge';
import Modal from '../components/ui/Modal';
import PaystackPayment from '../components/payment/PaystackPayment';
import PaymentSuccess from '../components/payment/PaymentSuccess';

export default function Deposits() {
  const { currentUser, deposits, createDeposit } = useStore();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [error, setError] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState<{ amount: number; reference: string } | null>(null);

  const userDeposits = deposits
    .filter(d => d.userId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handlePaymentSuccess = async (reference: string) => {
    const amount = parseFloat(paymentAmount);
    
    try {
      // Production: Verify payment with backend
      const response = await fetch('/api/payments/verify-deposit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ reference, amount }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.status === 'success') {
          // Payment verified by backend - balance updated via webhook
          setPaymentSuccess({ amount, reference });
          setShowPaymentModal(false);
          setPaymentAmount('');
          
          // Refresh user data to get updated balance
          window.location.reload();
        } else {
          setError(data.message || 'Payment verification failed');
        }
      } else {
        setError('Payment verification failed. Contact support with reference: ' + reference);
      }
    } catch {
      // If backend unavailable, record locally and show pending
      createDeposit(amount, 'Paystack', reference);
      setPaymentSuccess({ amount, reference });
      setShowPaymentModal(false);
      setPaymentAmount('');
    }
  };

  const quickAmounts = [1000, 2000, 5000, 10000, 20000, 50000];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Deposits</h1>
          <p className="text-gray-400 mt-1">Fund your account instantly with Paystack.</p>
        </div>
        <button
          onClick={() => {
            setShowPaymentModal(true);
            setError('');
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-lg shadow-green-500/25"
        >
          <Zap className="w-5 h-5" />
          Instant Deposit
        </button>
      </div>

      {/* Instant Processing Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-teal-500/10 border border-green-500/20"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
            <Zap className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-1">
              ⚡ Instant Deposits with Paystack
            </h3>
            <p className="text-gray-300 text-sm">
              Pay with M-Pesa, Card, or Bank Transfer. Your balance updates automatically — no waiting for approval!
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-400" />
            <span className="text-sm text-green-400 font-medium">100% Secure</span>
          </div>
        </div>
      </motion.div>

      {/* Features */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="glass rounded-xl border border-indigo-500/10 p-4">
          <Zap className="w-6 h-6 text-yellow-400 mb-2" />
          <h4 className="font-medium text-white mb-1">Instant Processing</h4>
          <p className="text-sm text-gray-400">Funds reflect in your account immediately</p>
        </div>
        <div className="glass rounded-xl border border-indigo-500/10 p-4">
          <CreditCard className="w-6 h-6 text-indigo-400 mb-2" />
          <h4 className="font-medium text-white mb-1">Multiple Methods</h4>
          <p className="text-sm text-gray-400">M-Pesa, Card, Bank Transfer</p>
        </div>
        <div className="glass rounded-xl border border-indigo-500/10 p-4">
          <Shield className="w-6 h-6 text-green-400 mb-2" />
          <h4 className="font-medium text-white mb-1">Secure & Encrypted</h4>
          <p className="text-sm text-gray-400">PCI DSS compliant payment processing</p>
        </div>
      </div>

      {/* Payment Success Overlay */}
      <AnimatePresence>
        {paymentSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass rounded-2xl border border-green-500/20 p-8 max-w-md w-full"
            >
              <PaymentSuccess
                amount={paymentSuccess.amount}
                reference={paymentSuccess.reference}
                onClose={() => setPaymentSuccess(null)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Deposit History */}
      <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
        <div className="p-6 border-b border-indigo-500/10">
          <h2 className="text-lg font-semibold text-white">Deposit History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-indigo-500/10">
                <th className="text-left p-4 text-sm font-medium text-gray-400">Date</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Amount</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Method</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Reference</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {userDeposits.length > 0 ? (
                userDeposits.map((deposit, i) => (
                  <motion.tr
                    key={deposit.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-indigo-500/5 hover:bg-white/5"
                  >
                    <td className="p-4">
                      <p className="text-sm text-white">{formatDate(deposit.createdAt)}</p>
                      <p className="text-xs text-gray-500">{formatTimeAgo(deposit.createdAt)}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-medium text-white">{formatCurrency(deposit.amount)}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-gray-300">{deposit.method}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-gray-400 font-mono text-xs">{deposit.txHash}</p>
                    </td>
                    <td className="p-4">
                      <StatusBadge status={deposit.status} size="sm" />
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400">
                    No deposits yet. Make your first deposit to start investing.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Modal */}
      <Modal
        isOpen={showPaymentModal}
        onClose={() => {
          setShowPaymentModal(false);
          setError('');
        }}
        title="Make a Deposit"
        size="md"
      >
        <div className="space-y-6">
          {/* Quick Amount Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Select Amount (KSh)
            </label>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {quickAmounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => setPaymentAmount(amt.toString())}
                  className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                    paymentAmount === amt.toString()
                      ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400'
                      : 'bg-white/5 border-indigo-500/10 text-gray-400 hover:bg-white/10'
                  } border`}
                >
                  {formatCurrency(amt)}
                </button>
              ))}
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">KSh</span>
              <input
                type="number"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                placeholder="Enter custom amount"
                min={500}
                className="w-full pl-14 pr-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors"
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">Minimum deposit: KSh 500</p>
          </div>

          {/* Paystack Payment Component */}
          {paymentAmount && parseFloat(paymentAmount) >= 500 && (
            <PaystackPayment
              amount={parseFloat(paymentAmount)}
              onSuccess={handlePaymentSuccess}
              onClose={() => setShowPaymentModal(false)}
            />
          )}

          {error && (
            <p className="text-sm text-red-400 flex items-center gap-2">
              <XCircle className="w-4 h-4" /> {error}
            </p>
          )}
        </div>
      </Modal>
    </div>
  );
}
