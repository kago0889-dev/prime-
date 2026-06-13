import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Crown,
  Wallet,
  Edit3,
  Shield,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Lock,
  Eye,
  EyeOff,
  TrendingUp,
  ArrowDownToLine,
  ArrowUpFromLine,
  Users,
  Save,
} from 'lucide-react';
import useStore, { User } from '../../store/useStore';
import { formatCurrency } from '../../utils/helpers';

interface EditableField {
  key: keyof User;
  label: string;
  icon: any;
  color: string;
  format: (val: number) => string;
}

const editableFields: EditableField[] = [
  { key: 'balance', label: 'Current Balance', icon: Wallet, color: 'indigo', format: formatCurrency },
  { key: 'totalProfit', label: 'Total Profit', icon: TrendingUp, color: 'green', format: formatCurrency },
  { key: 'totalDeposited', label: 'Total Deposited', icon: ArrowDownToLine, color: 'blue', format: formatCurrency },
  { key: 'referralEarnings', label: 'Referral Earnings', icon: Users, color: 'purple', format: formatCurrency },
  { key: 'totalWithdrawn', label: 'Total Withdrawn', icon: ArrowUpFromLine, color: 'red', format: formatCurrency },
  { key: 'successfulReferrals', label: 'Successful Referrals', icon: Users, color: 'yellow', format: (v) => v.toString() },
];

