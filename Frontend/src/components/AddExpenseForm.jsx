import { useState } from 'react'
import { createExpense } from '../api/expenseApi'

const EMPTY = { title: '', amount: '', description: '', date: '', categoryId: '', paymentMethodId: '' }

export default function AddExpenseForm({ categories, paymentMethods, onAdded }) {
  const [form, setForm]       = useState(EMPTY)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setSuccess('')
    if (!form.title || !form.amount || !form.date) {
      setError('Title, amount and date are required.')
      return
    }
    if (!form.categoryId || !form.paymentMethodId) {
      setError('Please select a category and payment method.')
      return
    }
    setLoading(true)
    try {
      // categoryId and paymentMethodId go as query params (backend uses @RequestParam)
      await createExpense({
        title:           form.title,
        amount:          parseFloat(form.amount),
        description:     form.description,
        date:            form.date,
        categoryId:      Number(form.categoryId),
        paymentMethodId: Number(form.paymentMethodId),
      })
      setSuccess('Expense added successfully!')
      setForm(EMPTY)
      onAdded()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add expense.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="panel" style={{ marginBottom: 28 }}>
      <div className="section-title">Add Expense</div>
      {error   && <div className="msg-error">{error}</div>}
      {success && <div className="msg-success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Expense Title *</label>
            <input value={form.title} onChange={set('title')} placeholder="e.g. Grocery shopping" />
          </div>
          <div className="form-group">
            <label>Amount *</label>
            <input type="number" min="0" step="0.01" value={form.amount} onChange={set('amount')} placeholder="0.00" />
          </div>
          <div className="form-group full">
            <label>Description</label>
            <textarea value={form.description} onChange={set('description')} placeholder="Optional notes..." />
          </div>
          <div className="form-group">
            <label>Date *</label>
            <input type="date" value={form.date} onChange={set('date')} />
          </div>
          <div className="form-group">
            <label>Category *</label>
            <select value={form.categoryId} onChange={set('categoryId')}>
              <option value="">-- Select Category --</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Payment Method *</label>
            <select value={form.paymentMethodId} onChange={set('paymentMethodId')}>
              <option value="">-- Select Method --</option>
              {paymentMethods.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>&nbsp;</label>
            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? 'Adding...' : '+ Add Expense'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
