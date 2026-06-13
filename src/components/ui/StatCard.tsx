import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  prefix?: string;
  suffix?: string;
  trend?: number;
  color?: string;
  delay?: number;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  prefix,
  suffix,
  trend,
  color = 'indigo',
  delay = 0,
}: StatCardProps) {
  const colorClasses: Record<string, { bg: string; text: string; icon: string; border: string }> = {
    indigo: {
      bg: 'from-indigo-500/20 to-purple-500/20',
      text: 'text-indigo-400',
      icon: 'text-indigo-400',
      border: 'border-indigo-500/20',
    },
    green: {
      bg: 'from-green-500/20 to-emerald-500/20',
      text: 'text-green-400',
      icon: 'text-green-400',
      border: 'border-green-500/20',
    },
    yellow: {
      bg: 'from-yellow-500/20 to-amber-500/20',
      text: 'text-yellow-400',
      icon: 'text-yellow-400',
      border: 'border-yellow-500/20',
    },
    blue: {
      bg: 'from-blue-500/20 to-cyan-500/20',
      text: 'text-blue-400',
      icon: 'text-blue-400',
      border: 'border-blue-500/20',
    },
    purple: {
      bg: 'from-purple-500/20 to-pink-500/20',
      text: 'text-purple-400',
      icon: 'text-purple-400',
      border: 'border-purple-500/20',
    },
    red: {
      bg: 'from-red-500/20 to-orange-500/20',
      text: 'text-red-400',
      icon: 'text-red-400',
      border: 'border-red-500/20',
    },
  };

  const colors = colorClasses[color] || colorClasses.indigo;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${colors.bg} border ${colors.border} p-6 card-hover`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400 mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">
            {prefix}{formatCurrency(value)}{suffix}
          </p>
          {trend !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${
              trend >= 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              <span>{trend >= 0 ? '↑' : '↓'}</span>
              <span>{Math.abs(trend)}%</span>
              <span className="text-gray-500">vs last month</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.bg} flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${colors.icon}`} />
        </div>
      </div>
      <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br from-white/5 to-transparent" />
    </motion.div>
  );
}
