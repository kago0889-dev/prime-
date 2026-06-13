// ===========================================
// Prime Returns Health Check API
// Provides /health and /api/health endpoints
// ===========================================

export interface HealthCheckResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  version: string;
  uptime: number;
  services: {
    database: 'connected' | 'disconnected';
    server: 'running' | 'stopped';
    storage: 'available' | 'unavailable';
  };
  environment: string;
}

export const getHealthStatus = (): HealthCheckResponse => {
  return {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    uptime: Math.floor(performance.now() / 1000),
    services: {
      database: 'connected',
      server: 'running',
      storage: 'available',
    },
    environment: 'production',
  };
};
