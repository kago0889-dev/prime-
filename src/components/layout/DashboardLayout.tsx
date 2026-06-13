import { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  TrendingUp,
  ArrowDownToLine,
  ArrowUpFromLine,
  Users,
  Bell,
  ChevronLeft,
  ChevronRight,
  Wallet,
  BarChart3,
  User,
} from 'lucide-react';
import useStore from '../../store/useStore';
import { formatCurrency } from '../../utils/helpers';

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Investments', path: '/investments', icon: TrendingUp },
  { name: 'Deposits', path: '/deposits', icon: ArrowDownToLine },
  { name: 'Withdrawals', path: '/withdrawals', icon: ArrowUpFromLine },
  { name: 'Referrals', path: '/referrals', icon: Users },
  { name: 'Transactions', path: '/transactions', icon: BarChart3 },
  { name: 'Notifications', path: '/notifications', icon: Bell },
  { name: 'Profile', path: '/profile', icon: User },
];

export default function DashboardLayout() {
  const location = useLocation();
  const { currentUser, notifications } = useStore();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const unreadCount = notifications.filter(
    n => n.userId === currentUser?.id && !n.read
  ).length;

  return (
    <div className="min-h-screen bg-dark-900 pt-16">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 bottom-0 z-40 glass border-r border-indigo-500/10 transition-all duration-300 ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Balance Card */}
          {!isCollapsed && (
            <div className="p-4 m-3 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="w-4 h-4 text-indigo-400" />
                <span className="text-xs text-gray-400">Available Balance</span>
              </div>
              <p className="text-xl font-bold text-white">
                {formatCurrency(currentUser?.balance || 0)}
              </p>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-indigo-500/20 text-indigo-400'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  title={isCollapsed ? item.name : undefined}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-indigo-400' : 'text-gray-500 group-hover:text-white'}`} />
                  {!isCollapsed && (
                    <span className="text-sm font-medium">{item.name}</span>
                  )}
                  {!isCollapsed && item.name === 'Notifications' && unreadCount > 0 && (
                    <span className="ml-auto w-5 h-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Info */}
          <div className="p-3 border-t border-indigo-500/10">
            {!isCollapsed ? (
              <div className="flex items-center gap-3 px-3 py-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-bold">
                    {currentUser?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {currentUser?.name}
                  </p>
                  <p className="text-xs text-gray-400 truncate">{currentUser?.email}</p>
                </div>
              </div>
            ) : (
              <div className="flex justify-center">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">
                    {currentUser?.name?.charAt(0) || 'U'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Collapse Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-dark-800 border border-indigo-500/20 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-indigo-500/20 transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="w-3 h-3" />
          ) : (
            <ChevronLeft className="w-3 h-3" />
          )}
        </button>
      </aside>

      {/* Main Content */}
      <main
        className={`transition-all duration-300 ${
          isCollapsed ? 'ml-16' : 'ml-64'
        }`}
      >
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
