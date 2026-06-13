import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  CheckCircle,
  XCircle,
  ArrowRight,
  Calculator,
} from 'lucide-react';
import useStore from '../store/useStore';
import { formatCurrency, formatDate } from '../utils/helpers';
import StatusBadge from '../components/ui/StatusBadge';
import Modal from '../components/ui/Modal';

export default function Investments() {
  const { currentUser, investmentPlans, investments, createInvestment } = useStore();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [investAmount, setInvestAmount] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState<'plans' | 'active' | 'completed'>('plans');

  const userInvestments = investments.filter(i => i.userId === currentUser?.id);
  const activeInvestments = userInvestments.filter(i => i.status === 'active');
  const completedInvestments = userInvestments.filter(i => i.status === 'completed');

  const handleInvest = () => {
    setError('');
    setSuccess('');

    if (!selectedPlan) {
      setError('Please select a plan');
      return;
    }

    const amount = parseFloat(investAmount);
    const plan = investmentPlans.find(p => p.id === selectedPlan);

    if (!plan || isNaN(amount)) {
      setError('Please enter a valid amount');
      return;
    }

    if (amount < plan.minAmount) {
      setError(`Minimum investment for ${plan.name} plan is ${formatCurrency(plan.minAmount)}`);
      return;
    }

    if (amount > (currentUser?.balance || 0)) {
      setError('Insufficient balance. Please deposit funds first.');
      return;
    }

    const success = createInvestment(selectedPlan, amount);
    if (success) {
      setSuccess(`Successfully invested ${formatCurrency(amount)} in ${plan.name} Plan!`);
      setShowModal(false);
      setInvestAmount('');
      setSelectedPlan(null);
    } else {
      setError('Investment failed. Please try again.');
    }
  };

  const selectedPlanData = investmentPlans.find(p => p.id === selectedPlan);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Investments</h1>
        <p className="text-gray-400 mt-1">Browse investment plans and manage your portfolio.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 glass rounded-xl w-fit">
        {[
          { key: 'plans', label: 'Investment Plans' },
          { key: 'active', label: `Active (${activeInvestments.length})` },
          { key: 'completed', label: `Completed (${completedInvestments.length})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? 'bg-indigo-500/20 text-indigo-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Success/Error Messages */}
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

      {/* Investment Plans */}
      {activeTab === 'plans' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {investmentPlans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl border border-indigo-500/10 p-6 card-hover"
            >
              {plan.id === 'gold' && (
                <div className="inline-block px-3 py-1 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full text-xs font-bold text-white mb-4">
                  MOST POPULAR
                </div>
              )}
              <div className="text-4xl mb-4">{plan.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold gradient-text">{plan.roi}%</span>
                <span className="text-gray-400 text-sm"> / daily</span>
              </div>
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Minimum</span>
                  <span className="text-white">{formatCurrency(plan.minAmount)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Duration</span>
                  <span className="text-white">{plan.duration} days</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Total Return</span>
                  <span className="text-green-400">{plan.roi * plan.duration}%</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-6">{plan.description}</p>
              <button
                onClick={() => {
                  setSelectedPlan(plan.id);
                  setInvestAmount(plan.minAmount.toString());
                  setShowModal(true);
                  setError('');
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 text-indigo-400 font-medium hover:from-indigo-500/30 hover:to-purple-500/30 transition-all duration-200 flex items-center justify-center gap-2"
              >
                Invest Now <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Active Investments */}
      {activeTab === 'active' && (
        <div className="space-y-4">
          {activeInvestments.length > 0 ? (
            activeInvestments.map((inv, i) => {
              const daysElapsed = Math.floor(
                (Date.now() - new Date(inv.startDate).getTime()) / (1000 * 60 * 60 * 24)
              );
              const progress = Math.min((daysElapsed / 30) * 100, 100);
              
              return (
                <motion.div
                  key={inv.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-xl border border-indigo-500/10 p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-indigo-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{inv.planName} Plan</h3>
                        <p className="text-sm text-gray-400">Started {formatDate(inv.startDate)}</p>
                      </div>
                    </div>
                    <StatusBadge status={inv.status} />
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-white/5">
                      <p className="text-xs text-gray-500 mb-1">Invested</p>
                      <p className="font-medium text-white">{formatCurrency(inv.amount)}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5">
                      <p className="text-xs text-gray-500 mb-1">Daily Profit</p>
                      <p className="font-medium text-green-400">+{formatCurrency(inv.dailyProfit)}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5">
                      <p className="text-xs text-gray-500 mb-1">Total Earned</p>
                      <p className="font-medium text-white">{formatCurrency(inv.totalProfit)}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5">
                      <p className="text-xs text-gray-500 mb-1">ROI</p>
                      <p className="font-medium text-indigo-400">{inv.roi}% daily</p>
                    </div>
                  </div>
                  
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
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
                </motion.div>
              );
            })
          ) : (
            <div className="glass rounded-xl border border-indigo-500/10 p-12 text-center">
              <TrendingUp className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No Active Investments</h3>
              <p className="text-gray-400 mb-6">Start investing to see your active plans here.</p>
              <button
                onClick={() => setActiveTab('plans')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium"
              >
                Browse Plans <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Completed Investments */}
      {activeTab === 'completed' && (
        <div className="space-y-4">
          {completedInvestments.length > 0 ? (
            completedInvestments.map((inv, i) => (
              <motion.div
                key={inv.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl border border-indigo-500/10 p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{inv.planName} Plan</h3>
                      <p className="text-sm text-gray-400">
                        {formatDate(inv.startDate)} - {formatDate(inv.endDate)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-green-400">+{formatCurrency(inv.totalProfit)}</p>
                    <p className="text-sm text-gray-400">Total Earned</p>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="glass rounded-xl border border-indigo-500/10 p-12 text-center">
              <CheckCircle className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No Completed Investments</h3>
              <p className="text-gray-400">Your completed investments will appear here.</p>
            </div>
          )}
        </div>
      )}

      {/* Investment Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setError('');
        }}
        title={`Invest in ${selectedPlanData?.name || ''} Plan`}
      >
        {selectedPlanData && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{selectedPlanData.icon}</span>
                <div>
                  <h3 className="font-semibold text-white">{selectedPlanData.name} Plan</h3>
                  <p className="text-sm text-indigo-400">{selectedPlanData.roi}% daily returns</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-400">Minimum</p>
                  <p className="text-white">{formatCurrency(selectedPlanData.minAmount)}</p>
                </div>
                <div>
                  <p className="text-gray-400">Duration</p>
                  <p className="text-white">{selectedPlanData.duration} days</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Investment Amount (KSh)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">KSh</span>
                <input
                  type="number"
                  value={investAmount}
                  onChange={(e) => setInvestAmount(e.target.value)}
                  placeholder={`Min. ${selectedPlanData.minAmount.toLocaleString()}`}
                  min={selectedPlanData.minAmount}
                  className="w-full pl-14 pr-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors"
                />
              </div>
              <p className="text-sm text-gray-400 mt-2">
                Available: {formatCurrency(currentUser?.balance || 0)}
              </p>
            </div>

            {/* Profit Calculator */}
            {investAmount && !isNaN(parseFloat(investAmount)) && parseFloat(investAmount) >= selectedPlanData.minAmount && (
              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                <div className="flex items-center gap-2 mb-3">
                  <Calculator className="w-5 h-5 text-green-400" />
                  <h4 className="font-medium text-green-400">Profit Projection</h4>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Daily</p>
                    <p className="text-white font-medium">
                      {formatCurrency((parseFloat(investAmount) * selectedPlanData.roi) / 100)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400">Weekly</p>
                    <p className="text-white font-medium">
                      {formatCurrency((parseFloat(investAmount) * selectedPlanData.roi * 7) / 100)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400">Monthly</p>
                    <p className="text-green-400 font-medium">
                      {formatCurrency((parseFloat(investAmount) * selectedPlanData.roi * 30) / 100)}
                    </p>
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
              onClick={handleInvest}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg shadow-indigo-500/25"
            >
              Confirm Investment
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
