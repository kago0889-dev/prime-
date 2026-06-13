import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Copy,
  CheckCircle,
  Gift,
  Share2,
  DollarSign,
} from 'lucide-react';
import useStore from '../store/useStore';
import { formatCurrency, formatDate, formatTimeAgo } from '../utils/helpers';
import StatusBadge from '../components/ui/StatusBadge';
import ReferralChallenge from '../components/ui/ReferralChallenge';

export default function Referrals() {
  const { currentUser, referrals } = useStore();
  const [copied, setCopied] = useState(false);

  const referralLink = `https://primereturns.com/register?ref=${currentUser?.referralCode}`;

  const myReferrals = referrals
    .filter(r => r.referrerId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const activeReferrals = myReferrals.filter(r => r.status === 'active');
  const totalCommission = myReferrals.reduce((sum, r) => sum + r.commission, 0);
  const pendingReferrals = myReferrals.filter(r => r.status === 'pending').length;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join Prime Returns',
        text: 'Start investing and earning daily returns with Prime Returns!',
        url: referralLink,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Referral Program</h1>
        <p className="text-gray-400 mt-1">
          Invite friends and earn commissions on their deposits.
        </p>
      </div>

      {/* Referral Challenge Card */}
      <ReferralChallenge variant="card" showShareButton={true} />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl border border-indigo-500/10 p-5"
        >
          <Users className="w-6 h-6 text-indigo-400 mb-3" />
          <p className="text-2xl font-bold text-white">{myReferrals.length}</p>
          <p className="text-sm text-gray-400">Total Referrals</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl border border-indigo-500/10 p-5"
        >
          <CheckCircle className="w-6 h-6 text-green-400 mb-3" />
          <p className="text-2xl font-bold text-white">{activeReferrals.length}</p>
          <p className="text-sm text-gray-400">Active Referrals</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl border border-indigo-500/10 p-5"
        >
          <DollarSign className="w-6 h-6 text-yellow-400 mb-3" />
          <p className="text-2xl font-bold text-green-400">{formatCurrency(totalCommission)}</p>
          <p className="text-sm text-gray-400">Total Earnings</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-xl border border-indigo-500/10 p-5"
        >
          <Gift className="w-6 h-6 text-purple-400 mb-3" />
          <p className="text-2xl font-bold text-white">{pendingReferrals}</p>
          <p className="text-sm text-gray-400">Pending</p>
        </motion.div>
      </div>

      {/* Referral Link Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl border border-indigo-500/20 p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
            <Share2 className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Your Referral Link</h2>
            <p className="text-sm text-gray-400">Share this link to earn commissions</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="flex-1 p-3 rounded-xl bg-white/5 border border-indigo-500/10">
            <code className="text-sm text-indigo-400 break-all">{referralLink}</code>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-indigo-500/20 text-indigo-400 font-medium hover:bg-indigo-500/30 transition-colors"
            >
              {copied ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
          <h3 className="font-medium text-white mb-2">Commission Structure</h3>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <p className="text-2xl font-bold text-indigo-400">10%</p>
              <p className="text-gray-400">Level 1</p>
              <p className="text-xs text-gray-500">Direct referrals</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-indigo-400">5%</p>
              <p className="text-gray-400">Level 2</p>
              <p className="text-xs text-gray-500">Sub-referrals</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-indigo-400">2%</p>
              <p className="text-gray-400">Level 3</p>
              <p className="text-xs text-gray-500">Tier 3 referrals</p>
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-4">
          💡 Commission is earned when your referral makes a successful deposit. 
          Pending deposits will activate commission once approved.
        </p>
      </motion.div>

      {/* Referral List */}
      <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
        <div className="p-6 border-b border-indigo-500/10">
          <h2 className="text-lg font-semibold text-white">Your Referrals</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-indigo-500/10">
                <th className="text-left p-4 text-sm font-medium text-gray-400">User</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Level</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Commission</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Date</th>
              </tr>
            </thead>
            <tbody>
              {myReferrals.length > 0 ? (
                myReferrals.map((referral, i) => (
                  <motion.tr
                    key={referral.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-indigo-500/5 hover:bg-white/5"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                          <span className="text-indigo-400 text-sm font-bold">
                            {referral.referredName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{referral.referredName}</p>
                          <p className="text-xs text-gray-500">{referral.referredEmail}</p>
                        </div>
                      </div>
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
                        {referral.commission > 0 ? formatCurrency(referral.commission) : '-'}
                      </p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-gray-300">{formatDate(referral.createdAt)}</p>
                      <p className="text-xs text-gray-500">{formatTimeAgo(referral.createdAt)}</p>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400">
                    <Users className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                    <p className="font-medium text-white mb-1">No Referrals Yet</p>
                    <p className="text-sm">Share your referral link to start earning commissions!</p>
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
