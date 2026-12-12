import axios from 'axios'

// All requests go to Vite dev server which proxies /api → http://localhost:8080
// This eliminates CORS issues entirely without touching the backend.
const api = axios.create()

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

/* ── Auth ──────────────────────────────────────────────────────
   POST /api/auth/login
   Body:     { email, password }
   Response: { token: "...", message: "Login successful" }
*/
export const login = (email, password) =>
  axios.post('/api/auth/login', { email, password })

/* ── Expenses ──────────────────────────────────────────────────
   GET    /api/expenses
   POST   /api/expenses?categoryId=1&paymentMethodId=1   ← @RequestParam
   PUT    /api/expenses/{id}?categoryId=1&paymentMethodId=1
   DELETE /api/expenses/{id}
   Body fields: { title, amount, description, date }
*/
export const getExpenses = () =>
  api.get('/api/expenses')

export const createExpense = ({ title, amount, description, date, categoryId, paymentMethodId }) =>
  api.post('/api/expenses', { title, amount, description, date }, {
    params: { categoryId, paymentMethodId },
  })

export const updateExpense = (id, { title, amount, description, date, categoryId, paymentMethodId }) =>
  api.put(`/api/expenses/${id}`, { title, amount, description, date }, {
    params: { categoryId, paymentMethodId },
  })

export const deleteExpense = (id) =>
  api.delete(`/api/expenses/${id}`)

/* ── Categories ────────────────────────────────────────────────
   GET  /api/categories       → [{ id, name }, ...]
   POST /api/categories       body: { name }
*/
export const getCategories  = ()     => api.get('/api/categories')
export const createCategory = (data) => api.post('/api/categories', data)

/* ── Payment Methods ───────────────────────────────────────────
   GET /api/payment-methods   → [{ id, name }, ...]
*/
export const getPaymentMethods = () => api.get('/api/payment-methods')
