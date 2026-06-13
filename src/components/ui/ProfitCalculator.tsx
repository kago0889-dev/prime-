import { useState } from 'react';
import { Calculator, DollarSign, TrendingUp, Users, Clock } from 'lucide-react';
import useStore from '../../store/useStore';
import { formatCurrency } from '../../utils/helpers';

export default function ProfitCalculator() {
  const { investmentPlans } = useStore();
  const [selectedPlan, setSelectedPlan] = useState(investmentPlans[2]?.id || 'gold');
  const [amount, setAmount] = useState(5000);
  const [referrals, setReferrals] = useState(5);

  const plan = investmentPlans.find(p => p.id === selectedPlan) || investmentPlans[0];
  const dailyProfit = (amount * plan.roi) / 100;
  const weeklyProfit = dailyProfit * 7;
  const monthlyProfit = dailyProfit * 30;
  const totalReturn = dailyProfit * plan.duration;
  const referralEarnings = referrals * 100 * 0.10 * 30; // Assuming each referral deposits $100

  return (
    <div className="glass rounded-2xl border border-indigo-500/20 p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
          <Calculator className="w-6 h-6 text-indigo-400" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Profit Calculator</h3>
          <p className="text-sm text-gray-400">Estimate your potential earnings</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {/* Plan Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Select Plan</label>
            <div className="grid grid-cols-2 gap-2">
              {investmentPlans.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPlan(p.id)}
                  className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                    selectedPlan === p.id
                      ? 'border-indigo-500 bg-indigo-500/20 text-indigo-400'
                      : 'border-indigo-500/10 bg-white/5 text-gray-400 hover:border-indigo-500/30'
                  }`}
                >
                  <span className="text-lg mr-1">{p.icon}</span> {p.name}
                  <span className="block text-xs mt-1">{p.roi}% daily</span>
                </button>
              ))}
            </div>
          </div>

          {/* Investment Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Investment Amount: <span className="text-indigo-400">{formatCurrency(amount)}</span>
            </label>
            <input
              type="range"
              min={plan.minAmount}
              max={100000}
              step={100}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>{formatCurrency(plan.minAmount)}</span>
              <span>$100,000</span>
            </div>
          </div>

          {/* Referrals */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Active Referrals: <span className="text-purple-400">{referrals}</span>
            </label>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={referrals}
              onChange={(e) => setReferrals(Number(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0</span>
              <span>100</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-3">
          <h4 className="font-medium text-white mb-3">Projected Earnings</h4>
          
          <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-green-400" />
                <span className="text-sm text-gray-400">Daily Profit</span>
              </div>
              <span className="text-green-400 font-bold">+{formatCurrency(dailyProfit)}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-gray-400">Weekly Profit</span>
              </div>
              <span className="text-blue-400 font-bold">+{formatCurrency(weeklyProfit)}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-indigo-400" />
                <span className="text-sm text-gray-400">Monthly Profit</span>
              </div>
              <span className="text-indigo-400 font-bold">+{formatCurrency(monthlyProfit)}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-gray-400">Referral Earnings</span>
              </div>
              <span className="text-purple-400 font-bold">+{formatCurrency(referralEarnings)}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
            <div className="flex items-center justify-between">
              <span className="text-white font-medium">Total ({plan.duration} days)</span>
              <span className="text-2xl font-bold text-green-400">
                +{formatCurrency(totalReturn + referralEarnings)}
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Investment: {formatCurrency(amount)} → Return: {formatCurrency(amount + totalReturn)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
