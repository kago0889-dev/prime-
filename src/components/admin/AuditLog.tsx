import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  DollarSign,
  AlertTriangle,
  Shield,
} from 'lucide-react';
import useStore from '../../store/useStore';
import { formatCurrency, formatDateTime, formatTimeAgo } from '../../utils/helpers';

interface AuditEntry {
  id: string;
  action: string;
  userId: string;
  adminId: string;
  oldBalance: number;
  newBalance: number;
  amount: number;
  reason: string;
  timestamp: string;
}

export default function AuditLog() {
  const { users } = useStore();
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    const storedLogs = JSON.parse(localStorage.getItem('prime-returns-audit-logs') || '[]');
    setLogs(storedLogs.sort((a: AuditEntry, b: AuditEntry) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    ));
  }, []);

  const filteredLogs = filter === 'all' 
    ? logs 
    : logs.filter(log => log.action.includes(filter));

  const getUserName = (userId: string) => {
    const user = users.find(u => u.id === userId);
    return user?.name || 'Unknown User';
  };

  const getActionColor = (action: string) => {
    if (action.includes('credit')) return 'text-green-400 bg-green-500/10';
    if (action.includes('debit')) return 'text-red-400 bg-red-500/10';
    return 'text-indigo-400 bg-indigo-500/10';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
            <FileText className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Audit Log</h3>
            <p className="text-sm text-gray-400">{logs.length} total entries</p>
          </div>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 rounded-lg bg-white/5 border border-indigo-500/20 text-white text-sm"
        >
          <option value="all">All Actions</option>
          <option value="credit">Credits</option>
          <option value="debit">Debits</option>
        </select>
      </div>

      {filteredLogs.length > 0 ? (
        <div className="space-y-3">
          {filteredLogs.map((log, i) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl border border-indigo-500/10 p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getActionColor(log.action)}`}>
                    {log.action.includes('credit') ? (
                      <DollarSign className="w-5 h-5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium capitalize ${getActionColor(log.action).split(' ')[0]}`}>
                        {log.action.replace('_', ' ')}
                      </span>
                      <span className="text-xs text-gray-500">•</span>
                      <span className="text-xs text-gray-500">{formatTimeAgo(log.timestamp)}</span>
                    </div>
                    <p className="text-sm text-gray-300 mt-1">
                      User: <span className="text-white">{getUserName(log.userId)}</span>
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      Reason: {log.reason}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>Old: {formatCurrency(log.oldBalance)}</span>
                      <span>→</span>
                      <span>New: {formatCurrency(log.newBalance)}</span>
                      <span>•</span>
                      <span className={log.action.includes('credit') ? 'text-green-400' : 'text-red-400'}>
                        {log.action.includes('credit') ? '+' : '-'}{formatCurrency(log.amount)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-gray-500" />
                  <span className="text-xs text-gray-500">{formatDateTime(log.timestamp)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="glass rounded-xl border border-indigo-500/10 p-12 text-center">
          <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No Audit Entries</h3>
          <p className="text-gray-400">
            {filter !== 'all' 
              ? 'No entries match your filter.' 
              : 'Admin balance adjustments will appear here.'}
          </p>
        </div>
      )}
    </div>
  );
}
