import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Gift,
  Users,
  Share2,
  Copy,
  CheckCircle,
  Lock,
  Unlock,
  Star,
  Trophy,
  ArrowRight,
  Sparkles,
  Crown,
  Zap,
} from 'lucide-react';
import useStore from '../../store/useStore';

interface ReferralChallengeProps {
  variant?: 'banner' | 'card' | 'modal' | 'inline';
  showShareButton?: boolean;
}

export default function ReferralChallenge({ variant = 'card', showShareButton = true }: ReferralChallengeProps) {
  const { currentUser } = useStore();
  const [copied, setCopied] = useState(false);

  const successfulReferrals = currentUser?.successfulReferrals || 0;
  const referralLink = `https://primereturns.co.ke/register?ref=${currentUser?.referralCode}`;
  const hasMetRequirement = successfulReferrals >= 1;
  const progress = Math.min((successfulReferrals / 1) * 100, 100);

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join Prime Returns - Earn Daily!',
        text: 'I\'m earning daily returns on Prime Returns! Use my link to join and we both benefit! 🚀',
        url: referralLink,
      });
    } else {
      handleCopy();
    }
  };

  // Banner variant - for top of pages
  if (variant === 'banner') {
    if (hasMetRequirement) return null;
    
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 border border-indigo-500/20 p-4 sm:p-6"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400/10 to-transparent rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-indigo-400/10 to-transparent rounded-full blur-2xl" />
        
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                Unlock Withdrawals & Earn KSh 1,000 Bonus!
              </h3>
              <p className="text-sm text-gray-300">
                Invite just <strong className="text-yellow-400">1 friend</strong> to unlock withdrawals and earn a referral bonus!
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 sm:ml-auto">
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
                />
              </div>
              <span className="text-xs text-gray-400">{successfulReferrals}/1</span>
            </div>
            <Link
              to="/referrals"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-medium hover:from-yellow-500 hover:to-orange-600 transition-all shadow-lg shadow-yellow-500/25"
            >
              <Share2 className="w-4 h-4" />
              Invite Now
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  // Card variant - for dashboard/sidebar
  if (variant === 'card') {
    return (
      <div className={`rounded-2xl border overflow-hidden ${
        hasMetRequirement 
          ? 'bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20' 
          : 'bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20'
      }`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              hasMetRequirement 
                ? 'bg-green-500/20' 
                : 'bg-gradient-to-br from-yellow-400 to-orange-500'
            }`}>
              {hasMetRequirement ? (
                <CheckCircle className="w-6 h-6 text-green-400" />
              ) : (
                <Trophy className="w-6 h-6 text-white" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-white">
                {hasMetRequirement ? 'Withdrawals Unlocked! 🎉' : 'Referral Challenge'}
              </h3>
              <p className="text-sm text-gray-400">
                {hasMetRequirement 
                  ? 'You can now make withdrawals'
                  : 'Invite 1 friend to unlock withdrawals'
                }
              </p>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Progress</span>
              <span className={hasMetRequirement ? 'text-green-400' : 'text-yellow-400'}>
                {successfulReferrals}/1 successful referrals
              </span>
            </div>
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`h-full rounded-full ${
                  hasMetRequirement 
                    ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
                    : 'bg-gradient-to-r from-yellow-400 to-orange-500'
                }`}
              />
            </div>
          </div>

          {/* Benefits */}
          {!hasMetRequirement && (
            <div className="mb-4 p-3 rounded-xl bg-white/5">
              <p className="text-xs text-gray-400 mb-2">What you'll unlock:</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Unlock className="w-4 h-4 text-green-400" />
                  <span className="text-white">Withdraw your earnings anytime</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Gift className="w-4 h-4 text-yellow-400" />
                  <span className="text-white">Earn 10% commission on their deposits</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Star className="w-4 h-4 text-purple-400" />
                  <span className="text-white">Unlock exclusive VIP rewards</span>
                </div>
              </div>
            </div>
          )}

          {/* Referral Link */}
          {showShareButton && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/10">
                <code className="flex-1 text-xs text-indigo-400 truncate">
                  {referralLink}
                </code>
                <button
                  onClick={handleCopy}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  {copied ? (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-400" />
                  )}
                </button>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={handleShare}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:from-indigo-600 hover:to-purple-700 transition-all text-sm"
                >
                  <Share2 className="w-4 h-4" />
                  Share Link
                </button>
                <Link
                  to="/referrals"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-white font-medium hover:bg-white/10 transition-all text-sm"
                >
                  Details
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Inline variant - for withdrawal page
  if (variant === 'inline') {
    if (hasMetRequirement) return null;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-500/10 via-orange-500/10 to-red-500/10 border border-yellow-500/20 p-6"
      >
        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-yellow-400/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-tr from-orange-400/5 to-transparent rounded-full blur-2xl" />
        
        <div className="relative">
          {/* Lock Icon */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Crown className="w-5 h-5 text-yellow-400" />
                Withdrawals Locked
              </h3>
              <p className="text-gray-300">
                Complete a quick challenge to unlock!
              </p>
            </div>
          </div>

          {/* Challenge Steps */}
          <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-sm font-medium text-yellow-400 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              How to Unlock Withdrawals
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-indigo-400">1</span>
                </div>
                <div>
                  <p className="text-sm text-white font-medium">Share your unique referral link</p>
                  <p className="text-xs text-gray-400">Use WhatsApp, SMS, social media, or in person</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-indigo-400">2</span>
                </div>
                <div>
                  <p className="text-sm text-white font-medium">Friend registers using your link</p>
                  <p className="text-xs text-gray-400">They'll get a welcome bonus too!</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-green-400">3</span>
                </div>
                <div>
                  <p className="text-sm text-white font-medium">Friend makes their first deposit</p>
                  <p className="text-xs text-gray-400">Once approved, withdrawals are unlocked & you earn commission!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Reward Preview */}
          <div className="mb-6 grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-center">
              <Unlock className="w-6 h-6 text-green-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">Unlock</p>
              <p className="text-sm font-bold text-green-400">Withdrawals</p>
            </div>
            <div className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-center">
              <Gift className="w-6 h-6 text-yellow-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">Earn</p>
              <p className="text-sm font-bold text-yellow-400">10% Bonus</p>
            </div>
            <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-center">
              <Star className="w-6 h-6 text-purple-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">Unlock</p>
              <p className="text-sm font-bold text-purple-400">VIP Status</p>
            </div>
          </div>

          {/* Referral Link */}
          <div className="mb-4">
            <p className="text-sm text-gray-400 mb-2">Your Referral Link:</p>
            <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-indigo-500/20">
              <code className="flex-1 text-sm text-indigo-400 truncate">
                {referralLink}
              </code>
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm hover:bg-indigo-500/30 transition-colors"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg shadow-green-500/25"
            >
              <Share2 className="w-5 h-5" />
              Share Now
            </button>
            <Link
              to="/referrals"
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 text-white font-medium hover:bg-white/10 transition-all"
            >
              <Users className="w-5 h-5" />
              Learn More
            </Link>
          </div>

          {/* Motivational Message */}
          <p className="text-center text-xs text-gray-500 mt-4">
            💡 <strong className="text-gray-400">Pro tip:</strong> Share on WhatsApp status for maximum reach! 
            Your friends will thank you for this opportunity.
          </p>
        </div>
      </motion.div>
    );
  }

  // Modal variant
  return null;
}
