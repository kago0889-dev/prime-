// ===========================================
// Prime Returns PM2 Configuration
// For HostPinnacle VPS and Railway deployment
// ===========================================

module.exports = {
  apps: [
    {
      name: 'prime-returns',
      script: 'dist/server/index.js',
      instances: 'max',
      exec_mode: 'cluster',
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      max_restarts: 10,
      min_uptime: '10s',
      listen_timeout: 10000,
      kill_timeout: 5000,
    },
  ],

  deploy: {
    production: {
      user: 'primeuser',
      host: 'your-server-ip',
      ref: 'origin/main',
      repo: 'git@github.com:yourusername/prime-returns.git',
      path: '/var/www/prime-returns',
      'pre-deploy-local': '',
      'post-deploy': 'npm install && npm run build && pm2 reload ecosystem.config.js --env production',
      'pre-setup': '',
      ssh_options: 'StrictHostKeyChecking=no',
    },
  },
};
