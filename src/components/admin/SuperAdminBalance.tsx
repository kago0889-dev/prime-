import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Crown,
  Wallet,
  Plus,
  Minus,
  Edit3,
  Shield,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Lock,
  Eye,
  EyeOff,
  History,
  Zap,
} from 'lucide-react';
import useStore from '../../store/useStore';
import { formatCurrency } from '../../utils/helpers';

export default function SuperAdminBalance() {
  const { currentUser, addNotification } = useStore();
  const [action, setAction] = useState<'credit' | 'debit' | 'set'>('credit');
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [confirmStep, setConfirmStep] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [auditLogs, setAuditLogs] = useState<any[]>(() => {
    return JSON.parse(localStorage.getItem('prime-returns-audit-logs') || '[]');
  });

  if (!currentUser || currentUser.email !== 'dantonkago254@gmail.com') {
    return null;
  }

  const handleBalanceChange = () => {
    setError('');

    // Verify admin password
    const storedPasswords = JSON.parse(localStorage.getItem('prime-returns-passwords') || '{}');
    if (storedPasswords['dantonkago254@gmail.com'] !== 'admin123' && adminPassword !== 'admin123') {
      setError('Invalid admin password. Please verify your identity.');
      return;
    }

    const changeAmount = parseFloat(amount);
    if (isNaN(changeAmount) || changeAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (!reason.trim()) {
      setError('Please provide a reason for this adjustment');
      return;
    }

    let newBalance = currentUser.balance;

    switch (action) {
      case 'credit':
        newBalance = currentUser.balance + changeAmount;
        break;
      case 'debit':
        if (changeAmount > currentUser.balance) {
          setError('Insufficient balance for debit');
          return;
        }
        newBalance = currentUser.balance - changeAmount;
        break;
      case 'set':
        newBalance = changeAmount;
        break;
    }

    // Create audit log
    const auditEntry = {
      id: Date.now().toString(),
      action: `admin_self_${action}`,
      userId: currentUser.id,
      adminId: currentUser.id,
      oldBalance: currentUser.balance,
      newBalance: newBalance,
      amount: changeAmount,
      reason: reason,
      timestamp: new Date().toISOString(),
      type: 'super_admin_balance_change',
    };

    // Update audit logs
    const updatedLogs = [auditEntry, ...auditLogs];
    setAuditLogs(updatedLogs);
    localStorage.setItem('prime-returns-audit-logs', JSON.stringify(updatedLogs));

    // Update balance in store
    useStore.setState(state => ({
      currentUser: state.currentUser ? {
        ...state.currentUser,
        balance: newBalance,
        totalDeposited: action === 'credit' 
          ? state.currentUser.totalDeposited + changeAmount 
          : state.currentUser.totalDeposited,
      } : null,
      users: state.users.map(u => 
        u.id === currentUser.id 
          ? { 
              ...u, 
              balance: newBalance,
              totalDeposited: action === 'credit' 
                ? u.totalDeposited + changeAmount 
                : u.totalDeposited,
            }
          : u
      ),
      transactions: [
        ...state.transactions,
        {
          id: Date.now().toString() + Math.random(),
          userId: currentUser.id,
          type: 'deposit' as const,
          amount: action === 'debit' ? -changeAmount : changeAmount,
          description: `Super Admin ${action}: ${reason}`,
          status: 'completed' as const,
          createdAt: new Date().toISOString(),
        },
      ],
    }));

    // Add notification
    addNotification(
      currentUser.id,
      `Balance ${action === 'credit' ? 'Credited' : action === 'debit' ? 'Debited' : 'Updated'}`,
      `Your balance has been ${action === 'set' ? 'set to' : action === 'credit' ? 'credited with' : 'debited by'} ${formatCurrency(changeAmount)}. Reason: ${reason}`,
      'system'
    );

    setSuccess(true);
    setConfirmStep(false);
    setAmount('');
    setReason('');
    setAdminPassword('');

    setTimeout(() => setSuccess(false), 3000);
  };

  const presets = [
    { label: 'KSh 1,000', value: 1000 },
    { label: 'KSh 5,000', value: 5000 },
    { label: 'KSh 10,000', value: 10000 },
    { label: 'KSh 50,000', value: 50000 },
    { label: 'KSh 100,000', value: 100000 },
    { label: 'KSh 500,000', value: 500000 },
  ];

  const commonReasons = [
    'Initial platform funding',
    'Testing purposes',
    'Bonus credit',
    'Commission adjustment',
    'Error correction',
    'Promotional credit',
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
          <Crown className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Super Admin Balance Control
            <span className="px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 text-xs">
              PRIVILEGED
            </span>
          </h2>
          <p className="text-sm text-gray-400">Direct balance manipulation with full audit trail</p>
        </div>
      </div>

      {/* Current Balance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/20"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400 mb-1">Your Current Balance</p>
            <p className="text-4xl font-bold text-white">{formatCurrency(currentUser.balance)}</p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
            <Wallet className="w-8 h-8 text-indigo-400" />
          </div>
        </div>
      </motion.div>

      {/* Success Message */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3"
          >
            <CheckCircle className="w-5 h-5" />
            <span>Balance updated successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Type Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-3">Action Type</label>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => { setAction('credit'); setConfirmStep(false); }}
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
            onClick={() => { setAction('debit'); setConfirmStep(false); }}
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
          <button
            onClick={() => { setAction('set'); setConfirmStep(false); }}
            className={`p-4 rounded-xl border transition-all ${
              action === 'set'
                ? 'border-yellow-500 bg-yellow-500/10'
                : 'border-indigo-500/10 bg-white/5 hover:border-indigo-500/30'
            }`}
          >
            <Edit3 className={`w-6 h-6 mx-auto mb-2 ${action === 'set' ? 'text-yellow-400' : 'text-gray-400'}`} />
            <p className={`text-sm font-medium ${action === 'set' ? 'text-yellow-400' : 'text-gray-400'}`}>
              Set Balance
            </p>
          </button>
        </div>
      </div>

      {/* Quick Presets */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-3">Quick Amounts</label>
        <div className="grid grid-cols-3 gap-2">
          {presets.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setAmount(preset.value.toString())}
              className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                amount === preset.value.toString()
                  ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400'
                  : 'bg-white/5 border-indigo-500/10 text-gray-400 hover:bg-white/10'
              } border`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Amount Input */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {action === 'set' ? 'Set Balance To' : `${action === 'credit' ? 'Credit' : 'Debit'} Amount`}
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">KSh</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full pl-14 pr-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors text-lg font-medium"
          />
        </div>
      </div>

      {/* Reason Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-3">Reason (Required)</label>
        <div className="flex flex-wrap gap-2 mb-3">
          {commonReasons.map((r) => (
            <button
              key={r}
              onClick={() => setReason(r)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                reason === r
                  ? 'bg-indigo-500/20 text-indigo-400 border-indigo-500'
                  : 'bg-white/5 text-gray-400 border-indigo-500/10 hover:bg-white/10'
              } border`}
            >
              {r}
            </button>
          ))}
        </div>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Enter detailed reason for this adjustment..."
          rows={3}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors resize-none"
        />
      </div>

      {/* Preview */}
      {amount && parseFloat(amount) > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-white/5 border border-indigo-500/10"
        >
          <p className="text-sm text-gray-400 mb-3">Transaction Preview</p>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Current Balance</span>
              <span className="text-sm text-white">{formatCurrency(currentUser.balance)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-400 capitalize">{action}</span>
              <span className={`text-sm ${
                action === 'debit' ? 'text-red-400' : 'text-green-400'
              }`}>
                {action === 'debit' ? '-' : '+'}{formatCurrency(parseFloat(amount))}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-indigo-500/10">
              <span className="text-sm font-medium text-white">New Balance</span>
              <span className="text-lg font-bold text-white">
                {formatCurrency(
                  action === 'set' 
                    ? parseFloat(amount)
                    : action === 'credit' 
                      ? currentUser.balance + parseFloat(amount) 
                      : currentUser.balance - parseFloat(amount)
                )}
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Admin Password Verification */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          <Lock className="w-4 h-4 inline mr-1" />
          Admin Password (Required)
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type={showPassword ? 'text' : 'password'}
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            placeholder="Enter admin password to confirm"
            className="w-full pl-10 pr-12 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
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

      {/* Security Warning */}
      <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-yellow-400">Security Notice</p>
            <p className="text-xs text-gray-400 mt-1">
              All balance changes are permanently logged in the audit trail. This action cannot be undone.
              Admin password verification is required for all balance modifications.
            </p>
          </div>
        </div>
      </div>

      {/* Confirm & Execute */}
      {!confirmStep ? (
        <button
          onClick={() => {
            if (!amount || parseFloat(amount) <= 0) {
              setError('Please enter a valid amount');
              return;
            }
            if (!reason.trim()) {
              setError('Please provide a reason');
              return;
            }
            if (!adminPassword) {
              setError('Please enter admin password');
              return;
            }
            setConfirmStep(true);
          }}
          disabled={!amount || !reason || !adminPassword}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 shadow-lg shadow-yellow-500/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Zap className="w-5 h-5" />
          Execute Balance Change
        </button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-3"
        >
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center">
            <Shield className="w-8 h-8 text-red-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-white">Final Confirmation</p>
            <p className="text-xs text-gray-400 mt-1">
              Are you sure you want to {action} {formatCurrency(parseFloat(amount))}?
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setConfirmStep(false)}
              className="py-3 rounded-xl bg-white/5 text-white font-medium hover:bg-white/10 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleBalanceChange}
              className="py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium hover:from-green-600 hover:to-emerald-700 transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Confirm
            </button>
          </div>
        </motion.div>
      )}

      {/* Recent Audit Logs */}
      <div className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <History className="w-5 h-5 text-gray-400" />
          <h3 className="text-lg font-semibold text-white">Recent Balance Changes</h3>
        </div>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {auditLogs.filter(log => log.type === 'super_admin_balance_change').length > 0 ? (
            auditLogs
              .filter(log => log.type === 'super_admin_balance_change')
              .slice(0, 10)
              .map((log) => (
                <div key={log.id} className="p-3 rounded-lg bg-white/5 border border-indigo-500/10">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium capitalize ${
                      log.action.includes('credit') ? 'text-green-400' : 
                      log.action.includes('debit') ? 'text-red-400' : 'text-yellow-400'
                    }`}>
                      {log.action.replace('admin_self_', '').replace('_', ' ')}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(log.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-400">{log.reason}</span>
                    <span className="text-sm text-white font-medium">
                      {formatCurrency(log.amount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-xs text-gray-500">
                    <span>Old: {formatCurrency(log.oldBalance)}</span>
                    <span>→</span>
                    <span>New: {formatCurrency(log.newBalance)}</span>
                  </div>
                </div>
              ))
          ) : (
            <div className="p-4 text-center text-gray-500 text-sm">
              No balance changes recorded yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
