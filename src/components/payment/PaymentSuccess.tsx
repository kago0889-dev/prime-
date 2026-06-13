import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  ArrowRight,
  Wallet,
  TrendingUp,
  Share2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import useStore from '../../store/useStore';
import { formatCurrency } from '../../utils/helpers';

interface PaymentSuccessProps {
  amount: number;
  reference: string;
  onClose: () => void;
}

export default function PaymentSuccess({ amount, reference, onClose }: PaymentSuccessProps) {
  const { currentUser } = useStore();
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-6"
    >
      {/* Success Animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
        >
          <CheckCircle className="w-12 h-12 text-green-400" />
        </motion.div>
      </motion.div>

      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * window.innerWidth,
                y: -20,
                rotate: 0,
                scale: Math.random() * 0.5 + 0.5,
              }}
              animate={{
                y: window.innerHeight + 20,
                rotate: Math.random() * 360,
              }}
              transition={{
                duration: Math.random() * 2 + 2,
                delay: Math.random() * 0.5,
                ease: "linear",
              }}
              className="absolute text-2xl"
              style={{ left: `${Math.random() * 100}%` }}
            >
              {['🎉', '🎊', '✨', '💰', '⭐'][Math.floor(Math.random() * 5)]}
            </motion.div>
          ))}
        </div>
      )}

      {/* Success Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-2xl font-bold text-white mb-2">
          Payment Successful! 🎉
        </h2>
        <p className="text-gray-400 mb-6">
          Your deposit has been processed and credited to your account instantly.
        </p>
      </motion.div>

      {/* Amount Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="p-6 rounded-2xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/20 mb-6"
      >
        <p className="text-sm text-gray-400 mb-2">Amount Deposited</p>
        <p className="text-4xl font-bold text-green-400">{formatCurrency(amount)}</p>
        <p className="text-xs text-gray-500 mt-2">Ref: {reference}</p>
      </motion.div>

      {/* Balance Update */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 mb-6"
      >
        <div className="flex items-center justify-center gap-3">
          <Wallet className="w-6 h-6 text-indigo-400" />
          <div>
            <p className="text-sm text-gray-400">New Balance</p>
            <p className="text-xl font-bold text-white">{formatCurrency(currentUser?.balance || 0)}</p>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="space-y-3"
      >
        <Link
          to="/investments"
          onClick={onClose}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/25"
        >
          <TrendingUp className="w-5 h-5" />
          Start Investing Now
          <ArrowRight className="w-5 h-5" />
        </Link>

        <Link
          to="/dashboard"
          onClick={onClose}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 text-white font-medium hover:bg-white/10 transition-all"
        >
          Go to Dashboard
        </Link>

        <Link
          to="/referrals"
          onClick={onClose}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500/10 text-green-400 font-medium hover:bg-green-500/20 transition-all"
        >
          <Share2 className="w-5 h-5" />
          Invite Friends & Earn
        </Link>
      </motion.div>

      {/* Pro Tip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="mt-6 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20"
      >
        <p className="text-sm text-yellow-400">
          💡 <strong>Pro Tip:</strong> Invest now to start earning daily returns! 
          The sooner you invest, the sooner you start earning.
        </p>
      </motion.div>
    </motion.div>
  );
}
