import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { register as apiRegister } from '../api/auth'

export default function Register() {
  const nav = useNavigate()
  const { setToken, setUser } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErr('')
    try {
      const { data } = await apiRegister({ name, email, password })
      setToken(data.token)
      setUser(data.user)
      nav('/')
    } catch (e) {
      setErr(e?.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container" style={{ marginTop: 40 }}>
      <div className="card">
        <h2>Register</h2>
        <form onSubmit={handle} style={{ display: 'grid', gap: 10 }}>
          <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          {err && <div style={{ color: '#ff6b6b' }}>{err}</div>}
          <button className="btn" disabled={loading}>Create Account</button>
        </form>
        <hr />
        <div>Already have an account? <Link to="/login">Login</Link></div>
      </div>
    </div>
  )
}
