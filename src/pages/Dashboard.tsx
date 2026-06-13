import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Wallet,
  TrendingUp,
  ArrowDownToLine,
  ArrowUpFromLine,
  Users,
  BarChart3,
  Clock,
  ArrowRight,
  Activity,
} from 'lucide-react';
import useStore from '../store/useStore';
import { formatCurrency, formatTimeAgo } from '../utils/helpers';
import StatCard from '../components/ui/StatCard';
import StatusBadge from '../components/ui/StatusBadge';
import ReferralChallenge from '../components/ui/ReferralChallenge';

export default function Dashboard() {
  const { currentUser, investments, deposits, referrals, transactions, processDailyProfits } = useStore();

  useEffect(() => {
    processDailyProfits();
  }, []);

  const activeInvestments = investments.filter(
    i => i.userId === currentUser?.id && i.status === 'active'
  );

  const recentTransactions = transactions
    .filter(t => t.userId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const pendingDeposits = deposits.filter(
    d => d.userId === currentUser?.id && d.status === 'pending'
  ).length;

  const activeReferrals = referrals.filter(
    r => r.referrerId === currentUser?.id && r.status === 'active'
  );

  const transactionTypeIcons: Record<string, typeof Wallet> = {
    deposit: ArrowDownToLine,
    withdrawal: ArrowUpFromLine,
    investment: TrendingUp,
    profit: Activity,
    referral: Users,
  };

  const transactionTypeColors: Record<string, string> = {
    deposit: 'text-green-400',
    withdrawal: 'text-red-400',
    investment: 'text-indigo-400',
    profit: 'text-yellow-400',
    referral: 'text-purple-400',
  };

  return (
    <div className="space-y-6">
      {/* Referral Challenge Banner */}
      <ReferralChallenge variant="banner" />
      
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Welcome back, {currentUser?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-400 mt-1">Here's what's happening with your account today.</p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/deposits"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg shadow-indigo-500/25"
          >
            <ArrowDownToLine className="w-4 h-4" />
            Deposit
          </Link>
          <Link
            to="/investments"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-light text-white font-medium hover:bg-white/10 transition-all duration-200"
          >
            <TrendingUp className="w-4 h-4" />
            Invest
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Balance"
          value={currentUser?.balance || 0}
          icon={Wallet}
          color="indigo"
          delay={0}
        />
        <StatCard
          title="Total Profit"
          value={currentUser?.totalProfit || 0}
          icon={TrendingUp}
          color="green"
          trend={12.5}
          delay={0.1}
        />
        <StatCard
          title="Total Deposited"
          value={currentUser?.totalDeposited || 0}
          icon={ArrowDownToLine}
          color="blue"
          delay={0.2}
        />
        <StatCard
          title="Referral Earnings"
          value={currentUser?.referralEarnings || 0}
          icon={Users}
          color="purple"
          delay={0.3}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Active Plans', value: activeInvestments.length, icon: BarChart3, color: 'indigo' },
          { label: 'Pending Deposits', value: pendingDeposits, icon: Clock, color: 'yellow' },
          { label: 'Active Referrals', value: activeReferrals.length, icon: Users, color: 'green' },
          { label: 'Total Withdrawn', value: formatCurrency(currentUser?.totalWithdrawn || 0), icon: ArrowUpFromLine, color: 'red' },
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="glass rounded-xl border border-indigo-500/10 p-4"
            >
              <Icon className={`w-5 h-5 text-${item.color}-400 mb-2`} />
              <p className="text-lg font-bold text-white">{item.value}</p>
              <p className="text-xs text-gray-400">{item.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Active Investments */}
        <div className="lg:col-span-2">
          <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-indigo-500/10">
              <h2 className="text-lg font-semibold text-white">Active Investments</h2>
              <Link
                to="/investments"
                className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="p-6">
              {activeInvestments.length > 0 ? (
                <div className="space-y-4">
                  {activeInvestments.map((inv) => {
                    const daysElapsed = Math.floor(
                      (Date.now() - new Date(inv.startDate).getTime()) / (1000 * 60 * 60 * 24)
                    );
                    const progress = Math.min((daysElapsed / 30) * 100, 100);
                    
                    return (
                      <div
                        key={inv.id}
                        className="p-4 rounded-xl bg-white/5 border border-indigo-500/10"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                              <TrendingUp className="w-5 h-5 text-indigo-400" />
                            </div>
                            <div>
                              <p className="font-medium text-white">{inv.planName} Plan</p>
                              <p className="text-sm text-gray-400">
                                Invested: {formatCurrency(inv.amount)}
                              </p>
                            </div>
                          </div>
                          <StatusBadge status={inv.status} />
                        </div>
                        <div className="grid grid-cols-3 gap-4 mb-3">
                          <div>
                            <p className="text-xs text-gray-500">Daily Profit</p>
                            <p className="text-sm font-medium text-green-400">
                              +{formatCurrency(inv.dailyProfit)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Total Earned</p>
                            <p className="text-sm font-medium text-white">
                              {formatCurrency(inv.totalProfit)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">ROI</p>
                            <p className="text-sm font-medium text-indigo-400">{inv.roi}% daily</p>
                          </div>
                        </div>
                        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 1 }}
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          Day {daysElapsed} of 30 • {Math.round(progress)}% complete
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <TrendingUp className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-400 mb-4">No active investments yet</p>
                  <Link
                    to="/investments"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm font-medium hover:bg-indigo-500/30 transition-colors"
                  >
                    Browse Plans <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-indigo-500/10">
              <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
              <Link
                to="/transactions"
                className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="p-4">
              {recentTransactions.length > 0 ? (
                <div className="space-y-3">
                  {recentTransactions.map((txn) => {
                    const Icon = transactionTypeIcons[txn.type] || Activity;
                    const color = transactionTypeColors[txn.type] || 'text-gray-400';
                    
                    return (
                      <div
                        key={txn.id}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                      >
                        <div className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center ${color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">
                            {txn.description}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatTimeAgo(txn.createdAt)}
                          </p>
                        </div>
                        <span className={`text-sm font-medium ${
                          txn.amount >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {txn.amount >= 0 ? '+' : ''}{formatCurrency(Math.abs(txn.amount))}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Activity className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-400">No recent activity</p>
                </div>
              )}
            </div>
          </div>

          {/* Referral Card */}
          <div className="mt-6 glass rounded-2xl border border-indigo-500/10 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Your Referral Link</h3>
            <p className="text-sm text-gray-400 mb-4">
              Share your referral link and earn 10% commission on your referrals' deposits.
            </p>
            <div className="flex items-center gap-2 p-3 rounded-lg bg-white/5 border border-indigo-500/10">
              <code className="flex-1 text-sm text-indigo-400 truncate">
                https://primereturns.com/register?ref={currentUser?.referralCode}
              </code>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(
                    `https://primereturns.com/register?ref=${currentUser?.referralCode}`
                  );
                }}
                className="px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm hover:bg-indigo-500/30 transition-colors"
              >
                Copy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
