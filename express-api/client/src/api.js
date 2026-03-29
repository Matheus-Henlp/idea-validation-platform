const API_URL = 'http://localhost:5000'

export function setToken(token) {
  localStorage.setItem('token', token)
}

export function getToken() {
  return localStorage.getItem('token')
}

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(`${API_URL}${path}`, { ...options, headers })
  if (!res.ok) {
    let message = 'Request failed'
    try {
      const data = await res.json()
      message = data.message || message
    } catch {}
    throw new Error(message)
  }
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) return res.json()
  return res.text()
}

export const api = {
  login: (email, password) => request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (email, password) =>
    request('/api/auth/register', { method: 'POST', body: JSON.stringify({ email, password }) }),
  ideas: {
    list: () => request('/api/ideas'),
    create: (title, description) =>
      request('/api/ideas', { method: 'POST', body: JSON.stringify({ title, description }) }),
    get: (id) => request(`/api/ideas/${id}`),
  },
  feedback: {
    listByIdea: (ideaId) => request(`/api/feedback/${ideaId}`),
    add: (ideaId, rating, comment) =>
      request('/api/feedback', { method: 'POST', body: JSON.stringify({ ideaId, rating, comment }) }),
  },
}
