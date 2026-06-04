/**
 * API client for Career Path AI Backend.
 * Handles communication with the FastAPI backend for resume analysis and auth.
 */

const rawApiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
const API_BASE = rawApiBase.endsWith('/') ? rawApiBase.slice(0, -1) : rawApiBase

// Helper to get stored auth token
const getToken = () => localStorage.getItem('token')

/**
 * Analyze resume text using the backend ML model.
 *
 * @param {string} resumeText - Plain text resume content
 * @param {number} topK - Number of top career matches to return (default: 5)
 * @param {string} locale - ISO 639-1 locale code (default: 'en')
 * @returns {Promise<object>} Analysis results matching frontend component format
 */
export async function analyzeResume(resumeText, topK = 5, locale = 'en') {
  const headers = { 'Content-Type': 'application/json' }
  const token = getToken()
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE}/api/v1/analyze`, {
    method: 'POST',
    headers: headers,
    body: JSON.stringify({
      resume_text: resumeText,
      top_k: topK,
      locale: locale,
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: 'Server error' }))
    let message = `HTTP ${response.status}`
    if (typeof err.detail === 'string') {
      message = err.detail
    } else if (Array.isArray(err.detail)) {
      message = err.detail.map(e => e.msg || e.message || JSON.stringify(e)).join('; ')
    }
    throw new Error(message)
  }

  return response.json()
}

/**
 * Check backend health status.
 *
 * @returns {Promise<object>} Health status object
 */
export async function checkHealth() {
  const response = await fetch(`${API_BASE}/api/v1/health`)
  if (!response.ok) throw new Error('Backend unavailable')
  return response.json()
}

// ── Authentication APIs ──────────────────────────────────────

/**
 * Register a new user.
 */
export async function register(email, password) {
  const response = await fetch(`${API_BASE}/api/v1/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.detail || 'Registrasi gagal.')
  }
  return data
}

/**
 * Log in a user and save token to localStorage.
 */
export async function login(email, password) {
  const response = await fetch(`${API_BASE}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.detail || 'Login gagal.')
  }

  // Save token to localStorage
  if (data.access_token) {
    localStorage.setItem('token', data.access_token)
    localStorage.setItem('userEmail', email)
  }
  return data
}

/**
 * Get current authenticated user profile.
 */
export async function getProfile() {
  const token = getToken()
  if (!token) return null

  const response = await fetch(`${API_BASE}/api/v1/auth/me`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })

  if (!response.ok) {
    // If token is invalid or expired, clear it
    logout()
    throw new Error('Sesi kedaluwarsa. Silakan login kembali.')
  }

  return response.json()
}

/**
 * Clear authentication session.
 */
export function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('userEmail')
}

// ── History APIs ─────────────────────────────────────────────

/**
 * Get current user's search history.
 */
export async function getHistory() {
  const token = getToken()
  if (!token) throw new Error('Silakan login terlebih dahulu.')

  const response = await fetch(`${API_BASE}/api/v1/history`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })

  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new Error(data.detail || 'Gagal mengambil riwayat.')
  }

  return response.json()
}
