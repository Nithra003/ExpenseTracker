// amount comes back as BigDecimal from Java — safely parse to float
const toNum = (v) => parseFloat(v) || 0

export default function SummaryCards({ expenses }) {
  const now = new Date()

  const thisMonth = expenses.filter((e) => {
    if (!e.date) return false
    // date is LocalDate serialized as "YYYY-MM-DD" array or string
    const d = Array.isArray(e.date)
      ? new Date(e.date[0], e.date[1] - 1, e.date[2])
      : new Date(e.date)
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  })

  const total   = expenses.reduce((s, e) => s + toNum(e.amount), 0)
  const highest = expenses.length ? Math.max(...expenses.map((e) => toNum(e.amount))) : 0
  const monthly = thisMonth.reduce((s, e) => s + toNum(e.amount), 0)

  const fmt = (n) => `$${n.toFixed(2)}`

  return (
    <div className="cards-grid">
      <div className="card">
        <div className="card-label">Total Expenses</div>
        <div className="card-value">{fmt(total)}</div>
        <div className="card-sub">All time</div>
      </div>
      <div className="card">
        <div className="card-label">Transactions</div>
        <div className="card-value">{expenses.length}</div>
        <div className="card-sub">Total records</div>
      </div>
      <div className="card">
        <div className="card-label">Highest Expense</div>
        <div className="card-value">{fmt(highest)}</div>
        <div className="card-sub">Single transaction</div>
      </div>
      <div className="card">
        <div className="card-label">This Month</div>
        <div className="card-value">{fmt(monthly)}</div>
        <div className="card-sub">{thisMonth.length} transactions</div>
      </div>
    </div>
  )
}
