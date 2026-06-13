# Prime Returns Deployment Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Railway Deployment](#railway-deployment)
4. [HostPinnacle Deployment](#hostpinnacle-deployment)
5. [VPS/Dedicated Server Deployment](#vpsdedicated-server-deployment)
6. [Docker Deployment](#docker-deployment)
7. [Domain Configuration](#domain-configuration)
8. [SSL Configuration](#ssl-configuration)
9. [Database Setup](#database-setup)
10. [Health Checks](#health-checks)
11. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### System Requirements
- **Node.js**: 20.x or higher
- **npm**: 9.x or higher
- **Database**: PostgreSQL 14+, MySQL 8+, or MariaDB 10.6+
- **RAM**: Minimum 1GB, Recommended 2GB+
- **Storage**: Minimum 10GB

### Required Accounts
- Domain name (e.g., primereturns.co.ke)
- Hosting account (Railway, HostPinnacle, or VPS)
- Google Cloud Console account (for OAuth)
- Payment provider account (Financial Link or M-Pesa)

---

## Environment Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/prime-returns.git
cd prime-returns
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Application
NODE_ENV=production
PORT=3000
APP_URL=https://primereturns.co.ke

# Database
DATABASE_TYPE=postgresql
DATABASE_URL=postgresql://username:password@host:5432/prime_returns

# JWT (Generate a strong secret)
JWT_SECRET=your-64-character-random-string-here

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret

# URLs
FRONTEND_URL=https://primereturns.co.ke
BACKEND_URL=https://api.primereturns.co.ke
```

### 4. Generate JWT Secret
```bash
# Linux/Mac
openssl rand -base64 64

# Or use Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"
```

### 5. Build the Application
```bash
npm run build
```

---

## Railway Deployment

### Step 1: Create Railway Account
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Create a new project

### Step 2: Add PostgreSQL Database
1. Click "+ New" → "Database" → "PostgreSQL"
2. Note the connection string

### Step 3: Deploy from GitHub
1. Click "+ New" → "GitHub Repo"
2. Select your repository
3. Railway will auto-detect the configuration

### Step 4: Configure Environment Variables
In Railway dashboard → Variables:

```
NODE_ENV=production
PORT=3000
DATABASE_URL=${{Postgres.DATABASE_URL}}
JWT_SECRET=your-generated-secret
FRONTEND_URL=https://your-app.up.railway.app
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
```

### Step 5: Configure Health Check
In Railway dashboard → Settings → Health Check:
- **Path**: `/health`
- **Timeout**: 10 seconds

### Step 6: Generate Domain
1. Go to Settings → Networking
2. Click "Generate Domain"
3. Note your app URL (e.g., `prime-returns.up.railway.app`)

### Step 7: Verify Deployment
```bash
curl https://your-app.up.railway.app/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0",
  "services": {
    "database": "connected",
    "server": "running"
  }
}
```

---

## HostPinnacle Deployment

### Option A: Shared Hosting (Static Site)

#### Step 1: Build the Frontend
```bash
npm run build
```

#### Step 2: Upload Files
1. Login to HostPinnacle cPanel
2. Go to File Manager
3. Navigate to `public_html`
4. Upload all files from `dist/` folder

#### Step 3: Configure .htaccess
Create `.htaccess` in `public_html`:

```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Enable Gzip Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Cache Static Assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/html "access 0 seconds"
</IfModule>

# Security Headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
```

### Option B: VPS/Cloud Hosting (Full Stack)

#### Step 1: Access VPS via SSH
```bash
ssh root@your-server-ip
```

#### Step 2: Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Step 3: Install PM2
```bash
npm install -g pm2
```

#### Step 4: Clone and Setup
```bash
cd /var/www
git clone https://github.com/yourusername/prime-returns.git
cd prime-returns
npm install
cp .env.example .env
nano .env  # Configure your environment
npm run build
```

#### Step 5: Start with PM2
```bash
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup
```

#### Step 6: Install Nginx
```bash
sudo apt install nginx
```

#### Step 7: Configure Nginx
```bash
sudo nano /etc/nginx/sites-available/prime-returns
```

Paste the Nginx configuration from `nginx/nginx.conf`.

```bash
sudo ln -s /etc/nginx/sites-available/prime-returns /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## Docker Deployment

### Quick Start
```bash
# Clone repository
git clone https://github.com/yourusername/prime-returns.git
cd prime-returns

# Configure environment
cp .env.example .env
nano .env

# Start with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop services
docker-compose down
```

### Build Custom Image
```bash
docker build -t prime-returns .
docker run -p 3000:3000 --env-file .env prime-returns
```

---

## Domain Configuration

### DNS Records

Add these DNS records for `primereturns.co.ke`:

| Type | Name | Value | TTL |
|------|------|-------|-----|
| A | @ | Your Server IP | 3600 |
| A | www | Your Server IP | 3600 |
| A | app | Your Server IP | 3600 |
| A | api | Your Server IP | 3600 |
| CNAME | www | primereturns.co.ke | 3600 |

### Custom Domain on Railway
1. Go to Railway Dashboard → Settings → Domains
2. Click "Custom Domain"
3. Enter your domain
4. Add the CNAME record Railway provides

### Custom Domain on HostPinnacle
1. Login to cPanel
2. Go to "Domains" or "Addon Domains"
3. Add your domain
4. Point DNS to HostPinnacle nameservers

---

## SSL Configuration

### Let's Encrypt (Free)

#### For VPS:
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get Certificate
sudo certbot --nginx -d primereturns.co.ke -d www.primereturns.co.ke

# Auto-renew
sudo certbot renew --dry-run
```

#### For HostPinnacle:
1. Login to cPanel
2. Go to "SSL/TLS" or "Let's Encrypt"
3. Select your domain
4. Click "Issue" or "Install"

### Cloudflare SSL
1. Add your domain to Cloudflare
2. Update nameservers
3. Go to SSL/TLS → Overview
4. Select "Full (Strict)"
5. Enable "Always Use HTTPS"

---

## Database Setup

### PostgreSQL

#### Create Database
```sql
CREATE DATABASE prime_returns;
CREATE USER primeuser WITH PASSWORD 'securepassword';
GRANT ALL PRIVILEGES ON DATABASE prime_returns TO primeuser;
```

#### Run Migrations
```bash
npx prisma migrate deploy
```

### MySQL/MariaDB

#### Create Database
```sql
CREATE DATABASE prime_returns CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'primeuser'@'localhost' IDENTIFIED BY 'securepassword';
GRANT ALL PRIVILEGES ON prime_returns.* TO 'primeuser'@'localhost';
FLUSH PRIVILEGES;
```

#### Update .env for MySQL
```env
DATABASE_TYPE=mysql
DATABASE_URL=mysql://primeuser:securepassword@localhost:3306/prime_returns
```

---

## Health Checks

### Manual Health Check
```bash
curl https://primereturns.co.ke/health
```

### Expected Response
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0",
  "uptime": 3600,
  "services": {
    "database": "connected",
    "server": "running",
    "storage": "available"
  },
  "environment": "production"
}
```

### Automated Monitoring
Use services like:
- UptimeRobot (free)
- Pingdom
- StatusCake

Configure to check `/health` endpoint every 5 minutes.

---

## Troubleshooting

### Common Issues

#### 1. Application Won't Start
```bash
# Check logs
pm2 logs prime-returns

# Or with Docker
docker-compose logs app
```

**Common causes:**
- Missing environment variables
- Database connection failed
- Port already in use

#### 2. Database Connection Failed
```bash
# Test connection
psql $DATABASE_URL

# Or for MySQL
mysql -u primeuser -p prime_returns
```

**Solutions:**
- Verify DATABASE_URL is correct
- Check database server is running
- Verify user permissions
- Check firewall settings

#### 3. Static Files Not Loading
**Solutions:**
- Verify `dist/` folder exists
- Check Nginx root directory
- Verify file permissions
- Clear browser cache

#### 4. API Routes 404
**Solutions:**
- Check Nginx proxy configuration
- Verify backend is running
- Check API routes in application

#### 5. SSL Certificate Issues
```bash
# Check certificate
openssl s_client -connect primereturns.co.ke:443

# Renew Let's Encrypt
sudo certbot renew
```

#### 6. Railway Deployment Stuck
**Solutions:**
- Check build logs for errors
- Verify all environment variables set
- Ensure health check endpoint works
- Check Dockerfile CMD/ENTRYPOINT

### Debug Mode
```bash
# Enable debug logging
LOG_LEVEL=debug pm2 restart prime-returns

# View real-time logs
pm2 logs prime-returns --lines 100
```

---

## Production Checklist

Before going live, verify:

- [ ] Environment variables configured
- [ ] Database connected and migrated
- [ ] SSL certificate installed
- [ ] Domain pointing correctly
- [ ] Health check passing
- [ ] Frontend loading correctly
- [ ] API endpoints working
- [ ] Authentication working
- [ ] Payments working
- [ ] Email notifications working
- [ ] Backups configured
- [ ] Monitoring enabled
- [ ] Error logging active

---

## Support

For deployment support:
- **Email**: support@primereturns.co.ke
- **Documentation**: [docs.primereturns.co.ke](https://docs.primereturns.co.ke)
- **GitHub Issues**: [github.com/prime-returns/issues](https://github.com/prime-returns/issues)

---

## Quick Reference

### Commands
```bash
# Development
npm run dev

# Build
npm run build

# Production start
npm start

# PM2 commands
pm2 start ecosystem.config.js
pm2 stop prime-returns
pm2 restart prime-returns
pm2 logs prime-returns
pm2 status

# Docker commands
docker-compose up -d
docker-compose down
docker-compose logs -f
docker-compose ps

# Database
npx prisma migrate deploy
npx prisma studio
```

### Environment Variables Reference
| Variable | Required | Description |
|----------|----------|-------------|
| NODE_ENV | Yes | `production` or `development` |
| PORT | Yes | Server port (default: 3000) |
| DATABASE_URL | Yes | Database connection string |
| JWT_SECRET | Yes | Secret for JWT signing |
| FRONTEND_URL | Yes | Frontend URL for CORS |
| BACKEND_URL | No | Backend URL |
| GOOGLE_CLIENT_ID | No | Google OAuth client ID |
| GOOGLE_CLIENT_SECRET | No | Google OAuth secret |
