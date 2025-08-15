import { useEffect, useMemo, useState } from 'react'
import Navbar from '../components/Navbar'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'
import { useAuth } from '../context/AuthContext'
import { makeExpenseApi } from '../api/expenses'

export default function Dashboard() {
  const { token } = useAuth()
  const api = useMemo(() => makeExpenseApi(token), [token])
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState({ totalCO2: 0, byCategory: {} })

  const load = async () => {
    const { data } = await api.list()
    setItems(data)
  }

  const loadReport = async () => {
    const { data } = await api.report({})
    setReport(data)
  }

  useEffect(() => { load(); loadReport() }, [])

  const addExpense = async (payload) => {
    setLoading(true)
    try {
      await api.create(payload)
      await load(); await loadReport()
    } finally { setLoading(false) }
  }

  const del = async (id) => {
    await api.remove(id)
    await load(); await loadReport()
  }

  return (
    <div>
      <Navbar />
      <div className="container" style={{ display: 'grid', gap: 12 }}>
        <ExpenseForm onSubmit={addExpense} loading={loading} />
        <div className="card">
          <h3>Monthly CO₂ Summary</h3>
          <div>Total: <strong>{report.totalCO2} kg</strong></div>
          <small className="muted">By category:</small>
          <ul>
            {Object.entries(report.byCategory).map(([k,v]) => (
              <li key={k}>{k}: {v.toFixed(4)} kg</li>
            ))}
          </ul>
        </div>
        <ExpenseList items={items} onDelete={del} />
      </div>
    </div>
  )
}
