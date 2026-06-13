import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  Plus,
  Minus,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Shield,
} from 'lucide-react';
import useStore, { User } from '../../store/useStore';
import { formatCurrency } from '../../utils/helpers';
import Modal from '../ui/Modal';

interface BalanceManagerProps {
  user: User;
  onClose: () => void;
}

export default function BalanceManager({ user, onClose }: BalanceManagerProps) {
  const { addNotification, users } = useStore();
  const [action, setAction] = useState<'credit' | 'debit'>('credit');
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleAdjustment = () => {
    setError('');
    const adjustmentAmount = parseFloat(amount);
    
    if (isNaN(adjustmentAmount) || adjustmentAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (!reason.trim()) {
      setError('Please provide a reason for this adjustment');
      return;
    }

    if (action === 'debit' && adjustmentAmount > user.balance) {
      setError('Insufficient balance for this debit');
      return;
    }

    const newBalance = action === 'credit' 
      ? user.balance + adjustmentAmount 
      : user.balance - adjustmentAmount;

    // Update user balance
    const targetUser = users.find(u => u.id === user.id);
    if (targetUser) {
      // Create audit log entry
      const auditLog = {
        id: Date.now().toString(),
        action: `balance_${action}`,
        userId: user.id,
        adminId: 'admin-001',
        oldBalance: user.balance,
        newBalance: newBalance,
        amount: adjustmentAmount,
        reason: reason,
        timestamp: new Date().toISOString(),
      };

      // Store audit log
      const existingLogs = JSON.parse(localStorage.getItem('prime-returns-audit-logs') || '[]');
      existingLogs.push(auditLog);
      localStorage.setItem('prime-returns-audit-logs', JSON.stringify(existingLogs));

      // Update user balance in store
      useStore.setState(state => ({
        users: state.users.map(u => 
          u.id === user.id ? { ...u, balance: newBalance } : u
        ),
        currentUser: state.currentUser?.id === user.id 
          ? { ...state.currentUser, balance: newBalance }
          : state.currentUser,
        transactions: [
          ...state.transactions,
          {
            id: Date.now().toString() + Math.random(),
            userId: user.id,
            type: 'deposit' as const,
            amount: action === 'credit' ? adjustmentAmount : -adjustmentAmount,
            description: `Admin ${action}: ${reason}`,
            status: 'completed' as const,
            createdAt: new Date().toISOString(),
          },
        ],
      }));

      // Send notification
      addNotification(
        user.id,
        `Balance ${action === 'credit' ? 'Credited' : 'Debited'}`,
        `Your account has been ${action === 'credit' ? 'credited' : 'debited'} with ${formatCurrency(adjustmentAmount)}. Reason: ${reason}`,
        'system'
      );

      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Balance Adjustment" size="md">
      <div className="space-y-6">
        {/* User Info */}
        <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
              <span className="text-indigo-400 font-bold">{user.name.charAt(0)}</span>
            </div>
            <div>
              <p className="font-medium text-white">{user.name}</p>
              <p className="text-sm text-gray-400">{user.email}</p>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-indigo-500/20">
            <p className="text-sm text-gray-400">Current Balance</p>
            <p className="text-2xl font-bold text-white">{formatCurrency(user.balance)}</p>
          </div>
        </div>

        {/* Security Warning */}
        <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-yellow-400">Super Admin Action</p>
            <p className="text-xs text-gray-400 mt-1">
              This action will be logged in the audit trail. All balance adjustments are permanent and traceable.
            </p>
          </div>
        </div>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 rounded-xl bg-green-500/10 border border-green-500/20 text-center"
          >
            <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
            <p className="text-lg font-medium text-white">Balance Updated Successfully</p>
            <p className="text-sm text-gray-400 mt-1">
              New Balance: {formatCurrency(action === 'credit' ? user.balance + parseFloat(amount) : user.balance - parseFloat(amount))}
            </p>
          </motion.div>
        ) : (
          <>
            {/* Action Type */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Action Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setAction('credit')}
                  className={`p-4 rounded-xl border transition-all ${
                    action === 'credit'
                      ? 'border-green-500 bg-green-500/10'
                      : 'border-indigo-500/10 bg-white/5 hover:border-indigo-500/30'
                  }`}
                >
                  <Plus className={`w-6 h-6 mx-auto mb-2 ${action === 'credit' ? 'text-green-400' : 'text-gray-400'}`} />
                  <p className={`text-sm font-medium ${action === 'credit' ? 'text-green-400' : 'text-gray-400'}`}>
                    Credit (Add)
                  </p>
                </button>
                <button
                  onClick={() => setAction('debit')}
                  className={`p-4 rounded-xl border transition-all ${
                    action === 'debit'
                      ? 'border-red-500 bg-red-500/10'
                      : 'border-indigo-500/10 bg-white/5 hover:border-indigo-500/30'
                  }`}
                >
                  <Minus className={`w-6 h-6 mx-auto mb-2 ${action === 'debit' ? 'text-red-400' : 'text-gray-400'}`} />
                  <p className={`text-sm font-medium ${action === 'debit' ? 'text-red-400' : 'text-gray-400'}`}>
                    Debit (Remove)
                  </p>
                </button>
              </div>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Amount</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors"
                />
              </div>
            </div>

            {/* Reason */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Reason (Required)</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Provide a detailed reason for this adjustment..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors resize-none"
              />
            </div>

            {/* Preview */}
            {amount && parseFloat(amount) > 0 && (
              <div className="p-4 rounded-xl bg-white/5 border border-indigo-500/10">
                <p className="text-sm text-gray-400 mb-2">Transaction Preview</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-400">Current Balance</span>
                    <span className="text-sm text-white">{formatCurrency(user.balance)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-400">{action === 'credit' ? 'Credit' : 'Debit'}</span>
                    <span className={`text-sm ${action === 'credit' ? 'text-green-400' : 'text-red-400'}`}>
                      {action === 'credit' ? '+' : '-'}{formatCurrency(parseFloat(amount))}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-indigo-500/10">
                    <span className="text-sm font-medium text-white">New Balance</span>
                    <span className="text-sm font-bold text-white">
                      {formatCurrency(
                        action === 'credit' 
                          ? user.balance + parseFloat(amount) 
                          : user.balance - parseFloat(amount)
                      )}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <p className="text-sm text-red-400 flex items-center gap-2">
                <XCircle className="w-4 h-4" /> {error}
              </p>
            )}

            {/* Confirm */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={confirm}
                onChange={(e) => setConfirm(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-gray-600 bg-white/5 text-indigo-500 focus:ring-indigo-500"
              />
              <span className="text-sm text-gray-400">
                I confirm this action and understand it will be permanently logged in the audit trail.
              </span>
            </div>

            <button
              onClick={handleAdjustment}
              disabled={!confirm || !amount || !reason}
              className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
                action === 'credit'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700'
                  : 'bg-gradient-to-r from-red-500 to-rose-600 text-white hover:from-red-600 hover:to-rose-700'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Shield className="w-5 h-5" />
                {action === 'credit' ? 'Credit Balance' : 'Debit Balance'}
              </div>
            </button>
          </>
        )}
      </div>
    </Modal>
  );
}
