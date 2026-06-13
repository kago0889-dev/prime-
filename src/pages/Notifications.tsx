import { motion } from 'framer-motion';
import {
  Bell,
  ArrowDownToLine,
  ArrowUpFromLine,
  TrendingUp,
  Users,
  CheckCircle,
  Settings,
} from 'lucide-react';
import useStore from '../store/useStore';
import { formatTimeAgo } from '../utils/helpers';

export default function Notifications() {
  const { currentUser, notifications, markNotificationRead, markAllNotificationsRead } = useStore();

  const userNotifications = notifications
    .filter(n => n.userId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const unreadCount = userNotifications.filter(n => !n.read).length;

  const notificationIcons: Record<string, typeof Bell> = {
    deposit: ArrowDownToLine,
    withdrawal: ArrowUpFromLine,
    investment: TrendingUp,
    referral: Users,
    profit: TrendingUp,
    system: Settings,
  };

  const notificationColors: Record<string, string> = {
    deposit: 'bg-green-500/10 text-green-400',
    withdrawal: 'bg-red-500/10 text-red-400',
    investment: 'bg-indigo-500/10 text-indigo-400',
    referral: 'bg-purple-500/10 text-purple-400',
    profit: 'bg-yellow-500/10 text-yellow-400',
    system: 'bg-gray-500/10 text-gray-400',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
          <p className="text-gray-400 mt-1">
            Stay updated with your account activity.
            {unreadCount > 0 && (
              <span className="ml-2 text-indigo-400">{unreadCount} unread</span>
            )}
          </p>
        </div>
        {unreadCount > 0 && currentUser && (
          <button
            onClick={() => markAllNotificationsRead(currentUser.id)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-light text-white font-medium hover:bg-white/10 transition-colors"
          >
            <CheckCircle className="w-4 h-4" />
            Mark All Read
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="glass rounded-2xl border border-indigo-500/10 overflow-hidden">
        {userNotifications.length > 0 ? (
          <div className="divide-y divide-indigo-500/10">
            {userNotifications.map((notification, i) => {
              const Icon = notificationIcons[notification.type] || Bell;
              const colorClass = notificationColors[notification.type] || 'bg-gray-500/10 text-gray-400';
              
              return (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`p-4 sm:p-6 hover:bg-white/5 transition-colors cursor-pointer ${
                    !notification.read ? 'bg-indigo-500/5' : ''
                  }`}
                  onClick={() => markNotificationRead(notification.id)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className={`text-sm font-medium ${!notification.read ? 'text-white' : 'text-gray-300'}`}>
                            {notification.title}
                          </p>
                          <p className="text-sm text-gray-400 mt-1">
                            {notification.message}
                          </p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 rounded-full bg-indigo-400 flex-shrink-0 mt-2" />
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        {formatTimeAgo(notification.createdAt)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="p-12 text-center">
            <Bell className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No Notifications</h3>
            <p className="text-gray-400">You're all caught up! Check back later for updates.</p>
          </div>
        )}
      </div>
    </div>
  );
}
