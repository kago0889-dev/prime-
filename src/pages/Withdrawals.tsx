import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpFromLine,
  CheckCircle,
  XCircle,
  Wallet,
  AlertTriangle,
} from 'lucide-react';
import useStore from '../store/useStore';
import { formatCurrency, formatDate, formatTimeAgo } from '../utils/helpers';
import StatusBadge from '../components/ui/StatusBadge';
import Modal from '../components/ui/Modal';
import ReferralChallenge from '../components/ui/ReferralChallenge';

const withdrawalMethods = [
  { id: 'mpesa', name: 'M-Pesa', icon: '📱' },
  { id: 'bank', name: 'Bank Transfer', icon: '🏦' },
  { id: 'bitcoin', name: 'Bitcoin', icon: '₿' },
  { id: 'usdt', name: 'USDT', icon: '₮' },
];

export default function Withdrawals() {
  const { currentUser, withdrawals, createWithdrawal } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [amount, setAmount] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const userWithdrawals = withdrawals
    .filter(w => w.userId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleWithdraw = () => {
    setError('');

    const withdrawAmount = parseFloat(amount);
    if (isNaN(withdrawAmount) || withdrawAmount < 10000) {
      setError('Minimum withdrawal amount is KSh 10,000');
      return;
    }

    if (withdrawAmount > (currentUser?.balance || 0)) {
      setError('Insufficient balance');
      return;
    }

    if (!walletAddress.trim()) {
      setError('Please enter your M-Pesa number or wallet address');
      return;
    }

    if (!selectedMethod) {
      setError('Please select a withdrawal method');
      return;
    }

    const result = createWithdrawal(withdrawAmount, withdrawalMethods.find(m => m.id === selectedMethod)?.name || '', walletAddress);
    if (result.success) {
      setSuccess(result.message);
      setShowModal(false);
      setAmount('');
      setWalletAddress('');
      setSelectedMethod(null);
    } else {
      setError(result.message);
    }
  };

  const fee = amount ? parseFloat(amount) * 0.05 : 0;
  const netAmount = amount ? parseFloat(amount) - fee : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Withdrawals</h1>
          <p className="text-gray-400 mt-1">Request withdrawals from your account.</p>
        </div>
        <button
          onClick={() => {
            setShowModal(true);
            setError('');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg shadow-indigo-500/25"
        >
          <ArrowUpFromLine className="w-4 h-4" />
          New Withdrawal
        </button>
      </div>

      {/* Referral Challenge - Show if user hasn't met requirement */}
      <ReferralChallenge variant="inline" />

      {/* Balance Card */}
      <div className="glass rounded-2xl border border-indigo-500/10 p-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-indigo-500/20 flex items-center justify-center">
            <Wallet className="w-7 h-7 text-indigo-400" />
          </div>
          <div>
            <p className="text-sm text-gray-400">Available Balance</p>
            <p className="text-2xl font-bold text-white">{formatCurrency(currentUser?.balance || 0)}</p>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3"
        >
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <p>{success}</p>
        </motion.div>
      )}

      {/* Withdrawal History */}
      <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
        <div className="p-6 border-b border-indigo-500/10">
          <h2 className="text-lg font-semibold text-white">Withdrawal History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-indigo-500/10">
                <th className="text-left p-4 text-sm font-medium text-gray-400">Date</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Amount</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Fee</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Net Amount</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Method</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {userWithdrawals.length > 0 ? (
                userWithdrawals.map((withdrawal, i) => (
                  <motion.tr
                    key={withdrawal.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-indigo-500/5 hover:bg-white/5"
                  >
                    <td className="p-4">
                      <p className="text-sm text-white">{formatDate(withdrawal.createdAt)}</p>
                      <p className="text-xs text-gray-500">{formatTimeAgo(withdrawal.createdAt)}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-medium text-white">{formatCurrency(withdrawal.amount)}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-red-400">-{formatCurrency(withdrawal.fee)}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-medium text-green-400">{formatCurrency(withdrawal.netAmount)}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-gray-300">{withdrawal.method}</p>
                    </td>
                    <td className="p-4">
                      <StatusBadge status={withdrawal.status} size="sm" />
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-400">
                    No withdrawals yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Withdrawal Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setError('');
        }}
        title="Request Withdrawal"
      >
        <div className="space-y-6">
          {/* Balance Info */}
          <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Available Balance</span>
              <span className="text-lg font-bold text-white">{formatCurrency(currentUser?.balance || 0)}</span>
            </div>
          </div>

          {/* Method Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Withdrawal Method
            </label>
            <div className="grid grid-cols-2 gap-3">
              {withdrawalMethods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`p-3 rounded-xl border transition-all duration-200 text-center ${
                    selectedMethod === method.id
                      ? 'border-indigo-500 bg-indigo-500/10'
                      : 'border-indigo-500/10 hover:border-indigo-500/30 bg-white/5'
                  }`}
                >
                  <span className="text-xl mb-1 block">{method.icon}</span>
                  <p className="text-sm font-medium text-white">{method.name}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Wallet/M-Pesa Address */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              {selectedMethod === 'mpesa' ? 'M-Pesa Number' : 'Wallet Address'}
            </label>
            <input
              type="text"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              placeholder={selectedMethod === 'mpesa' ? '+254 7XX XXX XXX' : 'Enter your wallet address'}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Withdrawal Amount (KSh)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">KSh</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Min. 10,000"
                min={10000}
                max={currentUser?.balance || 0}
                className="w-full pl-14 pr-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Minimum withdrawal: KSh 10,000</p>
          </div>

          {/* Fee Calculation */}
          {amount && !isNaN(parseFloat(amount)) && parseFloat(amount) >= 10000 && (
            <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <h4 className="font-medium text-yellow-400">Fee Breakdown</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Amount</span>
                  <span className="text-white">{formatCurrency(parseFloat(amount))}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Fee (5%)</span>
                  <span className="text-red-400">-{formatCurrency(fee)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-yellow-500/20">
                  <span className="text-white font-medium">You'll Receive</span>
                  <span className="text-green-400 font-medium">{formatCurrency(netAmount)}</span>
                </div>
              </div>
            </div>
          )}

          {error && (
            <p className="text-sm text-red-400 flex items-center gap-2">
              <XCircle className="w-4 h-4" /> {error}
            </p>
          )}

          <button
            onClick={handleWithdraw}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg shadow-indigo-500/25"
          >
            Submit Withdrawal Request
          </button>
        </div>
      </Modal>
    </div>
  );
}
