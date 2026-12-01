import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Store for Clerk session token
let clerkSessionToken = null

export const setClerkToken = (token) => {
  clerkSessionToken = token
}

// Request interceptor to add Clerk auth token
api.interceptors.request.use(
  (config) => {
    if (clerkSessionToken) {
      config.headers.Authorization = `Bearer ${clerkSessionToken}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - redirect to sign in
      window.location.href = '/sign-in'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', new URLSearchParams(data), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  }),
  me: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
}

// Projects API
export const projectsAPI = {
  list: (params) => api.get('/projects/', { params }),
  get: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects/', data),
  update: (id, data) => api.patch(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
  cancel: (id) => api.post(`/projects/${id}/cancel`),
  getStatus: (id) => api.get(`/projects/${id}/status`),
}

// Documents API
export const documentsAPI = {
  download: (id) => api.get(`/documents/${id}/download`, { responseType: 'blob' }),
  preview: (id) => api.get(`/documents/${id}/preview`),
  metadata: (id) => api.get(`/documents/${id}/metadata`),
}

// Analytics API
export const analyticsAPI = {
  dashboard: () => api.get('/analytics/dashboard'),
  usage: () => api.get('/analytics/usage'),
}

export default api

