const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

// Auth
export const authAPI = {
  signup: (body) => request('/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  getProfile: () => request('/auth/profile'),
  updateProfile: (body) => request('/auth/profile', { method: 'PUT', body: JSON.stringify(body) }),
};

// Scores
export const scoresAPI = {
  getAll: () => request('/scores'),
  create: (body) => request('/scores', { method: 'POST', body: JSON.stringify(body) }),
  update: (id, body) => request(`/scores/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (id) => request(`/scores/${id}`, { method: 'DELETE' }),
};

// Charities
export const charitiesAPI = {
  getAll: (params = '') => request(`/charities${params ? `?${params}` : ''}`),
  getOne: (id) => request(`/charities/${id}`),
  create: (body) => request('/charities', { method: 'POST', body: JSON.stringify(body) }),
  update: (id, body) => request(`/charities/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (id) => request(`/charities/${id}`, { method: 'DELETE' }),
};

// Subscriptions
export const subscriptionsAPI = {
  checkout: (planType) => request('/subscriptions/checkout', { method: 'POST', body: JSON.stringify({ planType }) }),
  portal: () => request('/subscriptions/portal', { method: 'POST' }),
  status: () => request('/subscriptions/status'),
  verify: () => request('/subscriptions/verify', { method: 'POST' }),
};

// Draws
export const drawsAPI = {
  getAll: () => request('/draws'),
  getLatest: () => request('/draws/latest'),
  getOne: (id) => request(`/draws/${id}`),
  simulate: (drawType) => request('/draws/simulate', { method: 'POST', body: JSON.stringify({ draw_type: drawType }) }),
  publish: (drawType) => request('/draws/publish', { method: 'POST', body: JSON.stringify({ draw_type: drawType }) }),
  getUserResults: () => request('/draws/user/results'),
};

// Winners
export const winnersAPI = {
  getAll: () => request('/winners'),
  uploadProof: async (winnerId, file) => {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('proof', file);
    const res = await fetch(`${API_URL}/winners/${winnerId}/proof`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
  },
  verify: (id, status) => request(`/winners/${id}/verify`, { method: 'PUT', body: JSON.stringify({ status }) }),
  payout: (id) => request(`/winners/${id}/payout`, { method: 'PUT' }),
};

// Admin
export const adminAPI = {
  getUsers: () => request('/admin/users'),
  getUser: (id) => request(`/admin/users/${id}`),
  updateUser: (id, body) => request(`/admin/users/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  updateScore: (id, body) => request(`/admin/scores/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  getReports: () => request('/admin/reports'),
};
