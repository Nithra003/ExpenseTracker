import { useState } from 'react'
import { deleteExpense } from '../api/expenseApi'
import EditModal from './EditModal'

// Format LocalDate — backend may return "YYYY-MM-DD" string or [year, month, day] array
const fmtDate = (d) => {
  if (!d) return '—'
  if (Array.isArray(d)) return `${d[2]}/${d[1]}/${d[0]}`
  return new Date(d).toLocaleDateString()
}

const fmt = (n) => `$${parseFloat(n).toFixed(2)}`

export default function ExpenseTable({ expenses, categories, paymentMethods, onRefresh, loading }) {
  const [editTarget, setEditTarget] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return
    setDeletingId(id)
    try {
      await deleteExpense(id)
      onRefresh()
    } catch {
      alert('Failed to delete expense.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <>
      <div className="section-title">Expense List</div>
      <div className="table-wrap">
        {loading ? (
          <div className="msg-loading">Loading expenses...</div>
        ) : expenses.length === 0 ? (
          <div className="empty-state">No expenses found. Add your first expense above.</div>
        ) : (
          <table className="expense-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Payment Method</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((e) => (
                <tr key={e.id}>
                  <td>{e.title}</td>
                  <td className="amount-cell">{fmt(e.amount)}</td>
                  <td><span className="badge">{e.category?.name || '—'}</span></td>
                  <td>{e.paymentMethod?.name || '—'}</td>
                  <td>{fmtDate(e.date)}</td>
                  <td>
                    <button className="btn-edit" onClick={() => setEditTarget(e)}>Edit</button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(e.id)}
                      disabled={deletingId === e.id}
                    >
                      {deletingId === e.id ? '...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {editTarget && (
        <EditModal
          expense={editTarget}
          categories={categories}
          paymentMethods={paymentMethods}
          onClose={() => setEditTarget(null)}
          onUpdated={onRefresh}
        />
      )}
    </>
  )
}
