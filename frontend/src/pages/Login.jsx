import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { login as apiLogin } from '../api/auth'

export default function Login() {
  const nav = useNavigate()
  const { setToken, setUser } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErr('')
    try {
      const { data } = await apiLogin({ email, password })
      setToken(data.token)
      setUser(data.user)
      nav('/')
    } catch (e) {
      setErr(e?.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container" style={{ marginTop: 40 }}>
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={handle} style={{ display: 'grid', gap: 10 }}>
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          {err && <div style={{ color: '#ff6b6b' }}>{err}</div>}
          <button className="btn" disabled={loading}>Login</button>
        </form>
        <hr />
        <div>New here? <Link to="/register">Create an account</Link></div>
      </div>
    </div>
  )
}
