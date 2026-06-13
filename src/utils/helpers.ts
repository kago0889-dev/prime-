import { format, formatDistanceToNow, parseISO } from 'date-fns';
import { formatKES } from './currency';

export const formatCurrency = (amount: number): string => {
  return formatKES(amount);
};

export const formatDate = (dateString: string): string => {
  try {
    return format(parseISO(dateString), 'MMM dd, yyyy');
  } catch {
    return dateString;
  }
};

export const formatDateTime = (dateString: string): string => {
  try {
    return format(parseISO(dateString), 'MMM dd, yyyy HH:mm');
  } catch {
    return dateString;
  }
};

export const formatTimeAgo = (dateString: string): string => {
  try {
    return formatDistanceToNow(parseISO(dateString), { addSuffix: true });
  } catch {
    return dateString;
  }
};

export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toFixed(2);
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'approved':
    case 'active':
    case 'completed':
      return 'text-green-400';
    case 'pending':
      return 'text-yellow-400';
    case 'rejected':
    case 'failed':
    case 'suspended':
      return 'text-red-400';
    default:
      return 'text-gray-400';
  }
};

export const getStatusBg = (status: string): string => {
  switch (status) {
    case 'approved':
    case 'active':
    case 'completed':
      return 'bg-green-400/10 border-green-400/30';
    case 'pending':
      return 'bg-yellow-400/10 border-yellow-400/30';
    case 'rejected':
    case 'failed':
    case 'suspended':
      return 'bg-red-400/10 border-red-400/30';
    default:
      return 'bg-gray-400/10 border-gray-400/30';
  }
};

export const truncateAddress = (address: string, chars: number = 6): string => {
  if (address.length <= chars * 2 + 3) return address;
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
};

export const calculateProgress = (current: number, total: number): number => {
  if (total === 0) return 0;
  return Math.min(Math.round((current / total) * 100), 100);
};

export const generateRandomHash = (): string => {
  const chars = '0123456789abcdef';
  let hash = '0x';
  for (let i = 0; i < 64; i++) {
    hash += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return hash;
};
