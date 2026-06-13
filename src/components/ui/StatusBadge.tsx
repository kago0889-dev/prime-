interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const statusStyles: Record<string, string> = {
    active: 'bg-green-500/10 text-green-400 border-green-500/30',
    approved: 'bg-green-500/10 text-green-400 border-green-500/30',
    completed: 'bg-green-500/10 text-green-400 border-green-500/30',
    pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
    rejected: 'bg-red-500/10 text-red-400 border-red-500/30',
    failed: 'bg-red-500/10 text-red-400 border-red-500/30',
    suspended: 'bg-red-500/10 text-red-400 border-red-500/30',
    cancelled: 'bg-gray-500/10 text-gray-400 border-gray-500/30',
  };

  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium capitalize ${sizeClasses} ${
        statusStyles[status] || statusStyles.pending
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
        status === 'active' || status === 'approved' || status === 'completed'
          ? 'bg-green-400'
          : status === 'pending'
          ? 'bg-yellow-400'
          : 'bg-red-400'
      }`} />
      {status}
    </span>
  );
}
