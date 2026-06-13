# ===========================================
# Prime Returns Dockerfile
# Multi-stage build for production
# ===========================================

# Stage 1: Build frontend
FROM node:20-alpine AS frontend-builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build frontend
RUN npm run build

# Stage 2: Production
FROM node:20-alpine AS production

# Install PM2 globally
RUN npm install -g pm2

# Create app directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production && npm cache clean --force

# Copy built frontend from builder stage
COPY --from=frontend-builder /app/dist ./dist

# Copy source code
COPY . .

# Create necessary directories
RUN mkdir -p uploads logs backups

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S primeuser -u 1001

# Set ownership
RUN chown -R primeuser:nodejs /app
USER primeuser

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

# Start application with PM2
CMD ["pm2-runtime", "ecosystem.config.js"]
