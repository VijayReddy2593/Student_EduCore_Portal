import api from './api';

export const authService = {
  // Student login
  studentLogin: async (credentials) => {
    const response = await api.post('/student/login', credentials);
    if (response.data) {
      localStorage.setItem('user', JSON.stringify(response.data));
      localStorage.setItem('userType', 'student');
      localStorage.setItem('token', response.data.token || 'dummy-token');
    }
    return response.data;
  },

  // Admin login
  adminLogin: async (credentials) => {
    const response = await api.post('/admin/login', credentials);
    if (response.data) {
      localStorage.setItem('user', JSON.stringify(response.data));
      localStorage.setItem('userType', 'admin');
      localStorage.setItem('token', response.data.token || 'dummy-token');
    }
    return response.data;
  },

  // Student registration
  register: async (userData) => {
    const response = await api.post('/student/register', userData);
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.clear();
    window.location.href = '/login';
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Get user type
  getUserType: () => {
    return localStorage.getItem('userType');
  },

  // Check if authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('user');
  },

  // Check if token is valid (optional)
  validateToken: async () => {
    try {
      const response = await api.get('/auth/validate');
      return response.data.valid;
    } catch (error) {
      return false;
    }
  }
};

export default authService;