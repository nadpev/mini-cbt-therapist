import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  function logout() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <nav className="border-b bg-white">
      <div className="max-w-3xl mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="font-semibold">Mini CBT Coach</Link>
        <div className="flex gap-4 items-center">
          {token && <>
            <Link to="/journal" className="text-sm">Journal</Link>
            <Link to="/insights" className="text-sm">Insights</Link>
            <button onClick={logout} className="text-sm px-3 py-1 rounded bg-gray-900 text-white">Logout</button>
          </>}
          {!token && <>
            <Link to="/login" className="text-sm">Login</Link>
            <Link to="/register" className="text-sm">Register</Link>
          </>}
        </div>
      </div>
    </nav>
  )
}
