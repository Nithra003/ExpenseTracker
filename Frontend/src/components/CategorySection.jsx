import { useState } from 'react'
import { createCategory } from '../api/expenseApi'

export default function CategorySection({ categories, onRefresh }) {
  const [name, setName]       = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!name.trim()) return
    setError('')
    setLoading(true)
    try {
      await createCategory({ name: name.trim() })
      setName('')
      onRefresh()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add category.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="panel">
      <div className="section-title">Categories</div>
      {error && <div className="msg-error">{error}</div>}
      <form className="inline-form" onSubmit={handleAdd}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New category name..."
        />
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? '...' : 'Add'}
        </button>
      </form>
      <div className="tag-list">
        {categories.length === 0
          ? <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>No categories yet.</span>
          : categories.map((c) => <span key={c.id} className="tag">{c.name}</span>)
        }
      </div>
    </div>
  )
}
