import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INVESTMENT_PLANS, LIMITS } from '../utils/currency';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  referralCode: string;
  referredBy: string | null;
  balance: number;
  totalDeposited: number;
  totalWithdrawn: number;
  totalProfit: number;
  referralEarnings: number;
  successfulReferrals: number;
  status: 'active' | 'suspended' | 'pending';
  verified: boolean;
  authProvider: 'local' | 'google';
  avatarUrl?: string;
  googleId?: string;
  createdAt: string;
}

export interface InvestmentPlan {
  id: string;
  name: string;
  minAmount: number;
  roi: number;
  duration: number;
  description: string;
  color: string;
  icon: string;
}

export interface Investment {
  id: string;
  userId: string;
  planId: string;
  planName: string;
  amount: number;
  roi: number;
  dailyProfit: number;
  totalProfit: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'cancelled';
  lastProfitDate: string;
}

export interface Deposit {
  id: string;
  userId: string;
  amount: number;
  method: string;
  txHash: string;
  proofUrl?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  processedAt?: string;
}

export interface Withdrawal {
  id: string;
  userId: string;
  amount: number;
  fee: number;
  netAmount: number;
  method: string;
  walletAddress: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  processedAt?: string;
}

export interface Referral {
  id: string;
  referrerId: string;
  referredId: string;
  referredName: string;
  referredEmail: string;
  status: 'pending' | 'active';
  commission: number;
  level: number;
  depositId?: string;
  createdAt: string;
  activatedAt?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'deposit' | 'withdrawal' | 'referral' | 'investment' | 'profit' | 'system';
  read: boolean;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal' | 'profit' | 'referral' | 'investment';
  amount: number;
  description: string;
  status: 'completed' | 'pending' | 'failed';
  createdAt: string;
}

interface AppState {
  // Auth
  isAuthenticated: boolean;
  isAdmin: boolean;
  currentUser: User | null;
  users: User[];
  
  // Data
  investmentPlans: InvestmentPlan[];
  investments: Investment[];
  deposits: Deposit[];
  withdrawals: Withdrawal[];
  referrals: Referral[];
  notifications: Notification[];
  transactions: Transaction[];
  
  // Auth Actions
  login: (email: string, password: string) => boolean;
  loginWithGoogle: (email: string, name: string, avatarUrl?: string, referralCode?: string, googleId?: string) => boolean;
  register: (name: string, email: string, phone: string, password: string, referralCode?: string) => boolean;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  
  // Investment Actions
  createInvestment: (planId: string, amount: number) => boolean;
  processDailyProfits: () => void;
  
  // Deposit Actions
  createDeposit: (amount: number, method: string, txHash: string) => void;
  approveDeposit: (id: string) => void;
  rejectDeposit: (id: string) => void;
  
  // Withdrawal Actions
  createWithdrawal: (amount: number, method: string, walletAddress: string) => { success: boolean; message: string };
  approveWithdrawal: (id: string) => void;
  rejectWithdrawal: (id: string) => void;
  
  // Notification Actions
  addNotification: (userId: string, title: string, message: string, type: Notification['type']) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (userId: string) => void;
  
  // Admin Actions
  toggleAdminMode: () => void;
  suspendUser: (id: string) => void;
  activateUser: (id: string) => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9) + Date.now().toString(36);

const generateReferralCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Initialize admin user
const adminUser: User = {
  id: 'admin-001',
  name: 'Danton Kago',
  email: 'dantonkago254@gmail.com',
  phone: '+254700000000',
  referralCode: 'DANTON254',
  referredBy: null,
  balance: 0,
  totalDeposited: 0,
  totalWithdrawn: 0,
  totalProfit: 0,
  referralEarnings: 0,
  successfulReferrals: 0,
  status: 'active',
  verified: true,
  authProvider: 'local',
  createdAt: new Date().toISOString(),
};

// Initial users with KES amounts (Admin only - users register via the platform)
const initialUsers: User[] = [
  adminUser,
];

const passwords: Record<string, string> = {
  'dantonkago254@gmail.com': 'admin123',
};

