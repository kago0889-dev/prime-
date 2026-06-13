# Prime Returns - Investment Platform

## 🚀 Invest Smart. Earn Daily.

Prime Returns is a complete, production-ready investment and referral platform built with modern web technologies.

## 📋 Features

### User Features
- **Authentication**: Email/Password & Google Sign-In
- **Dashboard**: Real-time portfolio overview with statistics
- **Investments**: Multiple plans (Starter, Silver, Gold, Platinum)
- **Deposits**: Crypto deposits with proof submission
- **Withdrawals**: Quick withdrawals with 5% processing fee
- **Referrals**: 3-level referral system (10%, 5%, 2%)
- **Notifications**: Real-time notification center
- **Transaction History**: Complete transaction tracking
- **Profile Management**: Account settings and security

### Admin Features
- **Dashboard**: Platform-wide statistics and analytics
- **User Management**: View, suspend, activate users
- **Deposit Management**: Approve/reject deposits
- **Withdrawal Management**: Approve/reject withdrawals
- **Balance Management**: Credit/debit user balances with audit trail
- **Referral Tracking**: Monitor all referral activities
- **Audit Log**: Complete audit trail for all admin actions
- **System Verification**: Automated payment system tests

### Technical Features
- **State Management**: Zustand with persistence
- **Responsive Design**: Mobile, tablet, and desktop support
- **Dark Theme**: Professional fintech dark mode
- **Animations**: Smooth Framer Motion animations
- **Glassmorphism**: Modern glass UI effects
- **Route Protection**: Protected dashboard routes
- **Local Storage**: Persistent data across sessions

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS 4
- **State**: Zustand
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts
- **Dates**: date-fns

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔐 Demo Accounts

### Admin Account
- **Email**: admin@primereturns.com
- **Password**: admin123

### User Account
- **Email**: john@example.com
- **Password**: password123

## 📁 Project Structure

```
src/
├── components/
│   ├── admin/
│   │   ├── AuditLog.tsx
│   │   ├── BalanceManager.tsx
│   │   └── PaymentVerifier.tsx
│   ├── auth/
│   │   └── ProtectedRoute.tsx
│   ├── layout/
│   │   ├── DashboardLayout.tsx
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   └── ui/
│       ├── Modal.tsx
│       ├── ProfitCalculator.tsx
│       ├── StatCard.tsx
│       └── StatusBadge.tsx
├── pages/
│   ├── About.tsx
│   ├── Admin.tsx
│   ├── Contact.tsx
│   ├── Dashboard.tsx
│   ├── Deposits.tsx
│   ├── FAQ.tsx
│   ├── ForgotPassword.tsx
│   ├── Investments.tsx
│   ├── Landing.tsx
│   ├── Login.tsx
│   ├── Notifications.tsx
│   ├── Plans.tsx
│   ├── Profile.tsx
│   ├── Referrals.tsx
│   ├── Register.tsx
│   ├── Transactions.tsx
│   └── Withdrawals.tsx
├── store/
│   └── useStore.ts
├── utils/
│   ├── cn.ts
│   └── helpers.ts
├── App.tsx
├── index.css
└── main.tsx
```

## 💰 Investment Plans

| Plan | Min Amount | Daily ROI | Duration | Total Return |
|------|-----------|-----------|----------|--------------|
| Starter | $100 | 2.5% | 30 days | 75% |
| Silver | $500 | 3% | 30 days | 90% |
| Gold | $2,000 | 5% | 30 days | 150% |
| Platinum | $5,000 | 7% | 30 days | 210% |

## 🤝 Referral Program

- **Level 1** (Direct): 10% commission
- **Level 2** (Sub-referral): 5% commission  
- **Level 3** (Extended): 2% commission

Commission is only awarded after referral makes a successful approved deposit.

## 🔒 Security Features

- JWT Authentication
- Password Hashing (simulated)
- Protected Routes
- Admin Role Protection
- Balance Audit Trail
- Transaction Logging
- Self-referral Prevention
- Negative Balance Prevention

## 🧪 System Verification

The admin panel includes an automated payment system verifier that checks:
- Deposit recording integrity
- Balance update accuracy
- Rejected deposit handling
- Transaction uniqueness
- Referral commission triggers
- Commission calculation accuracy
- Withdrawal deduction verification
- Negative balance prevention
- Self-referral prevention
- Transaction logging

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎨 Design Features

- Dark mode fintech theme
- Glassmorphism effects
- Gradient accents (Indigo/Purple)
- Smooth page transitions
- Hover animations
- Professional typography
- Status badges with colors
- Progress bars

## 📄 API Structure (Simulated)

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google OAuth
- `POST /api/auth/logout` - User logout

### Investments
- `GET /api/investments` - Get user investments
- `POST /api/investments` - Create investment
- `GET /api/plans` - Get investment plans

### Deposits
- `GET /api/deposits` - Get user deposits
- `POST /api/deposits` - Create deposit request
- `PUT /api/deposits/:id/approve` - Approve deposit (Admin)
- `PUT /api/deposits/:id/reject` - Reject deposit (Admin)

### Withdrawals
- `GET /api/withdrawals` - Get user withdrawals
- `POST /api/withdrawals` - Create withdrawal request
- `PUT /api/withdrawals/:id/approve` - Approve withdrawal (Admin)
- `PUT /api/withdrawals/:id/reject` - Reject withdrawal (Admin)

### Referrals
- `GET /api/referrals` - Get user referrals
- `GET /api/referrals/stats` - Get referral statistics

### Admin
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/status` - Update user status
- `POST /api/admin/balance/adjust` - Adjust user balance
- `GET /api/admin/audit-log` - Get audit logs
- `GET /api/admin/stats` - Get platform statistics

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
No environment variables required for frontend-only deployment.

### Hosting
The built files in `dist/` can be deployed to any static hosting:
- Vercel
- Netlify
- Railway
- AWS S3
- GitHub Pages

## 📝 License

This project is for demonstration purposes.

## 🤝 Support

For support, email support@primereturns.com or join our Discord community.
