import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <div className="nav container">
      <strong>🌱 Carbon SaaS</strong>
      <div>
        {user && <span style={{ marginRight: 12 }}>Hi, {user.name}</span>}
        <button className="btn" onClick={logout}>Logout</button>
      </div>
    </div>
  )
}
