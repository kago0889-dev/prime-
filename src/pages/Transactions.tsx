import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowDownToLine,
  ArrowUpFromLine,
  TrendingUp,
  Users,
  Search,
} from 'lucide-react';
import useStore from '../store/useStore';
import { formatCurrency, formatDate, formatTimeAgo } from '../utils/helpers';
import StatusBadge from '../components/ui/StatusBadge';

export default function Transactions() {
  const { currentUser, transactions } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const userTransactions = transactions
    .filter(t => t.userId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const filteredTransactions = userTransactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || t.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const transactionTypeIcons: Record<string, typeof Activity> = {
    deposit: ArrowDownToLine,
    withdrawal: ArrowUpFromLine,
    investment: TrendingUp,
    profit: Activity,
    referral: Users,
  };

  const transactionTypeColors: Record<string, string> = {
    deposit: 'bg-green-500/10 text-green-400',
    withdrawal: 'bg-red-500/10 text-red-400',
    investment: 'bg-indigo-500/10 text-indigo-400',
    profit: 'bg-yellow-500/10 text-yellow-400',
    referral: 'bg-purple-500/10 text-purple-400',
  };

  // Stats
  const totalDeposits = userTransactions
    .filter(t => t.type === 'deposit' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalWithdrawals = Math.abs(
    userTransactions
      .filter(t => t.type === 'withdrawal' && t.status === 'completed')
      .reduce((sum, t) => sum + t.amount, 0)
  );
  const totalProfits = userTransactions
    .filter(t => t.type === 'profit' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalReferralEarnings = userTransactions
    .filter(t => t.type === 'referral' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Transaction History</h1>
        <p className="text-gray-400 mt-1">View all your account transactions.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl border border-indigo-500/10 p-4"
        >
          <ArrowDownToLine className="w-5 h-5 text-green-400 mb-2" />
          <p className="text-lg font-bold text-white">{formatCurrency(totalDeposits)}</p>
          <p className="text-xs text-gray-400">Total Deposits</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl border border-indigo-500/10 p-4"
        >
          <ArrowUpFromLine className="w-5 h-5 text-red-400 mb-2" />
          <p className="text-lg font-bold text-white">{formatCurrency(totalWithdrawals)}</p>
          <p className="text-xs text-gray-400">Total Withdrawals</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl border border-indigo-500/10 p-4"
        >
          <TrendingUp className="w-5 h-5 text-yellow-400 mb-2" />
          <p className="text-lg font-bold text-white">{formatCurrency(totalProfits)}</p>
          <p className="text-xs text-gray-400">Total Profits</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-xl border border-indigo-500/10 p-4"
        >
          <Users className="w-5 h-5 text-purple-400 mb-2" />
          <p className="text-lg font-bold text-white">{formatCurrency(totalReferralEarnings)}</p>
          <p className="text-xs text-gray-400">Referral Earnings</p>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="glass rounded-xl border border-indigo-500/10 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search transactions..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white/5 border border-indigo-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2.5 rounded-lg bg-white/5 border border-indigo-500/20 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
          >
            <option value="all">All Types</option>
            <option value="deposit">Deposits</option>
            <option value="withdrawal">Withdrawals</option>
            <option value="investment">Investments</option>
            <option value="profit">Profits</option>
            <option value="referral">Referrals</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-lg bg-white/5 border border-indigo-500/20 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-indigo-500/10">
                <th className="text-left p-4 text-sm font-medium text-gray-400">Type</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Description</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Amount</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((txn, i) => {
                  const Icon = transactionTypeIcons[txn.type] || Activity;
                  const colorClass = transactionTypeColors[txn.type] || 'bg-gray-500/10 text-gray-400';
                  
                  return (
                    <motion.tr
                      key={txn.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-indigo-500/5 hover:bg-white/5"
                    >
                      <td className="p-4">
                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${colorClass}`}>
                          <Icon className="w-4 h-4" />
                          <span className="text-sm font-medium capitalize">{txn.type}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <p className="text-sm text-white">{txn.description}</p>
                      </td>
                      <td className="p-4">
                        <p className={`text-sm font-medium ${
                          txn.amount >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {txn.amount >= 0 ? '+' : ''}{formatCurrency(Math.abs(txn.amount))}
                        </p>
                      </td>
                      <td className="p-4">
                        <StatusBadge status={txn.status} size="sm" />
                      </td>
                      <td className="p-4">
                        <p className="text-sm text-gray-300">{formatDate(txn.createdAt)}</p>
                        <p className="text-xs text-gray-500">{formatTimeAgo(txn.createdAt)}</p>
                      </td>
                    </motion.tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="p-12 text-center">
                    <Activity className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-white font-medium mb-1">No Transactions Found</p>
                    <p className="text-sm text-gray-400">
                      {searchTerm || typeFilter !== 'all' || statusFilter !== 'all'
                        ? 'Try adjusting your filters'
                        : 'Your transactions will appear here'}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
