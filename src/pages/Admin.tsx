import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  TrendingUp,
  ArrowDownToLine,
  ArrowUpFromLine,
  DollarSign,
  Activity,
  Shield,
  CheckCircle,
  XCircle,
  Clock,
  UserCheck,
  UserX,
  BarChart3,
  FileText,
  Zap,
  Crown,
} from 'lucide-react';
import useStore from '../store/useStore';
import { formatCurrency, formatDate, formatTimeAgo } from '../utils/helpers';
import StatCard from '../components/ui/StatCard';
import StatusBadge from '../components/ui/StatusBadge';
import BalanceManager from '../components/admin/BalanceManager';
import AuditLog from '../components/admin/AuditLog';
import PaymentVerifier from '../components/admin/PaymentVerifier';
import SuperAdminPanel from '../components/admin/SuperAdminPanel';

export default function Admin() {
  const navigate = useNavigate();
  const {
    currentUser,
    users,
    investments,
    deposits,
    withdrawals,
    referrals,
    transactions,
    approveDeposit,
    rejectDeposit,
    approveWithdrawal,
    rejectWithdrawal,
    suspendUser,
    activateUser,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'deposits' | 'withdrawals' | 'referrals' | 'balance' | 'superbalance' | 'audit' | 'verify'>('overview');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showBalanceManager, setShowBalanceManager] = useState(false);

  // Check if admin
  if (!currentUser || currentUser.email !== 'dantonkago254@gmail.com') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass rounded-2xl border border-red-500/20 p-8 text-center max-w-md">
          <Shield className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-gray-400 mb-4">You don't have permission to access the admin panel.</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-2 rounded-xl bg-indigo-500/20 text-indigo-400 font-medium"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Stats
  const totalUsers = users.filter(u => u.email !== 'dantonkago254@gmail.com').length;
  const totalDepositsAmount = deposits.filter(d => d.status === 'approved').reduce((sum, d) => sum + d.amount, 0);
  const totalWithdrawalsAmount = withdrawals.filter(w => w.status === 'approved').reduce((sum, w) => sum + w.amount, 0);
  const pendingDeposits = deposits.filter(d => d.status === 'pending');
  const pendingWithdrawals = withdrawals.filter(w => w.status === 'pending');
  const totalInvestmentsAmount = investments.filter(i => i.status === 'active').reduce((sum, i) => sum + i.amount, 0);
  const totalReferralCommissions = referrals.filter(r => r.status === 'active').reduce((sum, r) => sum + r.commission, 0);

  const tabs = [
    { key: 'overview', label: 'Overview', icon: BarChart3 },
    { key: 'users', label: `Users (${totalUsers})`, icon: Users },
    { key: 'deposits', label: `Deposits (${pendingDeposits.length} pending)`, icon: ArrowDownToLine },
    { key: 'withdrawals', label: `Withdrawals (${pendingWithdrawals.length} pending)`, icon: ArrowUpFromLine },
    { key: 'referrals', label: 'Referrals', icon: Activity },
    { key: 'balance', label: 'User Balance', icon: DollarSign },
    { key: 'superbalance', label: 'My Balance (Super)', icon: Crown },
    { key: 'audit', label: 'Audit Log', icon: FileText },
    { key: 'verify', label: 'System Verify', icon: Zap },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
          <Shield className="w-6 h-6 text-red-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
          <p className="text-gray-400">Manage platform operations and users.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 glass rounded-xl overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.key
                  ? 'bg-indigo-500/20 text-indigo-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Users" value={totalUsers} icon={Users} color="indigo" prefix="" />
            <StatCard title="Total Deposits" value={totalDepositsAmount} icon={ArrowDownToLine} color="green" />
            <StatCard title="Total Withdrawals" value={totalWithdrawalsAmount} icon={ArrowUpFromLine} color="red" />
            <StatCard title="Active Investments" value={totalInvestmentsAmount} icon={TrendingUp} color="blue" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass rounded-xl border border-indigo-500/10 p-5">
              <Clock className="w-6 h-6 text-yellow-400 mb-3" />
              <p className="text-2xl font-bold text-white">{pendingDeposits.length}</p>
              <p className="text-sm text-gray-400">Pending Deposits</p>
            </div>
            <div className="glass rounded-xl border border-indigo-500/10 p-5">
              <Clock className="w-6 h-6 text-orange-400 mb-3" />
              <p className="text-2xl font-bold text-white">{pendingWithdrawals.length}</p>
              <p className="text-sm text-gray-400">Pending Withdrawals</p>
            </div>
            <div className="glass rounded-xl border border-indigo-500/10 p-5">
              <Activity className="w-6 h-6 text-purple-400 mb-3" />
              <p className="text-2xl font-bold text-white">{referrals.length}</p>
              <p className="text-sm text-gray-400">Total Referrals</p>
            </div>
            <div className="glass rounded-xl border border-indigo-500/10 p-5">
              <DollarSign className="w-6 h-6 text-green-400 mb-3" />
              <p className="text-2xl font-bold text-white">{formatCurrency(totalReferralCommissions)}</p>
              <p className="text-sm text-gray-400">Referral Payouts</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
            <div className="p-6 border-b border-indigo-500/10">
              <h2 className="text-lg font-semibold text-white">Recent Transactions</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-indigo-500/10">
                    <th className="text-left p-4 text-sm font-medium text-gray-400">User</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Type</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Amount</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.slice(0, 10).map((txn) => {
                    const user = users.find(u => u.id === txn.userId);
                    return (
                      <tr key={txn.id} className="border-b border-indigo-500/5 hover:bg-white/5">
                        <td className="p-4">
                          <p className="text-sm text-white">{user?.name || 'Unknown'}</p>
                          <p className="text-xs text-gray-500">{user?.email}</p>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-gray-300 capitalize">{txn.type}</span>
                        </td>
                        <td className="p-4">
                          <span className={`text-sm font-medium ${txn.amount >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {txn.amount >= 0 ? '+' : ''}{formatCurrency(Math.abs(txn.amount))}
                          </span>
                        </td>
                        <td className="p-4">
                          <StatusBadge status={txn.status} size="sm" />
                        </td>
                        <td className="p-4">
                          <p className="text-sm text-gray-400">{formatTimeAgo(txn.createdAt)}</p>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-indigo-500/10">
                  <th className="text-left p-4 text-sm font-medium text-gray-400">User</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Balance</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Deposited</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Joined</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.filter(u => u.email !== 'dantonkago254@gmail.com').map((user) => (
                  <tr key={user.id} className="border-b border-indigo-500/5 hover:bg-white/5">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                          <span className="text-indigo-400 text-sm font-bold">{user.name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-white">{formatCurrency(user.balance)}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-green-400">{formatCurrency(user.totalDeposited)}</p>
                    </td>
                    <td className="p-4">
                      <StatusBadge status={user.status} size="sm" />
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-gray-400">{formatDate(user.createdAt)}</p>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        {user.status === 'active' ? (
                          <button
                            onClick={() => suspendUser(user.id)}
                            className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                            title="Suspend User"
                          >
                            <UserX className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => activateUser(user.id)}
                            className="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors"
                            title="Activate User"
                          >
                            <UserCheck className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Deposits Tab */}
      {activeTab === 'deposits' && (
        <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-indigo-500/10">
                  <th className="text-left p-4 text-sm font-medium text-gray-400">User</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Amount</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Method</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">TX Hash</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Date</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {deposits.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((deposit) => {
                  const user = users.find(u => u.id === deposit.userId);
                  return (
                    <tr key={deposit.id} className="border-b border-indigo-500/5 hover:bg-white/5">
                      <td className="p-4">
                        <p className="text-sm font-medium text-white">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-sm font-medium text-white">{formatCurrency(deposit.amount)}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-sm text-gray-300">{deposit.method}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-xs text-gray-400 font-mono max-w-[100px] truncate">{deposit.txHash}</p>
                      </td>
                      <td className="p-4">
                        <StatusBadge status={deposit.status} size="sm" />
                      </td>
                      <td className="p-4">
                        <p className="text-sm text-gray-400">{formatTimeAgo(deposit.createdAt)}</p>
                      </td>
                      <td className="p-4">
                        {deposit.status === 'pending' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => approveDeposit(deposit.id)}
                              className="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors"
                              title="Approve"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => rejectDeposit(deposit.id)}
                              className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                              title="Reject"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Withdrawals Tab */}
      {activeTab === 'withdrawals' && (
        <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-indigo-500/10">
                  <th className="text-left p-4 text-sm font-medium text-gray-400">User</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Amount</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Fee</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Net</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Method</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {withdrawals.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((withdrawal) => {
                  const user = users.find(u => u.id === withdrawal.userId);
                  return (
                    <tr key={withdrawal.id} className="border-b border-indigo-500/5 hover:bg-white/5">
                      <td className="p-4">
                        <p className="text-sm font-medium text-white">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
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
                      <td className="p-4">
                        {withdrawal.status === 'pending' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => approveWithdrawal(withdrawal.id)}
                              className="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors"
                              title="Approve"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => rejectWithdrawal(withdrawal.id)}
                              className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                              title="Reject"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Referrals Tab */}
      {activeTab === 'referrals' && (
        <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-indigo-500/10">
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Referrer</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Referred</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Level</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Commission</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Date</th>
                </tr>
              </thead>
              <tbody>
                {referrals.map((referral) => {
                  const referrer = users.find(u => u.id === referral.referrerId);
                  return (
                    <tr key={referral.id} className="border-b border-indigo-500/5 hover:bg-white/5">
                      <td className="p-4">
                        <p className="text-sm font-medium text-white">{referrer?.name}</p>
                        <p className="text-xs text-gray-500">{referrer?.email}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-sm font-medium text-white">{referral.referredName}</p>
                        <p className="text-xs text-gray-500">{referral.referredEmail}</p>
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium">
                          Level {referral.level}
                        </span>
                      </td>
                      <td className="p-4">
                        <StatusBadge status={referral.status} size="sm" />
                      </td>
                      <td className="p-4">
                        <p className="text-sm font-medium text-green-400">
                          {referral.commission > 0 ? formatCurrency(referral.commission) : 'Pending'}
                        </p>
                      </td>
                      <td className="p-4">
                        <p className="text-sm text-gray-400">{formatTimeAgo(referral.createdAt)}</p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Balance Manager Tab */}
      {activeTab === 'balance' && (
        <div className="space-y-6">
          <div className="glass rounded-2xl border border-indigo-500/10 p-6">
            <h2 className="text-lg font-semibold text-white mb-4">User Balance Management</h2>
            <p className="text-gray-400 mb-6">
              Select a user to adjust their balance. All changes are logged in the audit trail.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-indigo-500/10">
                    <th className="text-left p-4 text-sm font-medium text-gray-400">User</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Balance</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.filter(u => u.email !== 'dantonkago254@gmail.com').map((user) => (
                    <tr key={user.id} className="border-b border-indigo-500/5 hover:bg-white/5">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                            <span className="text-indigo-400 text-sm font-bold">{user.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <p className="text-sm font-medium text-white">{formatCurrency(user.balance)}</p>
                      </td>
                      <td className="p-4">
                        <StatusBadge status={user.status} size="sm" />
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => {
                            setSelectedUser(user);
                            setShowBalanceManager(true);
                          }}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm font-medium hover:bg-indigo-500/30 transition-colors"
                        >
                          <DollarSign className="w-4 h-4" />
                          Adjust Balance
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Audit Log Tab */}
      {activeTab === 'audit' && <AuditLog />}

      {/* Super Admin Panel Tab */}
      {activeTab === 'superbalance' && <SuperAdminPanel />}

      {/* System Verify Tab */}
      {activeTab === 'verify' && <PaymentVerifier />}

      {/* Balance Manager Modal */}
      {showBalanceManager && selectedUser && (
        <BalanceManager
          user={selectedUser}
          onClose={() => {
            setShowBalanceManager(false);
            setSelectedUser(null);
          }}
        />
      )}
    </div>
  );
}