export default function SuperAdminPanel() {
  const { currentUser, users, addNotification } = useStore();
  const [selectedUser, setSelectedUser] = useState<string>(currentUser?.id || '');
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [editAction, setEditAction] = useState<'set' | 'add' | 'subtract'>('set');
  const [reason, setReason] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  if (!currentUser || currentUser.email !== 'dantonkago254@gmail.com') {
    return (
      <div className="p-8 text-center">
        <Shield className="w-16 h-16 text-red-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-white">Access Denied</h3>
        <p className="text-gray-400">Super Admin privileges required</p>
      </div>
    );
  }

  const targetUser = users.find(u => u.id === selectedUser);

  const handleEditStart = (field: EditableField) => {
    setEditingField(field.key);
    setEditValue(String(targetUser?.[field.key] || 0));
    setEditAction('set');
    setError('');
    setSuccess('');
  };

  const handleEditCancel = () => {
    setEditingField(null);
    setEditValue('');
    setReason('');
    setAdminPassword('');
  };

  const handleApplyChange = () => {
    setError('');

    if (!editValue || isNaN(Number(editValue))) {
      setError('Please enter a valid number');
      return;
    }

    if (!reason.trim()) {
      setError('Please provide a reason');
      return;
    }

    if (adminPassword !== 'admin123') {
      setError('Invalid admin password');
      return;
    }

    const field = editableFields.find(f => f.key === editingField);
    if (!field || !targetUser) return;

    const newValue = Number(editValue);
    const oldValue = Number(targetUser[field.key]) || 0;
    let finalValue = newValue;

    if (editAction === 'add') {
      finalValue = oldValue + newValue;
    } else if (editAction === 'subtract') {
      finalValue = Math.max(0, oldValue - newValue);
    }

    // Create audit log
    const auditEntry = {
      id: Date.now().toString(),
      action: `admin_edit_${field.key}`,
      userId: targetUser.id,
      userName: targetUser.name,
      adminId: currentUser.id,
      field: field.key,
      oldValue,
      newValue: finalValue,
      reason,
      timestamp: new Date().toISOString(),
      type: 'super_admin_field_edit',
    };

    const existingLogs = JSON.parse(localStorage.getItem('prime-returns-audit-logs') || '[]');
    localStorage.setItem('prime-returns-audit-logs', JSON.stringify([auditEntry, ...existingLogs]));

    // Update user
    useStore.setState(state => ({
      users: state.users.map(u => 
        u.id === targetUser.id 
          ? { ...u, [field.key]: finalValue }
          : u
      ),
      currentUser: state.currentUser?.id === targetUser.id 
        ? { ...state.currentUser, [field.key]: finalValue }
        : state.currentUser,
    }));

    // Add transaction record for balance changes
    if (field.key === 'balance') {
      const diff = finalValue - oldValue;
      if (diff !== 0) {
        useStore.setState(state => ({
          transactions: [...state.transactions, {
            id: Date.now().toString() + Math.random(),
            userId: targetUser.id,
            type: 'deposit' as const,
            amount: diff,
            description: `Admin ${diff > 0 ? 'credit' : 'debit'}: ${reason}`,
            status: 'completed' as const,
            createdAt: new Date().toISOString(),
          }],
        }));
      }
    }

    // Notify user
    addNotification(
      targetUser.id,
      `${field.label} Updated`,
      `Your ${field.label.toLowerCase()} has been updated to ${field.format(finalValue)}. Reason: ${reason}`,
      'system'
    );

    setSuccess(`${field.label} updated successfully!`);
    setEditingField(null);
    setEditValue('');
    setReason('');
    setAdminPassword('');

    setTimeout(() => setSuccess(''), 3000);
  };

  const quickAmounts = [1000, 5000, 10000, 50000, 100000];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
          <Crown className="w-7 h-7 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Super Admin Control Panel
            <span className="px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 text-xs">
              FULL ACCESS
            </span>
          </h2>
          <p className="text-sm text-gray-400">Edit any user's financial stats directly</p>
        </div>
      </div>

      {/* Success/Error Messages */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3"
          >
            <CheckCircle className="w-5 h-5" />
            {success}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
          <XCircle className="w-4 h-4" />
          {error}
        </div>
      )}

      {/* User Selection */}
      <div className="glass rounded-xl border border-indigo-500/10 p-4">
        <label className="block text-sm font-medium text-gray-300 mb-3">Select User to Edit</label>
        <select
          value={selectedUser}
          onChange={(e) => {
            setSelectedUser(e.target.value);
            handleEditCancel();
          }}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
        >
          <option value={currentUser.id}>My Account ({currentUser.name})</option>
          {users.filter(u => u.id !== currentUser.id).map(u => (
            <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
          ))}
        </select>
      </div>

      {/* Stats Grid */}
      {targetUser && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {editableFields.map((field) => {
            const Icon = field.icon;
            const isEditing = editingField === field.key;
            const value = Number(targetUser[field.key]) || 0;

            return (
              <motion.div
                key={field.key}
                layout
                className={`glass rounded-xl border overflow-hidden transition-all ${
                  isEditing ? 'border-indigo-500 ring-1 ring-indigo-500/50' : 'border-indigo-500/10'
                }`}
              >
                {/* Display Mode */}
                {!isEditing ? (
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-5 h-5 text-${field.color}-400`} />
                        <span className="text-sm text-gray-400">{field.label}</span>
                      </div>
                      <button
                        onClick={() => handleEditStart(field)}
                        className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition-colors"
                        title="Edit"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-2xl font-bold text-white">{field.format(value)}</p>
                  </div>
                ) : (
                  /* Edit Mode */
                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-5 h-5 text-${field.color}-400`} />
                        <span className="text-sm font-medium text-white">{field.label}</span>
                      </div>
                      <button
                        onClick={handleEditCancel}
                        className="p-1.5 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 transition-colors"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-gray-500">Current: {field.format(value)}</p>

                    {/* Action Type */}
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-white/5">
                      {(['set', 'add', 'subtract'] as const).map((action) => (
                        <button
                          key={action}
                          onClick={() => setEditAction(action)}
                          className={`py-1.5 rounded text-xs font-medium transition-colors capitalize ${
                            editAction === action
                              ? 'bg-indigo-500/20 text-indigo-400'
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          {action === 'subtract' ? 'Sub' : action}
                        </button>
                      ))}
                    </div>

                    {/* Quick Amounts */}
                    {field.key !== 'successfulReferrals' && (
                      <div className="flex flex-wrap gap-1">
                        {quickAmounts.map(amt => (
                          <button
                            key={amt}
                            onClick={() => setEditValue(amt.toString())}
                            className={`px-2 py-1 rounded text-xs ${
                              editValue === amt.toString()
                                ? 'bg-indigo-500/20 text-indigo-400'
                                : 'bg-white/5 text-gray-400 hover:bg-white/10'
                            }`}
                          >
                            {amt >= 1000 ? `${amt/1000}K` : amt}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Value Input */}
                    <input
                      type="number"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder={editAction === 'set' ? 'New value' : 'Amount'}
                      className="w-full px-3 py-2 rounded-lg bg-white/5 border border-indigo-500/20 text-white text-sm focus:outline-none focus:border-indigo-500/50"
                    />

                    {/* Preview */}
                    {editValue && !isNaN(Number(editValue)) && (
                      <p className="text-xs text-gray-400">
                        New value: <span className="text-white font-medium">
                          {field.format(
                            editAction === 'set' 
                              ? Number(editValue) 
                              : editAction === 'add' 
                                ? value + Number(editValue) 
                                : Math.max(0, value - Number(editValue)
                              )
                          )}
                        </span>
                      </p>
                    )}

                    {/* Reason */}
                    <input
                      type="text"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Reason for change *"
                      className="w-full px-3 py-2 rounded-lg bg-white/5 border border-indigo-500/20 text-white text-sm focus:outline-none focus:border-indigo-500/50"
                    />

                    {/* Password */}
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="Admin password *"
                        className="w-full pl-9 pr-10 py-2 rounded-lg bg-white/5 border border-indigo-500/20 text-white text-sm focus:outline-none focus:border-indigo-500/50"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Apply Button */}
                    <button
                      onClick={handleApplyChange}
                      className="w-full py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium hover:from-indigo-600 hover:to-purple-700 transition-all flex items-center justify-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Apply Change
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Security Notice */}
      <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-yellow-400">Security & Audit</p>
            <ul className="text-xs text-gray-400 mt-2 space-y-1">
              <li>• All changes are permanently logged in audit trail</li>
              <li>• Admin password required for every change</li>
              <li>• Old and new values are recorded</li>
              <li>• Changes take effect immediately</li>
              <li>• Users receive notifications for their stat changes</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Quick Stats Summary */}
      {targetUser && (
        <div className="glass rounded-xl border border-indigo-500/10 p-4">
          <h3 className="text-sm font-medium text-gray-400 mb-3">Quick Summary for {targetUser.name}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
            <div className="p-2 rounded-lg bg-white/5">
              <p className="text-xs text-gray-500">Net Worth</p>
              <p className="text-sm font-bold text-white">
                {formatCurrency(targetUser.balance + targetUser.totalProfit)}
              </p>
            </div>
            <div className="p-2 rounded-lg bg-white/5">
              <p className="text-xs text-gray-500">Total In</p>
              <p className="text-sm font-bold text-green-400">
                {formatCurrency(targetUser.totalDeposited + targetUser.referralEarnings + targetUser.totalProfit)}
              </p>
            </div>
            <div className="p-2 rounded-lg bg-white/5">
              <p className="text-xs text-gray-500">Total Out</p>
              <p className="text-sm font-bold text-red-400">
                {formatCurrency(targetUser.totalWithdrawn)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
