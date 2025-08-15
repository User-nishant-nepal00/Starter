export default function ExpenseList({ items = [], onDelete }) {
  if (!items.length) return <div className="card"><em>No expenses yet.</em></div>
  return (
    <div className="card">
      <h3>Your Expenses</h3>
      <div className="list">
        {items.map((e) => (
          <div className="row" key={e.id}>
            <div>
              <div><strong>{e.description}</strong></div>
              <small className="muted">{e.category} • {new Date(e.date).toLocaleString()}</small>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div>Amt: {e.amount}</div>
              <small className="muted">CO₂: {e.co2Emission} kg</small>
            </div>
            <button className="btn" onClick={() => onDelete(e.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
