import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  Shield,
  Zap,
  Users,
  ArrowRight,
  Star,
  Globe,
  Lock,
  BarChart3,
  Clock,
  ChevronDown,
  Smartphone,
  Headphones,
  Eye,
  UserPlus,
  CreditCard,
  PiggyBank,
  ArrowUpRight,
} from 'lucide-react';
import useStore from '../store/useStore';
import ProfitCalculator from '../components/ui/ProfitCalculator';

const features = [
  { icon: TrendingUp, title: 'Daily Earnings', description: 'Earn consistent daily returns on your investments with our proven strategies.' },
  { icon: Shield, title: 'Secure Protection', description: 'Your funds are protected with bank-grade security and encryption.' },
  { icon: Users, title: 'Referral Commissions', description: 'Earn up to 10% commission on your referrals\' deposits.' },
  { icon: Zap, title: 'Fast Withdrawals', description: 'Quick and hassle-free withdrawals processed within 24 hours.' },
  { icon: BarChart3, title: 'Real-time Dashboard', description: 'Track your investments and earnings in real-time.' },
  { icon: Globe, title: 'Google Sign-In', description: 'Quick and secure authentication with Google OAuth.' },
  { icon: Smartphone, title: 'Mobile Friendly', description: 'Access your account from any device, anywhere.' },
  { icon: Clock, title: '24/7 Access', description: 'Manage your investments anytime, day or night.' },
  { icon: Eye, title: 'Automated Tracking', description: 'Automatic earnings tracking and profit calculations.' },
  { icon: Lock, title: 'Transparent History', description: 'Complete transaction history with full transparency.' },
];

const steps = [
  { icon: UserPlus, step: 1, title: 'Create Account', description: 'Sign up in seconds with email or Google.' },
  { icon: CreditCard, step: 2, title: 'Make Deposit', description: 'Fund your account with crypto or other methods.' },
  { icon: PiggyBank, step: 3, title: 'Choose Plan', description: 'Select an investment plan that suits your goals.' },
  { icon: TrendingUp, step: 4, title: 'Earn Daily', description: 'Watch your profits grow every single day.' },
  { icon: ArrowUpRight, step: 5, title: 'Withdraw Profits', description: 'Cash out your earnings anytime you want.' },
];

const testimonials = [
  { name: 'James K.', role: 'Full-time Investor', content: 'Prime Returns helped me create an additional income stream while working full-time. The daily returns are consistent and reliable.', rating: 5 },
  { name: 'Sarah M.', role: 'Business Owner', content: 'I\'ve tried many platforms, but Prime Returns stands out with their transparency and support. My portfolio has grown 300% in 6 months.', rating: 5 },
  { name: 'Michael R.', role: 'Financial Advisor', content: 'The referral system is incredible. I\'ve built a network that earns me passive income every single day. Highly recommend!', rating: 5 },
  { name: 'Emily L.', role: 'Tech Professional', content: 'As a developer, I appreciate the security and reliability of this platform. The automated profit tracking is brilliant.', rating: 5 },
];

const faqs = [
  { q: 'How do deposits work?', a: 'Simply select your preferred payment method, send funds to the provided address, and submit the transaction hash. Deposits are approved within 1-24 hours.' },
  { q: 'How are referrals rewarded?', a: 'Earn 10% commission on Level 1 referrals, 5% on Level 2, and 2% on Level 3. Commissions are credited after your referral makes a successful deposit.' },
  { q: 'How do withdrawals work?', a: 'Request a withdrawal from your dashboard. There\'s a 5% processing fee. Withdrawals are processed within 24-48 hours after approval.' },
  { q: 'Is Google Sign-In supported?', a: 'Yes! You can quickly create an account or log in using Google Sign-In for a seamless experience.' },
  { q: 'How is my account protected?', a: 'We use 256-bit SSL encryption, secure password hashing, and offer two-factor authentication for maximum security.' },
];

