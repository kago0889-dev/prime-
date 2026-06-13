import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Calculator,
} from 'lucide-react';
import useStore from '../store/useStore';

export default function Plans() {
  const { investmentPlans } = useStore();

  const features = [
    'Daily profit payouts',
    'Capital returned at maturity',
    'No hidden fees',
    '24/7 profit tracking',
    'Compound reinvestment option',
    'Dedicated account manager',
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 gradient-bg relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <TrendingUp className="w-16 h-16 text-indigo-400 mx-auto mb-6" />
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Investment <span className="gradient-text">Plans</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Choose the perfect investment plan that aligns with your financial goals. 
              Start earning daily returns today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {investmentPlans.map((plan, i) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative glass rounded-2xl border border-indigo-500/10 p-6 card-hover"
              >
                {plan.id === 'gold' && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full text-xs font-bold text-white">
                    MOST POPULAR
                  </div>
                )}
                <div className="text-5xl mb-4">{plan.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold gradient-text">{plan.roi}%</span>
                  <span className="text-gray-400"> / daily</span>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between py-2 border-b border-indigo-500/10">
                    <span className="text-gray-400">Minimum</span>
                    <span className="text-white font-medium">${plan.minAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-indigo-500/10">
                    <span className="text-gray-400">Duration</span>
                    <span className="text-white font-medium">{plan.duration} days</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-indigo-500/10">
                    <span className="text-gray-400">Total Return</span>
                    <span className="text-green-400 font-bold">{plan.roi * plan.duration}%</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-400">Daily Earning</span>
                    <span className="text-indigo-400 font-medium">
                      ${((plan.minAmount * plan.roi) / 100).toFixed(2)}
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-500 mb-6">{plan.description}</p>
                
                <Link
                  to="/register"
                  className="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 text-indigo-400 font-medium hover:from-indigo-500/30 hover:to-purple-500/30 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-4">All Plans Include</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Every investment plan comes with these amazing features.
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 glass rounded-xl border border-indigo-500/10"
              >
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                <span className="text-white">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl border border-indigo-500/20 p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Calculator className="w-8 h-8 text-indigo-400" />
              <h2 className="text-2xl font-bold text-white">Profit Calculator</h2>
            </div>
            <p className="text-gray-400 mb-8">
              See how much you can earn with each investment plan.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {investmentPlans.map((plan) => (
                <div key={plan.id} className="p-4 rounded-xl bg-white/5 border border-indigo-500/10">
                  <div className="text-2xl mb-2">{plan.icon}</div>
                  <h4 className="font-semibold text-white mb-3">{plan.name}</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Invest</span>
                      <span className="text-white">${plan.minAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Daily</span>
                      <span className="text-green-400">
                        +${((plan.minAmount * plan.roi) / 100).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Monthly</span>
                      <span className="text-green-400 font-bold">
                        +${((plan.minAmount * plan.roi * 30) / 100).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg shadow-indigo-500/25"
              >
                Start Investing Now <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
