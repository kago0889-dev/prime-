// ===========================================
// Prime Returns API Service
// Production Backend Integration
// ===========================================

const API_BASE_URL = '/api';

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiService {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('auth_token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
      ...options.headers,
    };

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return { success: true, data };
    } catch (error: any) {
      console.error(`API Error [${endpoint}]:`, error);
      return { success: false, error: error.message };
    }
  }

  // Auth endpoints
  async login(email: string, password: string) {
    const result = await this.request<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (result.success && result.data) {
      this.token = result.data.token;
      localStorage.setItem('auth_token', result.data.token);
    }
    return result;
  }

  async register(data: { name: string; email: string; phone: string; password: string; referralCode?: string }) {
    const result = await this.request<{ token: string; user: any }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (result.success && result.data) {
      this.token = result.data.token;
      localStorage.setItem('auth_token', result.data.token);
    }
    return result;
  }

  async googleAuth(credential: string, referralCode?: string) {
    const result = await this.request<{ token: string; user: any }>('/auth/google', {
      method: 'POST',
      body: JSON.stringify({ credential, referralCode }),
    });
    if (result.success && result.data) {
      this.token = result.data.token;
      localStorage.setItem('auth_token', result.data.token);
    }
    return result;
  }

  async forgotPassword(email: string) {
    return this.request('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async resetPassword(token: string, password: string) {
    return this.request('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, password }),
    });
  }

  async getProfile() {
    return this.request<any>('/auth/profile');
  }

  async updateProfile(data: any) {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Investment endpoints
  async getInvestmentPlans() {
    return this.request<any[]>('/investments/plans');
  }

  async getInvestments() {
    return this.request<any[]>('/investments');
  }

  async createInvestment(planId: string, amount: number) {
    return this.request('/investments', {
      method: 'POST',
      body: JSON.stringify({ planId, amount }),
    });
  }

  // Deposit endpoints
  async getDeposits() {
    return this.request<any[]>('/deposits');
  }

  async initializePayment(amount: number, method: string, email: string) {
    return this.request<{ reference: string; authorization_url?: string }>('/payments/initialize', {
      method: 'POST',
      body: JSON.stringify({ amount, method, email }),
    });
  }

  async verifyPayment(reference: string) {
    return this.request<{ status: string; amount: number }>('/payments/verify', {
      method: 'POST',
      body: JSON.stringify({ reference }),
    });
  }

  async initiateMpesaPayment(phone: string, amount: number) {
    return this.request<{ checkoutRequestId: string }>('/payments/mpesa/stkpush', {
      method: 'POST',
      body: JSON.stringify({ phone, amount }),
    });
  }

  async checkMpesaStatus(checkoutRequestId: string) {
    return this.request<{ status: string; reference?: string }>('/payments/mpesa/status', {
      method: 'POST',
      body: JSON.stringify({ checkoutRequestId }),
    });
  }

  // Withdrawal endpoints
  async getWithdrawals() {
    return this.request<any[]>('/withdrawals');
  }

  async createWithdrawal(amount: number, method: string, walletAddress: string) {
    return this.request('/withdrawals', {
      method: 'POST',
      body: JSON.stringify({ amount, method, walletAddress }),
    });
  }

  // Referral endpoints
  async getReferrals() {
    return this.request<any[]>('/referrals');
  }

  async getReferralStats() {
    return this.request<any>('/referrals/stats');
  }

  // Transaction endpoints
  async getTransactions(filters?: { type?: string; status?: string; page?: number }) {
    const queryParams = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) queryParams.append(key, String(value));
      });
    }
    return this.request<any[]>(`/transactions?${queryParams.toString()}`);
  }

  // Notification endpoints
  async getNotifications() {
    return this.request<any[]>('/notifications');
  }

  async markNotificationRead(id: string) {
    return this.request(`/notifications/${id}/read`, { method: 'PUT' });
  }

  async markAllNotificationsRead() {
    return this.request('/notifications/read-all', { method: 'PUT' });
  }

  // Admin endpoints
  async getAdminStats() {
    return this.request<any>('/admin/stats');
  }

  async getUsers() {
    return this.request<any[]>('/admin/users');
  }

  async updateUserStatus(userId: string, status: string) {
    return this.request(`/admin/users/${userId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async getPendingDeposits() {
    return this.request<any[]>('/admin/deposits/pending');
  }

  async approveDeposit(id: string) {
    return this.request(`/admin/deposits/${id}/approve`, { method: 'PUT' });
  }

  async rejectDeposit(id: string, reason: string) {
    return this.request(`/admin/deposits/${id}/reject`, {
      method: 'PUT',
      body: JSON.stringify({ reason }),
    });
  }

  async getPendingWithdrawals() {
    return this.request<any[]>('/admin/withdrawals/pending');
  }

  async approveWithdrawal(id: string) {
    return this.request(`/admin/withdrawals/${id}/approve`, { method: 'PUT' });
  }

  async rejectWithdrawal(id: string, reason: string) {
    return this.request(`/admin/withdrawals/${id}/reject`, {
      method: 'PUT',
      body: JSON.stringify({ reason }),
    });
  }

  async adjustBalance(userId: string, data: { field: string; action: string; amount: number; reason: string }) {
    return this.request(`/admin/users/${userId}/adjust`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getAuditLogs() {
    return this.request<any[]>('/admin/audit-logs');
  }

  // Health check
  async healthCheck() {
    return this.request<{ status: string; database: string; version: string }>('/health');
  }

  // Logout
  logout() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }
}

export const api = new ApiService();
export default api;
