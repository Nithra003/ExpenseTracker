import { useState } from 'react'
import { updateExpense } from '../api/expenseApi'

export default function EditModal({ expense, categories, paymentMethods, onClose, onUpdated }) {
  const [form, setForm] = useState({
    title:           expense.title || '',
    amount:          expense.amount || '',
    description:     expense.description || '',
    // date is LocalDate — may come as "YYYY-MM-DD" string or [year, month, day] array
    date: Array.isArray(expense.date)
      ? `${expense.date[0]}-${String(expense.date[1]).padStart(2,'0')}-${String(expense.date[2]).padStart(2,'0')}`
      : (expense.date ? expense.date.slice(0, 10) : ''),
    categoryId:      expense.category?.id || '',
    paymentMethodId: expense.paymentMethod?.id || '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.categoryId || !form.paymentMethodId) {
      setError('Please select a category and payment method.')
      return
    }
    setLoading(true)
    try {
      // categoryId and paymentMethodId go as query params (backend uses @RequestParam)
      await updateExpense(expense.id, {
        title:           form.title,
        amount:          parseFloat(form.amount),
        description:     form.description,
        date:            form.date,
        categoryId:      Number(form.categoryId),
        paymentMethodId: Number(form.paymentMethodId),
      })
      onUpdated()
      onClose()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update expense.')
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Edit Expense</h3>
          <button className="btn-close" onClick={onClose}>×</button>
        </div>
        {error && <div className="msg-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Title</label>
              <input value={form.title} onChange={set('title')} />
            </div>
            <div className="form-group">
              <label>Amount</label>
              <input type="number" min="0" step="0.01" value={form.amount} onChange={set('amount')} />
            </div>
            <div className="form-group full">
              <label>Description</label>
              <textarea value={form.description} onChange={set('description')} />
            </div>
            <div className="form-group">
              <label>Date</label>
              <input type="date" value={form.date} onChange={set('date')} />
            </div>
            <div className="form-group">
              <label>Category *</label>
              <select value={form.categoryId} onChange={set('categoryId')}>
                <option value="">-- Select --</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Payment Method *</label>
              <select value={form.paymentMethodId} onChange={set('paymentMethodId')}>
                <option value="">-- Select --</option>
                {paymentMethods.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
