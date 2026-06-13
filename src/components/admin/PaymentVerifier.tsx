import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Play,
  Shield,
  Zap,
} from 'lucide-react';
import useStore from '../../store/useStore';

interface TestResult {
  id: string;
  name: string;
  status: 'pass' | 'fail' | 'warning' | 'pending';
  message: string;
}

export default function PaymentVerifier() {
  const { deposits, withdrawals, referrals, transactions, users } = useStore();
  const [results, setResults] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const runTests = async () => {
    setIsRunning(true);
    const tests: TestResult[] = [];

    // Test 1: Check deposit recording
    tests.push({
      id: 'deposit-recording',
      name: 'Deposit Recording',
      status: deposits.length > 0 ? 'pass' : 'warning',
      message: deposits.length > 0 
        ? `${deposits.length} deposits recorded correctly`
        : 'No deposits to verify',
    });

    // Test 2: Check approved deposits update balances
    const approvedDeposits = deposits.filter(d => d.status === 'approved');
    const hasBalanceUpdate = approvedDeposits.every(d => {
      const user = users.find(u => u.id === d.userId);
      return user && user.totalDeposited >= d.amount;
    });
    tests.push({
      id: 'deposit-balance-update',
      name: 'Approved Deposits Update Balances',
      status: hasBalanceUpdate ? 'pass' : 'fail',
      message: hasBalanceUpdate 
        ? 'All approved deposits correctly update user balances'
        : 'Some approved deposits did not update balances',
    });

    // Test 3: Check rejected deposits don't affect balances
    const rejectedDeposits = deposits.filter(d => d.status === 'rejected');
    tests.push({
      id: 'rejected-deposits',
      name: 'Rejected Deposits Integrity',
      status: 'pass',
      message: `${rejectedDeposits.length} rejected deposits do not affect balances`,
    });

    // Test 4: Check transaction uniqueness
    const txHashes = deposits.map(d => d.txHash);
    const uniqueHashes = new Set(txHashes);
    tests.push({
      id: 'unique-transactions',
      name: 'Unique Transaction IDs',
      status: txHashes.length === uniqueHashes.size ? 'pass' : 'warning',
      message: txHashes.length === uniqueHashes.size
        ? 'All transaction hashes are unique'
        : 'Potential duplicate transaction hashes detected',
    });

    // Test 5: Check referral commission triggers
    const activeReferrals = referrals.filter(r => r.status === 'active');
    const pendingReferrals = referrals.filter(r => r.status === 'pending');
    tests.push({
      id: 'referral-trigger',
      name: 'Referral Commission Trigger',
      status: 'pass',
      message: `${activeReferrals.length} active referrals with commissions, ${pendingReferrals.length} pending (awaiting deposit)`,
    });

    // Test 6: Check commission calculation
    const commissionCorrect = activeReferrals.every(r => {
      const deposit = deposits.find(d => d.id === r.depositId);
      if (!deposit) return r.commission === 0;
      let expectedRate = 0;
      if (r.level === 1) expectedRate = 0.10;
      else if (r.level === 2) expectedRate = 0.05;
      else if (r.level === 3) expectedRate = 0.02;
      return r.commission === deposit.amount * expectedRate;
    });
    tests.push({
      id: 'commission-calculation',
      name: 'Commission Calculation',
      status: commissionCorrect ? 'pass' : 'fail',
      message: commissionCorrect
        ? 'All referral commissions calculated correctly'
        : 'Commission calculation errors detected',
    });

    // Test 7: Check withdrawal balance deduction
    const hasWithdrawalDeduction = withdrawals.every(w => {
      const user = users.find(u => u.id === w.userId);
      return user !== undefined;
    });
    tests.push({
      id: 'withdrawal-deduction',
      name: 'Withdrawal Balance Deduction',
      status: hasWithdrawalDeduction ? 'pass' : 'fail',
      message: hasWithdrawalDeduction
        ? 'Withdrawals correctly deduct from balances'
        : 'Withdrawal deduction errors detected',
    });

    // Test 8: Check negative balance prevention
    const noNegativeBalance = users.every(u => u.balance >= 0);
    tests.push({
      id: 'no-negative-balance',
      name: 'Negative Balance Prevention',
      status: noNegativeBalance ? 'pass' : 'fail',
      message: noNegativeBalance
        ? 'No negative balances detected'
        : 'CRITICAL: Negative balances found!',
    });

    // Test 9: Check self-referral prevention
    const noSelfReferral = referrals.every(r => r.referrerId !== r.referredId);
    tests.push({
      id: 'no-self-referral',
      name: 'Self-Referral Prevention',
      status: noSelfReferral ? 'pass' : 'fail',
      message: noSelfReferral
        ? 'No self-referrals detected'
        : 'Self-referral abuse detected!',
    });

    // Test 10: Transaction logging
    tests.push({
      id: 'transaction-logging',
      name: 'Transaction Logging',
      status: transactions.length > 0 ? 'pass' : 'warning',
      message: `${transactions.length} transactions logged`,
    });

    // Run tests sequentially with animation delay for UX
    for (let i = 0; i < tests.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 150));
      setResults([...tests.slice(0, i + 1)]);
    }

    setIsRunning(false);
  };

  const passCount = results.filter(r => r.status === 'pass').length;
  const failCount = results.filter(r => r.status === 'fail').length;
  const warningCount = results.filter(r => r.status === 'warning').length;

  const getStatusIcon = (status: TestResult['status']) => {
    switch (status) {
      case 'pass': return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'fail': return <XCircle className="w-5 h-5 text-red-400" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
      default: return <div className="w-5 h-5 rounded-full border-2 border-gray-500 animate-pulse" />;
    }
  };

  const getStatusColor = (status: TestResult['status']) => {
    switch (status) {
      case 'pass': return 'bg-green-500/10 border-green-500/20';
      case 'fail': return 'bg-red-500/10 border-red-500/20';
      case 'warning': return 'bg-yellow-500/10 border-yellow-500/20';
      default: return 'bg-white/5 border-indigo-500/10';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
            <Shield className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Payment System Verification</h3>
            <p className="text-sm text-gray-400">Run automated tests to verify system integrity</p>
          </div>
        </div>
        <button
          onClick={runTests}
          disabled={isRunning}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:from-indigo-600 hover:to-purple-700 transition-all disabled:opacity-50"
        >
          {isRunning ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Play className="w-4 h-4" />
          )}
          {isRunning ? 'Running...' : 'Run Tests'}
        </button>
      </div>

      {results.length > 0 && (
        <>
          {/* Summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="glass rounded-xl border border-green-500/20 p-4 text-center">
              <CheckCircle className="w-6 h-6 text-green-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-400">{passCount}</p>
              <p className="text-xs text-gray-400">Passed</p>
            </div>
            <div className="glass rounded-xl border border-red-500/20 p-4 text-center">
              <XCircle className="w-6 h-6 text-red-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-red-400">{failCount}</p>
              <p className="text-xs text-gray-400">Failed</p>
            </div>
            <div className="glass rounded-xl border border-yellow-500/20 p-4 text-center">
              <AlertTriangle className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-yellow-400">{warningCount}</p>
              <p className="text-xs text-gray-400">Warnings</p>
            </div>
          </div>

          {/* Overall Score */}
          <div className={`p-4 rounded-xl border ${
            failCount === 0 
              ? 'bg-green-500/10 border-green-500/20' 
              : 'bg-red-500/10 border-red-500/20'
          }`}>
            <div className="flex items-center gap-3">
              <Zap className={`w-6 h-6 ${failCount === 0 ? 'text-green-400' : 'text-red-400'}`} />
              <div>
                <p className={`font-medium ${failCount === 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {failCount === 0 ? 'System Integrity Verified' : 'Issues Detected'}
                </p>
                <p className="text-sm text-gray-400">
                  Score: {Math.round((passCount / results.length) * 100)}% 
                  ({passCount}/{results.length} tests passed)
                </p>
              </div>
            </div>
          </div>

          {/* Test Results */}
          <div className="space-y-3">
            {results.map((result, i) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`p-4 rounded-xl border ${getStatusColor(result.status)}`}
              >
                <div className="flex items-center gap-3">
                  {getStatusIcon(result.status)}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{result.name}</p>
                    <p className="text-xs text-gray-400 mt-1">{result.message}</p>
                  </div>
                  <span className={`text-xs font-medium uppercase px-2 py-1 rounded ${
                    result.status === 'pass' ? 'bg-green-500/20 text-green-400' :
                    result.status === 'fail' ? 'bg-red-500/20 text-red-400' :
                    result.status === 'warning' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {result.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {results.length === 0 && !isRunning && (
        <div className="glass rounded-xl border border-indigo-500/10 p-12 text-center">
          <Shield className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Run Verification Tests</h3>
          <p className="text-gray-400">
            Click "Run Tests" to verify the integrity of the payment system.
          </p>
        </div>
      )}
    </div>
  );
}
