import { useState } from 'react'
import { login } from '../api/expenseApi'
import axios from 'axios'

export default function LoginPage({ onLogin }) {
  const [tab, setTab]         = useState('login')   // 'login' | 'register'
  const [form, setForm]       = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const switchTab = (t) => { setTab(t); setError(''); setSuccess(''); setForm({ name: '', email: '', password: '' }) }

  // ── Login ──────────────────────────────────────────────────
  const handleLogin = async (e) => {
    e.preventDefault()
    setError(''); setSuccess('')
    if (!form.email || !form.password) { setError('Email and password are required.'); return }
    setLoading(true)
    try {
      const res   = await login(form.email, form.password)
      const token = res.data.token
      if (!token) throw new Error('No token received')
      localStorage.setItem('token', token)
      localStorage.setItem('userEmail', form.email)
      onLogin({ email: form.email })
    } catch (err) {
      // Spring Boot 500 error body: { message: "User not found" / "Invalid password" }
      const msg = err.response?.data?.message || err.response?.data?.error || 'Login failed. Check your credentials.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  // ── Register ───────────────────────────────────────────────
  const handleRegister = async (e) => {
    e.preventDefault()
    setError(''); setSuccess('')
    if (!form.name || !form.email || !form.password) { setError('All fields are required.'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return }
    setLoading(true)
    try {
      // POST /api/auth/register  body: { name, email, password }
      // Response: plain string "Registration successful"
      await axios.post('/api/auth/register', { name: form.name, email: form.email, password: form.password })
      setSuccess('Account created! You can now sign in.')
      switchTab('login')
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Registration failed.'
      setError(typeof msg === 'string' ? msg : 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-box">

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <div className="logo">ET</div>
          <span style={{ fontWeight: 700, fontSize: 18, color: 'var(--purple)' }}>Expense Tracker</span>
        </div>

        {/* Tabs */}
        <div className="auth-tabs">
          <button
            className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
            onClick={() => switchTab('login')}
            type="button"
          >
            Sign In
          </button>
          <button
            className={`auth-tab ${tab === 'register' ? 'active' : ''}`}
            onClick={() => switchTab('register')}
            type="button"
          >
            Register
          </button>
        </div>

        {error   && <div className="msg-error"   style={{ marginBottom: 14 }}>{error}</div>}
        {success && <div className="msg-success" style={{ marginBottom: 14 }}>{success}</div>}

        {/* ── Login Form ── */}
        {tab === 'login' && (
          <form className="login-form" onSubmit={handleLogin}>
            <div>
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder="Enter your email"
                autoComplete="email"
                autoFocus
              />
            </div>
            <div>
              <label>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={set('password')}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </div>
            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
            <p className="auth-switch">
              No account?{' '}
              <span onClick={() => switchTab('register')}>Register here</span>
            </p>
          </form>
        )}

        {/* ── Register Form ── */}
        {tab === 'register' && (
          <form className="login-form" onSubmit={handleRegister}>
            <div>
              <label>Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={set('name')}
                placeholder="Enter your full name"
                autoComplete="name"
                autoFocus
              />
            </div>
            <div>
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder="Enter your email"
                autoComplete="email"
              />
            </div>
            <div>
              <label>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={set('password')}
                placeholder="Min. 6 characters"
                autoComplete="new-password"
              />
            </div>
            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
            <p className="auth-switch">
              Already have an account?{' '}
              <span onClick={() => switchTab('login')}>Sign in</span>
            </p>
          </form>
        )}

      </div>
    </div>
  )
}
