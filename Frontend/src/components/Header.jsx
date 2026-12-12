export default function Header({ user, onLogout }) {
  // Show first letter of email as avatar initial
  const initial = user?.email ? user.email[0].toUpperCase() : 'U'
  // Display the part before @ for a cleaner label
  const displayName = user?.email ? user.email.split('@')[0] : 'User'

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">ET</div>
        <h1>Expense Tracker</h1>
        <span>/ Dashboard</span>
      </div>
      <div className="header-right">
        <div className="user-badge">
          <div className="user-avatar">{initial}</div>
          {displayName}
        </div>
        <button className="btn-logout" onClick={onLogout}>Logout</button>
      </div>
    </header>
  )
}
