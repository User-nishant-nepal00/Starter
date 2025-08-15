import { useState } from 'react'

export default function ExpenseForm({ onSubmit, loading }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')

  const handle = (e) => {
    e.preventDefault()
    const amt = Number(amount)
    if (!description || Number.isNaN(amt)) return
    onSubmit({ description, amount: amt }).then(() => {
      setDescription('')
      setAmount('')
    })
  }

  return (
    <form className="card" onSubmit={handle}>
      <h3>Add Expense</h3>
      <div style={{ display: 'grid', gap: 8 }}>
        <input className="input" placeholder="Description (e.g., Burger King meal)" value={description} onChange={e=>setDescription(e.target.value)} />
        <input className="input" placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} />
        <button className="btn" disabled={loading}>Add</button>
      </div>
    </form>
  )
}
