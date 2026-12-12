export default function PaymentMethodSection({ paymentMethods }) {
  return (
    <div className="panel">
      <div className="section-title">Payment Methods</div>
      <div className="tag-list">
        {paymentMethods.length === 0
          ? <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>No payment methods found.</span>
          : paymentMethods.map((m) => <span key={m.id} className="tag">{m.name}</span>)
        }
      </div>
    </div>
  )
}
