const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('pw_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers
  };

  const config = {
    ...options,
    headers
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  const response = await fetch(`${API_BASE}${endpoint}`, config);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `HTTP error! status: ${response.status}`);
  }

  return data;
}

export const api = {
  // Auth
  login: (credentials) => request('/auth/login', { method: 'POST', body: credentials }),
  getMe: () => request('/auth/me'),
  getDemoUsers: () => request('/auth/demo-users'),

  // Verticals
  getVerticals: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/verticals${query ? `?${query}` : ''}`);
  },
  getVerticalById: (id) => request(`/verticals/${id}`),
  getPitchPreview: (id, params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/verticals/${id}/pitch-preview${query ? `?${query}` : ''}`);
  },
  recommendVerticals: (profile) => request('/verticals/recommend', { method: 'POST', body: profile }),
  createVertical: (data) => request('/verticals', { method: 'POST', body: data }),
  updateVertical: (id, data) => request(`/verticals/${id}`, { method: 'PUT', body: data }),
  deleteVertical: (id) => request(`/verticals/${id}`, { method: 'DELETE' }),

  // Departments
  getDepartments: () => request('/departments'),
  getDepartmentById: (id) => request(`/departments/${id}`),

  // Counselors
  getCounselors: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/counselors${query ? `?${query}` : ''}`);
  },
  getCounselorById: (id) => request(`/counselors/${id}`),
  assignVerticals: (counselorId, verticalIds) => request('/counselors/assign-vertical', {
    method: 'POST',
    body: { id: counselorId, vertical_ids: verticalIds }
  }),

  // Toppers
  getToppers: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/toppers${query ? `?${query}` : ''}`);
  },
  getTopperById: (id) => request(`/toppers/${id}`),
  addTopper: (data) => request('/toppers', { method: 'POST', body: data }),
  updateTopper: (id, data) => request(`/toppers/${id}`, { method: 'PUT', body: data }),
  deleteTopper: (id) => request(`/toppers/${id}`, { method: 'DELETE' }),

  // Pitches
  getPitches: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/pitches${query ? `?${query}` : ''}`);
  },
  getPitchById: (id) => request(`/pitches/${id}`),
  createPitch: (data) => request('/pitches', { method: 'POST', body: data }),
  updatePitchStatus: (id, data) => request(`/pitches/${id}`, { method: 'PUT', body: data }),
  sharePitch: (id, channel = 'whatsapp') => request(`/pitches/${id}/share`, { method: 'POST', body: { channel } }),

  // Leads (CRM)
  getLeads: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/leads${query ? `?${query}` : ''}`);
  },
  getLeadById: (id) => request(`/leads/${id}`),
  createLead: (data) => request('/leads', { method: 'POST', body: data }),
  updateLead: (id, data) => request(`/leads/${id}`, { method: 'PUT', body: data }),
  deleteLead: (id) => request(`/leads/${id}`, { method: 'DELETE' }),

  // Market & Competitors
  getCompetitors: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/market/competitors${query ? `?${query}` : ''}`);
  },
  getMarketAnalysis: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/market/analysis${query ? `?${query}` : ''}`);
  },

  // Reports
  getDashboardStats: () => request('/reports/dashboard-stats'),
  getCounselorPerformance: () => request('/reports/counselor-performance'),
  getVerticalConversion: () => request('/reports/vertical-conversion'),
  getDepartmentRevenue: () => request('/reports/department-revenue'),
  getLeadFunnel: () => request('/reports/lead-funnel'),

  // PHYSICS WALLAH (PW) BATCHES & BENCHMARKING (Section 7)
  getPWBatches: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/pw-batches${query ? `?${query}` : ''}`);
  },
  getPWBatchById: (id) => request(`/pw-batches/${id}`),
  createPWBatch: (data) => request('/pw-batches', { method: 'POST', body: data }),
  updatePWBatch: (id, data) => request(`/pw-batches/${id}`, { method: 'PUT', body: data }),
  deletePWBatch: (id) => request(`/pw-batches/${id}`, { method: 'DELETE' }),

  // PW Scholarship
  getPWScholarshipInfo: () => request('/pw-scholarship/info'),
  checkPWScholarshipEligibility: (data) => request('/pw-scholarship/check-eligibility', { method: 'POST', body: data }),

  // PW Comparison
  getPWComparison: (verticalId) => request(`/pw-comparison/${verticalId}`),
  calculatePWAdvantage: (data) => request('/pw-comparison/calculate-advantage', { method: 'POST', body: data }),

  // PW Recommendation
  recommendPWBatch: (profile) => request('/pw-recommend', { method: 'POST', body: profile }),
  quickRecommendPWBatch: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/pw-recommend/quick${query ? `?${query}` : ''}`);
  },

  // PW Analytics
  getPWAnalytics: () => request('/pw-analytics'),

  // AI COUNSELLOR RECOMMENDATION & PITCHING STUDIO (35-Section Master Prompt)
  analyzeStudent: (profile) => request('/recommendations/analyze', { method: 'POST', body: profile }),
  evaluateDirectFit: (verticalId, profile) => request('/recommendations/direct-fit', { method: 'POST', body: { verticalId, studentProfile: profile } }),
  compareVerticalsAI: (verticalIds, profile) => request('/recommendations/compare', { method: 'POST', body: { verticalIds, studentProfile: profile } }),
  generateAiPitch: (data) => request('/recommendations/pitch', { method: 'POST', body: data }),
  generateObjections: (data) => request('/recommendations/objections', { method: 'POST', body: data }),
  savePitchToHistory: (data) => request('/recommendations/save-pitch', { method: 'POST', body: data }),
  getPitchHistory: () => request('/recommendations/pitch-history'),
  importAdminData: (data) => request('/admin/data-import', { method: 'POST', body: data })
};