const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      isAdmin: false,
      currentUser: null,
      users: initialUsers,
      investmentPlans: INVESTMENT_PLANS,
      investments: [],
      deposits: [],
      withdrawals: [],
      referrals: [],
      notifications: [],
      transactions: [],

      // Auth Actions
      login: (email: string, password: string) => {
        const storedPasswords = JSON.parse(localStorage.getItem('prime-returns-passwords') || '{}');
        const allPasswords = { ...passwords, ...storedPasswords };
        
        if (allPasswords[email] === password) {
          const user = get().users.find(u => u.email === email);
          if (user && user.status === 'active') {
            set({ isAuthenticated: true, currentUser: user, isAdmin: email === 'dantonkago254@gmail.com' });
            return true;
          }
        }
        return false;
      },

      loginWithGoogle: (email: string, name: string, avatarUrl?: string, referralCode?: string, googleId?: string) => {
        // SECURITY: Only accept verified Google accounts
        // In production, googleId comes from verified Google OAuth token
        if (!googleId || googleId.length < 10) {
          console.error('Invalid Google authentication - no valid Google ID');
          return false;
        }

        const { users } = get();
        let user = users.find(u => u.email === email || u.googleId === googleId);
        
        if (!user) {
          const newUser: User = {
            id: generateId(),
            name,
            email,
            phone: '',
            referralCode: generateReferralCode(),
            referredBy: referralCode || null,
            balance: 0,
            totalDeposited: 0,
            totalWithdrawn: 0,
            totalProfit: 0,
            referralEarnings: 0,
            successfulReferrals: 0,
            status: 'active',
            verified: true,
            authProvider: 'google',
            avatarUrl,
            googleId,
            createdAt: new Date().toISOString(),
          };
          
          set(state => ({
            users: [...state.users, newUser],
            isAuthenticated: true,
            currentUser: newUser,
          }));
          
          if (referralCode) {
            const referrer = users.find(u => u.referralCode === referralCode);
            if (referrer && referrer.id !== newUser.id) {
              const referral: Referral = {
                id: generateId(),
                referrerId: referrer.id,
                referredId: newUser.id,
                referredName: newUser.name,
                referredEmail: newUser.email,
                status: 'pending',
                commission: 0,
                level: 1,
                createdAt: new Date().toISOString(),
              };
              set(state => ({ referrals: [...state.referrals, referral] }));
            }
          }
          
          return true;
        } else {
          // Verify the Google ID matches
          if (user.googleId && user.googleId !== googleId) {
            console.error('Google ID mismatch - possible account takeover attempt');
            return false;
          }
          
          set({ isAuthenticated: true, currentUser: user });
          return true;
        }
      },

      register: (name: string, email: string, phone: string, password: string, referralCode?: string) => {
        const { users } = get();
        
        if (users.find(u => u.email === email)) {
          return false;
        }
        
        const newUser: User = {
          id: generateId(),
          name,
          email,
          phone,
          referralCode: generateReferralCode(),
          referredBy: referralCode || null,
          balance: 0,
          totalDeposited: 0,
          totalWithdrawn: 0,
          totalProfit: 0,
          referralEarnings: 0,
          successfulReferrals: 0,
          status: 'active',
          verified: false,
          authProvider: 'local',
          createdAt: new Date().toISOString(),
        };
        
        const storedPasswords = JSON.parse(localStorage.getItem('prime-returns-passwords') || '{}');
        storedPasswords[email] = password;
        localStorage.setItem('prime-returns-passwords', JSON.stringify(storedPasswords));
        
        set(state => ({
          users: [...state.users, newUser],
          isAuthenticated: true,
          currentUser: newUser,
        }));
        
        if (referralCode) {
          const referrer = users.find(u => u.referralCode === referralCode);
          if (referrer && referrer.id !== newUser.id) {
            const referral: Referral = {
              id: generateId(),
              referrerId: referrer.id,
              referredId: newUser.id,
              referredName: newUser.name,
              referredEmail: newUser.email,
              status: 'pending',
              commission: 0,
              level: 1,
              createdAt: new Date().toISOString(),
            };
            set(state => ({ referrals: [...state.referrals, referral] }));
            
            // Check for multi-level referral
            const level1Referrer = users.find(u => u.referralCode === referrer.referredBy);
            if (level1Referrer) {
              const referral2: Referral = {
                id: generateId(),
                referrerId: level1Referrer.id,
                referredId: newUser.id,
                referredName: newUser.name,
                referredEmail: newUser.email,
                status: 'pending',
                commission: 0,
                level: 2,
                createdAt: new Date().toISOString(),
              };
              set(state => ({ referrals: [...state.referrals, referral2] }));
            }
          }
        }
        
        return true;
      },

      logout: () => {
        set({ isAuthenticated: false, isAdmin: false, currentUser: null });
      },

      updateProfile: (data: Partial<User>) => {
        set(state => ({
          currentUser: state.currentUser ? { ...state.currentUser, ...data } : null,
          users: state.users.map(u => 
            u.id === state.currentUser?.id ? { ...u, ...data } : u
          ),
        }));
      },

      // Investment Actions
      createInvestment: (planId: string, amount: number) => {
        const { currentUser, investmentPlans } = get();
        if (!currentUser) return false;
        
        const plan = investmentPlans.find(p => p.id === planId);
        if (!plan || amount < plan.minAmount || amount > currentUser.balance) return false;
        
        const dailyProfit = (amount * plan.roi) / 100;
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + plan.duration);
        
        const investment: Investment = {
          id: generateId(),
          userId: currentUser.id,
          planId: plan.id,
          planName: plan.name,
          amount,
          roi: plan.roi,
          dailyProfit,
          totalProfit: 0,
          startDate: new Date().toISOString(),
          endDate: endDate.toISOString(),
          status: 'active',
          lastProfitDate: new Date().toISOString(),
        };
        
        const transaction: Transaction = {
          id: generateId(),
          userId: currentUser.id,
          type: 'investment',
          amount: -amount,
          description: `${plan.name} Plan investment`,
          status: 'completed',
          createdAt: new Date().toISOString(),
        };
        
        set(state => ({
          investments: [...state.investments, investment],
          transactions: [...state.transactions, transaction],
          currentUser: state.currentUser ? {
            ...state.currentUser,
            balance: state.currentUser.balance - amount,
          } : null,
          users: state.users.map(u => 
            u.id === currentUser.id ? { ...u, balance: u.balance - amount } : u
          ),
        }));
        
        get().addNotification(
          currentUser.id,
          'Investment Created',
          `You invested KSh ${amount.toLocaleString()} in ${plan.name} Plan.`,
          'investment'
        );
        
        return true;
      },

      processDailyProfits: () => {
        const { investments, currentUser } = get();
        const now = new Date();
        
        investments.forEach(inv => {
          if (inv.status !== 'active') return;
          if (!currentUser || inv.userId !== currentUser.id) return;
          
          const lastProfit = new Date(inv.lastProfitDate);
          const hoursSinceLastProfit = (now.getTime() - lastProfit.getTime()) / (1000 * 60 * 60);
          
          if (hoursSinceLastProfit >= 24) {
            const profit = inv.dailyProfit;
            
            const profitTransaction: Transaction = {
              id: generateId(),
              userId: inv.userId,
              type: 'profit',
              amount: profit,
              description: `Daily profit from ${inv.planName} Plan`,
              status: 'completed',
              createdAt: now.toISOString(),
            };
            
            set(state => ({
              investments: state.investments.map(i => 
                i.id === inv.id 
                  ? { 
                      ...i, 
                      totalProfit: i.totalProfit + profit,
                      lastProfitDate: now.toISOString(),
                    }
                  : i
              ),
              transactions: [...state.transactions, profitTransaction],
              currentUser: state.currentUser ? {
                ...state.currentUser,
                balance: state.currentUser.balance + profit,
                totalProfit: state.currentUser.totalProfit + profit,
              } : null,
              users: state.users.map(u => 
                u.id === inv.userId 
                  ? { ...u, balance: u.balance + profit, totalProfit: u.totalProfit + profit }
                  : u
              ),
            }));
            
            get().addNotification(
              inv.userId,
              'Daily Profit',
              `You earned KSh ${profit.toLocaleString()} profit from ${inv.planName} Plan.`,
              'profit'
            );
          }
        });
      },

      // Deposit Actions
      createDeposit: (amount: number, method: string, txHash: string) => {
        const { currentUser } = get();
        if (!currentUser) return;
        
        const deposit: Deposit = {
          id: generateId(),
          userId: currentUser.id,
          amount,
          method,
          txHash,
          status: 'pending',
          createdAt: new Date().toISOString(),
        };
        
        set(state => ({
          deposits: [...state.deposits, deposit],
        }));
        
        get().addNotification(
          currentUser.id,
          'Deposit Submitted',
          `Your deposit of KSh ${amount.toLocaleString()} via ${method} is pending approval.`,
          'deposit'
        );
      },

      approveDeposit: (id: string) => {
        const { deposits, users } = get();
        const deposit = deposits.find(d => d.id === id);
        if (!deposit) return;
        
        set(state => ({
          deposits: state.deposits.map(d => 
            d.id === id 
              ? { ...d, status: 'approved' as const, processedAt: new Date().toISOString() }
              : d
          ),
          users: state.users.map(u => 
            u.id === deposit.userId 
              ? { 
                  ...u, 
                  balance: u.balance + deposit.amount,
                  totalDeposited: u.totalDeposited + deposit.amount,
                }
              : u
          ),
          currentUser: state.currentUser?.id === deposit.userId 
            ? {
                ...state.currentUser,
                balance: state.currentUser.balance + deposit.amount,
                totalDeposited: state.currentUser.totalDeposited + deposit.amount,
              }
            : state.currentUser,
          transactions: [
            ...state.transactions,
            {
              id: generateId(),
              userId: deposit.userId,
              type: 'deposit' as const,
              amount: deposit.amount,
              description: `${deposit.method} deposit approved`,
              status: 'completed' as const,
              createdAt: new Date().toISOString(),
            },
          ],
        }));
        
        // Process referral commissions
        const { referrals } = get();
        referrals.forEach(ref => {
          if (ref.referredId === deposit.userId && ref.status === 'pending') {
            let commissionRate = 0;
            if (ref.level === 1) commissionRate = 0.10;
            else if (ref.level === 2) commissionRate = 0.05;
            else if (ref.level === 3) commissionRate = 0.02;
            
            const commission = deposit.amount * commissionRate;
            
            set(state => ({
              referrals: state.referrals.map(r => 
                r.id === ref.id 
                  ? { 
                      ...r, 
                      status: 'active' as const, 
                      commission,
                      depositId: deposit.id,
                      activatedAt: new Date().toISOString(),
                    }
                  : r
              ),
              users: state.users.map(u => {
                if (u.id === ref.referrerId) {
                  return { 
                    ...u, 
                    balance: u.balance + commission,
                    referralEarnings: u.referralEarnings + commission,
                    successfulReferrals: u.successfulReferrals + 1,
                  };
                }
                return u;
              }),
              currentUser: state.currentUser?.id === ref.referrerId 
                ? {
                    ...state.currentUser,
                    balance: state.currentUser.balance + commission,
                    referralEarnings: state.currentUser.referralEarnings + commission,
                    successfulReferrals: state.currentUser.successfulReferrals + 1,
                  }
                : state.currentUser,
              transactions: [
                ...state.transactions,
                {
                  id: generateId(),
                  userId: ref.referrerId,
                  type: 'referral' as const,
                  amount: commission,
                  description: `Level ${ref.level} referral commission from ${ref.referredName}`,
                  status: 'completed' as const,
                  createdAt: new Date().toISOString(),
                },
              ],
            }));
            
            const referrer = users.find(u => u.id === ref.referrerId);
            if (referrer) {
              get().addNotification(
                ref.referrerId,
                'Referral Commission',
                `You earned KSh ${commission.toLocaleString()} commission from ${ref.referredName}'s deposit.`,
                'referral'
              );
            }
          }
        });
        
        get().addNotification(
          deposit.userId,
          'Deposit Approved',
          `Your deposit of KSh ${deposit.amount.toLocaleString()} has been approved and credited.`,
          'deposit'
        );
      },

      rejectDeposit: (id: string) => {
        const deposit = get().deposits.find(d => d.id === id);
        if (!deposit) return;
        
        set(state => ({
          deposits: state.deposits.map(d => 
            d.id === id 
              ? { ...d, status: 'rejected' as const, processedAt: new Date().toISOString() }
              : d
          ),
        }));
        
        get().addNotification(
          deposit.userId,
          'Deposit Rejected',
          `Your deposit of KSh ${deposit.amount.toLocaleString()} has been rejected. Please contact support.`,
          'deposit'
        );
      },

      // Withdrawal Actions
      createWithdrawal: (amount: number, method: string, walletAddress: string) => {
        const { currentUser } = get();
        
        if (!currentUser) {
          return { success: false, message: 'User not authenticated' };
        }
        
        // Check minimum withdrawal amount
        if (amount < LIMITS.MIN_WITHDRAWAL) {
          return { 
            success: false, 
            message: `Minimum withdrawal amount is KSh ${LIMITS.MIN_WITHDRAWAL.toLocaleString()}` 
          };
        }
        
        // Check sufficient balance
        if (amount > currentUser.balance) {
          return { success: false, message: 'Insufficient balance' };
        }
        
        // Check successful referrals requirement
        if (currentUser.successfulReferrals < LIMITS.MIN_REFERRALS_FOR_WITHDRAWAL) {
          return { 
            success: false, 
            message: 'You must complete at least one successful referral before making withdrawals. A successful referral is when someone registers using your link and makes an approved deposit.' 
          };
        }
        
        const fee = amount * (LIMITS.WITHDRAWAL_FEE_PERCENTAGE / 100);
        const netAmount = amount - fee;
        
        const withdrawal: Withdrawal = {
          id: generateId(),
          userId: currentUser.id,
          amount,
          fee,
          netAmount,
          method,
          walletAddress,
          status: 'pending',
          createdAt: new Date().toISOString(),
        };
        
        set(state => ({
          withdrawals: [...state.withdrawals, withdrawal],
          currentUser: state.currentUser ? {
            ...state.currentUser,
            balance: state.currentUser.balance - amount,
          } : null,
          users: state.users.map(u => 
            u.id === currentUser.id ? { ...u, balance: u.balance - amount } : u
          ),
        }));
        
        get().addNotification(
          currentUser.id,
          'Withdrawal Requested',
          `Your withdrawal of KSh ${amount.toLocaleString()} is pending approval.`,
          'withdrawal'
        );
        
        return { success: true, message: 'Withdrawal request submitted successfully' };
      },

      approveWithdrawal: (id: string) => {
        const withdrawal = get().withdrawals.find(w => w.id === id);
        if (!withdrawal) return;
        
        set(state => ({
          withdrawals: state.withdrawals.map(w => 
            w.id === id 
              ? { ...w, status: 'approved' as const, processedAt: new Date().toISOString() }
              : w
          ),
          users: state.users.map(u => 
            u.id === withdrawal.userId 
              ? { ...u, totalWithdrawn: u.totalWithdrawn + withdrawal.amount }
              : u
          ),
          currentUser: state.currentUser?.id === withdrawal.userId 
            ? { ...state.currentUser, totalWithdrawn: state.currentUser.totalWithdrawn + withdrawal.amount }
            : state.currentUser,
          transactions: [
            ...state.transactions,
            {
              id: generateId(),
              userId: withdrawal.userId,
              type: 'withdrawal' as const,
              amount: -withdrawal.amount,
              description: `${withdrawal.method} withdrawal approved`,
              status: 'completed' as const,
              createdAt: new Date().toISOString(),
            },
          ],
        }));
        
        get().addNotification(
          withdrawal.userId,
          'Withdrawal Approved',
          `Your withdrawal of KSh ${withdrawal.netAmount.toLocaleString()} has been processed. Fee: KSh ${withdrawal.fee.toLocaleString()}.`,
          'withdrawal'
        );
      },

      rejectWithdrawal: (id: string) => {
        const withdrawal = get().withdrawals.find(w => w.id === id);
        if (!withdrawal) return;
        
        set(state => ({
          withdrawals: state.withdrawals.map(w => 
            w.id === id 
              ? { ...w, status: 'rejected' as const, processedAt: new Date().toISOString() }
              : w
          ),
          users: state.users.map(u => 
            u.id === withdrawal.userId 
              ? { ...u, balance: u.balance + withdrawal.amount }
              : u
          ),
          currentUser: state.currentUser?.id === withdrawal.userId 
            ? { ...state.currentUser, balance: state.currentUser.balance + withdrawal.amount }
            : state.currentUser,
        }));
        
        get().addNotification(
          withdrawal.userId,
          'Withdrawal Rejected',
          `Your withdrawal of KSh ${withdrawal.amount.toLocaleString()} has been rejected. Funds returned to your balance.`,
          'withdrawal'
        );
      },

      // Notification Actions
      addNotification: (userId: string, title: string, message: string, type: Notification['type']) => {
        const notification: Notification = {
          id: generateId(),
          userId,
          title,
          message,
          type,
          read: false,
          createdAt: new Date().toISOString(),
        };
        
        set(state => ({
          notifications: [notification, ...state.notifications],
        }));
      },

      markNotificationRead: (id: string) => {
        set(state => ({
          notifications: state.notifications.map(n => 
            n.id === id ? { ...n, read: true } : n
          ),
        }));
      },

      markAllNotificationsRead: (userId: string) => {
        set(state => ({
          notifications: state.notifications.map(n => 
            n.userId === userId ? { ...n, read: true } : n
          ),
        }));
      },

      // Admin Actions
      toggleAdminMode: () => {
        set(state => ({ isAdmin: !state.isAdmin }));
      },

      suspendUser: (id: string) => {
        set(state => ({
          users: state.users.map(u => 
            u.id === id ? { ...u, status: 'suspended' as const } : u
          ),
        }));
      },

      activateUser: (id: string) => {
        set(state => ({
          users: state.users.map(u => 
            u.id === id ? { ...u, status: 'active' as const } : u
          ),
        }));
      },
    }),
    {
      name: 'prime-returns-storage',
      partialize: (state) => ({
        users: state.users,
        investments: state.investments,
        deposits: state.deposits,
        withdrawals: state.withdrawals,
        referrals: state.referrals,
        notifications: state.notifications,
        transactions: state.transactions,
      }),
    }
  )
);

export default useStore;
