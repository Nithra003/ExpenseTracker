import { useState, useEffect, useCallback } from 'react'
import { getExpenses, getCategories, getPaymentMethods } from './api/expenseApi'
import LoginPage            from './components/LoginPage'
import Header               from './components/Header'
import SummaryCards         from './components/SummaryCards'
import AddExpenseForm       from './components/AddExpenseForm'
import ExpenseTable         from './components/ExpenseTable'
import CategorySection      from './components/CategorySection'
import PaymentMethodSection from './components/PaymentMethodSection'

export default function App() {
  // ── Auth state ──────────────────────────────────────────────
  const [user, setUser] = useState(() => {
    const email = localStorage.getItem('userEmail')
    const token = localStorage.getItem('token')
    return email && token ? { email } : null
  })

  // ── Data state ──────────────────────────────────────────────
  const [expenses,       setExpenses]       = useState([])
  const [categories,     setCategories]     = useState([])
  const [paymentMethods, setPaymentMethods] = useState([])
  const [loadingExp,     setLoadingExp]     = useState(false)
  const [globalError,    setGlobalError]    = useState('')

  // ── Fetch helpers ────────────────────────────────────────────
  const fetchExpenses = useCallback(async () => {
    setLoadingExp(true)
    setGlobalError('')
    try {
      const res  = await getExpenses()
      // Backend returns List<Expense> directly as a JSON array
      const data = Array.isArray(res.data) ? res.data : []
      setExpenses(data)
    } catch (err) {
      if (err.response?.status === 401) handleLogout()
      else setGlobalError('Failed to load expenses. Is the backend running?')
    } finally {
      setLoadingExp(false)
    }
  }, [])

  const fetchCategories = useCallback(async () => {
    try {
      const res  = await getCategories()
      setCategories(Array.isArray(res.data) ? res.data : [])
    } catch { /* non-critical */ }
  }, [])

  const fetchPaymentMethods = useCallback(async () => {
    try {
      const res  = await getPaymentMethods()
      setPaymentMethods(Array.isArray(res.data) ? res.data : [])
    } catch { /* non-critical */ }
  }, [])

  // ── Load data once user is authenticated ─────────────────────
  useEffect(() => {
    if (user) {
      fetchExpenses()
      fetchCategories()
      fetchPaymentMethods()
    }
  }, [user])

  // ── Auth handlers ────────────────────────────────────────────
  const handleLogin = (userData) => setUser(userData)

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userEmail')
    setUser(null)
    setExpenses([])
    setCategories([])
    setPaymentMethods([])
  }

  // ── Not logged in → show login page ─────────────────────────
  if (!user) return <LoginPage onLogin={handleLogin} />

  // ── Dashboard ────────────────────────────────────────────────
  return (
    <>
      <Header user={user} onLogout={handleLogout} />
      <main className="main">
        {globalError && <div className="msg-error">{globalError}</div>}

        <SummaryCards expenses={expenses} />

        <AddExpenseForm
          categories={categories}
          paymentMethods={paymentMethods}
          onAdded={fetchExpenses}
        />

        <ExpenseTable
          expenses={expenses}
          categories={categories}
          paymentMethods={paymentMethods}
          onRefresh={fetchExpenses}
          loading={loadingExp}
        />

        <div className="two-col">
          <CategorySection
            categories={categories}
            onRefresh={fetchCategories}
          />
          <PaymentMethodSection paymentMethods={paymentMethods} />
        </div>
      </main>
    </>
  )
}