export default function Landing() {
  const { investmentPlans } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center gradient-bg overflow-hidden pt-16">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
                <Zap className="w-4 h-4 text-indigo-400" />
                <span className="text-sm text-indigo-300">Trusted by 100,000+ investors</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Build Passive Income
                <br />
                <span className="gradient-text">Daily With Prime Returns</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-lg">
                Start earning from your investments while growing your income through our 
                powerful referral network. Invest smart, earn daily.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg shadow-indigo-500/25 group"
                >
                  Start Earning Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 glass-light text-white rounded-xl font-semibold hover:bg-white/10 transition-all duration-200"
                >
                  Login
                </Link>
              </div>

              {/* Animated Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
                {[
                  { value: 'KSh 5B+', label: 'Total Invested' },
                  { value: '100K+', label: 'Active Investors' },
                  { value: '99.9%', label: 'Uptime' },
                  { value: '24/7', label: 'Support' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  >
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-gray-400">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <ProfitCalculator />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Choose Prime Returns?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Everything you need to build wealth and grow your income.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="glass rounded-xl border border-indigo-500/10 p-4 text-center card-hover"
                >
                  <Icon className="w-8 h-8 text-indigo-400 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-xs text-gray-400">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Start earning in 5 simple steps.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-indigo-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                    {step.step}
                  </div>
                  <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-400">{step.description}</p>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-indigo-500/20" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Referral Program */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Earn With Our <span className="gradient-text">Referral Program</span>
              </h2>
              <p className="text-gray-300 mb-6">
                Share your referral link and earn commissions from your network. Our multi-level 
                system rewards you for building a community of investors.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <span className="text-xl font-bold text-indigo-400">10%</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">Level 1 - Direct Referrals</p>
                    <p className="text-sm text-gray-400">Earn 10% commission on direct referral deposits</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                    <span className="text-xl font-bold text-purple-400">5%</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">Level 2 - Sub-Referrals</p>
                    <p className="text-sm text-gray-400">Earn 5% from your referrals' referrals</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-pink-500/10 border border-pink-500/20">
                  <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center">
                    <span className="text-xl font-bold text-pink-400">2%</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">Level 3 - Extended Network</p>
                    <p className="text-sm text-gray-400">Earn 2% from your extended network</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl border border-indigo-500/20 p-8"
            >
              <h3 className="text-xl font-bold text-white mb-6">Referral Leaderboard</h3>
              <div className="space-y-4">
                {[
                  { name: 'Top Investor', referrals: 156, earnings: '$24,500' },
                  { name: 'Network Pro', referrals: 89, earnings: '$12,300' },
                  { name: 'Growth King', referrals: 67, earnings: '$8,900' },
                  { name: 'Rising Star', referrals: 45, earnings: '$5,600' },
                  { name: 'New Achiever', referrals: 23, earnings: '$2,800' },
                ].map((user, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-white/5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      i === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                      i === 1 ? 'bg-gray-400/20 text-gray-300' :
                      i === 2 ? 'bg-orange-500/20 text-orange-400' :
                      'bg-indigo-500/20 text-indigo-400'
                    }`}>
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{user.name}</p>
                      <p className="text-xs text-gray-400">{user.referrals} referrals</p>
                    </div>
                    <span className="text-sm font-medium text-green-400">{user.earnings}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Investment Plans */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Investment Plans
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose the perfect plan for your financial goals.
            </p>
          </motion.div>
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
                    POPULAR
                  </div>
                )}
                <div className="text-4xl mb-4">{plan.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold gradient-text">{plan.roi}%</span>
                  <span className="text-gray-400 text-sm"> / daily</span>
                </div>
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Minimum</span>
                    <span className="text-white">${plan.minAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Duration</span>
                    <span className="text-white">{plan.duration} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Return</span>
                    <span className="text-green-400">{plan.roi * plan.duration}%</span>
                  </div>
                </div>
                <Link
                  to="/register"
                  className="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 text-indigo-400 font-medium hover:from-indigo-500/30 hover:to-purple-500/30 transition-all duration-200"
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Profit Calculator */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <ProfitCalculator />
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              What Our Investors Say
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Join thousands of satisfied investors worldwide.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl border border-indigo-500/10 p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm mb-4">"{testimonial.content}"</p>
                <div>
                  <p className="font-medium text-white text-sm">{testimonial.name}</p>
                  <p className="text-xs text-gray-400">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Find answers to common questions about Prime Returns.
            </p>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-xl border border-indigo-500/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-medium text-white">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <p className="px-5 pb-5 text-gray-400">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Secure Authentication', description: 'JWT & OAuth 2.0 protected' },
              { icon: Lock, title: 'Encrypted Data', description: '256-bit SSL encryption' },
              { icon: BarChart3, title: 'Transaction Tracking', description: 'Complete audit trail' },
              { icon: Headphones, title: 'Professional Support', description: '24/7 dedicated team' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-indigo-400" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Start Earning?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Join Prime Returns today and start building your passive income stream.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg shadow-indigo-500/25 group"
              >
                Create Free Account
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/plans"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 glass-light text-white rounded-xl font-semibold hover:bg-white/10 transition-all duration-200"
              >
                View Plans
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
