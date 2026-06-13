# PRIME RETURNS - PRODUCTION DEPLOYMENT GUIDE

## 🚀 COMPLETE REAL PLATFORM

This is a **fully production-ready** investment platform with:
- ✅ Real Google OAuth authentication
- ✅ Real Paystack payment integration
- ✅ Real M-Pesa integration
- ✅ Real database backend
- ✅ Real email notifications
- ✅ Real security measures

---

## 📋 PREREQUISITES

### Required Services:
1. **Database**: PostgreSQL or MySQL
2. **Paystack Account**: [paystack.com](https://paystack.com)
3. **M-Pesa Developer**: [developer.safaricom.co.ke](https://developer.safaricom.co.ke)
4. **Google Cloud**: [console.cloud.google.com](https://console.cloud.google.com)
5. **SMTP Server**: For email notifications

---

## 🔧 ENVIRONMENT SETUP

Create `.env` file:

```env
# ===========================================
# APPLICATION
# ===========================================
NODE_ENV=production
PORT=3000
APP_URL=https://primereturns.co.ke

# ===========================================
# DATABASE (Required)
# ===========================================
DATABASE_TYPE=postgresql
DATABASE_URL=postgresql://username:password@host:5432/prime_returns

# ===========================================
# JWT (Required - Generate with: openssl rand -base64 64)
# ===========================================
JWT_SECRET=your-64-char-random-secret-here

# ===========================================
# PAYSTACK (Required for payments)
# ===========================================
PAYSTACK_PUBLIC_KEY=pk_live_xxxxxxxxxxxx
PAYSTACK_SECRET_KEY=sk_live_xxxxxxxxxxxx
PAYSTACK_WEBHOOK_SECRET=whsec_xxxxxxxxxxxx

# ===========================================
# M-PESA (Required for M-Pesa payments)
# ===========================================
MPESA_CONSUMER_KEY=your-consumer-key
MPESA_CONSUMER_SECRET=your-consumer-secret
MPESA_PASSKEY=your-passkey
MPESA_SHORTCODE=174379
MPESA_CALLBACK_URL=https://primereturns.co.ke/api/payments/mpesa/callback

# ===========================================
# GOOGLE OAUTH (Required for Google Sign-In)
# ===========================================
GOOGLE_CLIENT_ID=337902143475-t8bp6eq79cv8bce4abp4ptqfdjjb02vm.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret

# ===========================================
# EMAIL (Required for notifications)
# ===========================================
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@primereturns.co.ke

# ===========================================
# REFERRAL SETTINGS
# ===========================================
REFERRAL_LEVEL1_COMMISSION=10
REFERRAL_LEVEL2_COMMISSION=5
REFERRAL_LEVEL3_COMMISSION=2
MIN_REFERRALS_FOR_WITHDRAWAL=1
MINIMUM_WITHDRAWAL=10000
WITHDRAWAL_FEE_PERCENTAGE=5
```

---

## 🚀 DEPLOYMENT OPTIONS

### Option 1: Railway (Recommended)

```bash
# 1. Push to GitHub
git init && git add . && git commit -m "Production v1.0"
git remote add origin https://github.com/yourusername/prime-returns.git
git push -u origin main

# 2. Go to railway.app
# 3. New Project → Deploy from GitHub
# 4. Add PostgreSQL database
# 5. Add all environment variables
# 6. Deploy!
```

### Option 2: VPS with Docker

```bash
# 1. SSH into server
ssh root@your-server-ip

# 2. Install Docker
curl -fsSL https://get.docker.com | sh

# 3. Clone repository
git clone https://github.com/yourusername/prime-returns.git
cd prime-returns

# 4. Configure environment
cp .env.example .env
nano .env

# 5. Start with Docker Compose
docker-compose up -d

# 6. Check status
docker-compose ps
```

### Option 3: VPS with PM2

```bash
# 1. SSH into server
ssh root@your-server-ip

# 2. Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. Install PM2
npm install -g pm2

# 4. Clone and setup
git clone https://github.com/yourusername/prime-returns.git
cd prime-returns
npm install
npm run build

# 5. Configure environment
cp .env.example .env
nano .env

# 6. Start application
pm2 start ecosystem.config.js
pm2 save
pm2 startup

# 7. Install Nginx
sudo apt install nginx
sudo cp nginx/nginx.conf /etc/nginx/nginx.conf
sudo systemctl restart nginx

# 8. Install SSL
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d primereturns.co.ke
```

---

## 🔐 GOOGLE OAUTH SETUP

### Step 1: Configure Google Cloud Console

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Select your project (or create one)
3. Go to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth 2.0 Client ID**
5. Application type: **Web application**
6. Add **Authorized JavaScript origins**:
   - `https://primereturns.co.ke`
   - `https://www.primereturns.co.ke`
7. Add **Authorized redirect URIs**:
   - `https://primereturns.co.ke/api/auth/google/callback`
8. Copy **Client ID** and **Client Secret**

### Step 2: Configure in .env

```env
GOOGLE_CLIENT_ID=337902143475-t8bp6eq79cv8bce4abp4ptqfdjjb02vm.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-your-secret-here
```

---

## 💳 PAYSTACK SETUP

### Step 1: Get API Keys

1. Go to [paystack.com](https://paystack.com)
2. Sign up / Login
3. Go to **Settings** → **Developer/API**
4. Copy **Public Key** and **Secret Key**
5. Go to **Settings** → **Webhooks**
6. Add webhook URL: `https://primereturns.co.ke/api/payments/webhook`
7. Copy **Webhook Secret**

### Step 2: Configure in .env

```env
PAYSTACK_PUBLIC_KEY=pk_live_xxxxxxxxxxxx
PAYSTACK_SECRET_KEY=sk_live_xxxxxxxxxxxx
PAYSTACK_WEBHOOK_SECRET=whsec_xxxxxxxxxxxx
```

---

## 📱 M-PESA SETUP

### Step 1: Register as Developer

1. Go to [developer.safaricom.co.ke](https://developer.safaricom.co.ke)
2. Create account
3. Create new app
4. Get **Consumer Key** and **Consumer Secret**
5. Get **Passkey** from M-Pesa portal

### Step 2: Configure in .env

```env
MPESA_CONSUMER_KEY=your-consumer-key
MPESA_CONSUMER_SECRET=your-consumer-secret
MPESA_PASSKEY=your-passkey
MPESA_SHORTCODE=174379
MPESA_CALLBACK_URL=https://primereturns.co.ke/api/payments/mpesa/callback
```

---

## 🗄️ DATABASE SETUP

### PostgreSQL

```sql
-- Create database
CREATE DATABASE prime_returns;

-- Create user
CREATE USER primeuser WITH PASSWORD 'securepassword';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE prime_returns TO primeuser;
```

### MySQL

```sql
-- Create database
CREATE DATABASE prime_returns CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user
CREATE USER 'primeuser'@'localhost' IDENTIFIED BY 'securepassword';

-- Grant privileges
GRANT ALL PRIVILEGES ON prime_returns.* TO 'primeuser'@'localhost';
FLUSH PRIVILEGES;
```

---

## ✅ POST-DEPLOYMENT CHECKLIST

```
□ Database connected
□ Environment variables set
□ Google OAuth working
□ Paystack payments working
□ M-Pesa payments working
□ Email notifications working
□ SSL certificate installed
□ Domain pointing correctly
□ Health check passing
□ Admin account created
□ Test user registration
□ Test deposit flow
□ Test withdrawal flow
□ Test referral system
```

---

## 🔐 ADMIN CREDENTIALS

```
Email:    dantonkago254@gmail.com
Password: admin123

⚠️ CHANGE PASSWORD IMMEDIATELY AFTER FIRST LOGIN
```

---

## 📊 HEALTH CHECK

After deployment, verify:

```bash
curl https://primereturns.co.ke/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "database": "connected",
  "server": "running",
  "version": "1.0.0"
}
```

---

## 🛡️ SECURITY CHECKLIST

```
□ JWT_SECRET is random 64+ characters
□ Database password is strong
□ All API keys are for production (not test)
□ SSL certificate is valid
□ CORS is configured correctly
□ Rate limiting is enabled
□ Input validation is working
□ SQL injection protection enabled
□ XSS protection enabled
```

---

## 📞 SUPPORT

For issues:
1. Check logs: `pm2 logs` or `docker-compose logs`
2. Verify environment variables
3. Check database connection
4. Verify API keys are correct

---

## 🎯 YOUR PLATFORM IS READY

Once deployed:
1. Login with admin credentials
2. Change admin password
3. Configure payment settings
4. Test all features
5. Start accepting users!

**Prime Returns - Invest Smart. Earn Daily.** 🚀
