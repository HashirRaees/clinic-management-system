import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import API from '../services/api'
import { UserIcon } from './Icons'

export default function NavBar() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await API.get('/auth/me')
        setUser(res.data.user)
      } catch (e) {
        setUser(null)
      }
    }
    fetch()
  }, [])

  const logout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    setUser(null)
    navigate('/login')
  }

  return (
    <header className="fixed w-full top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto transition-all duration-300">
        <div className="flex justify-between h-16 items-center px-6">
          <Link to="/" className="text-2xl font-black tracking-tight text-blue-700">
            ClinicHub
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {!user && (
              <>
                <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Login</Link>
                <Link to="/register" className="text-sm font-semibold text-white bg-blue-600 px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                  Sign Up
                </Link>
              </>
            )}

            {user && (
              <>
                <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors">Dashboard</Link>
                {user.role === 'Patient' && (
                  <>
                    <Link to="/patient/profile" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors">Profile</Link>
                    <Link to="/patient/history" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors">History</Link>
                    <Link to="/patient/prescriptions" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors">Prescriptions</Link>
                  </>
                )}
                {user.role === 'Admin' && (
                  <>
                    <Link to="/admin/patients" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors">Patients</Link>
                    <Link to="/admin/doctors" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors">Doctors</Link>
                  </>
                )}
                {user.role === 'Doctor' && (
                  <Link to="/doctor/appointments" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors">Appointments</Link>
                )}
                {user.role === 'Receptionist' && (
                  <Link to="/receptionist/register-patient" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Register Patient</Link>
                )}
                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                  <span className="text-xs font-bold tracking-wider uppercase bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg border border-blue-100">
                    {user.role || 'User'}
                  </span>
                  <button onClick={logout} className="text-sm font-medium text-slate-500 hover:text-red-600 transition-colors">
                    Logout
                  </button>
                </div>
              </>
            )}
          </nav>

          <div className="md:hidden">
            <button onClick={() => setOpen(!open)} className="p-2.5 rounded-xl bg-slate-100/50 hover:bg-slate-200/50 text-slate-600 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-slate-100 bg-white shadow-lg animate-slide-up">
            <div className="px-6 py-4 space-y-3">
              {!user && (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-slate-600 hover:text-blue-600">Login</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-blue-600 hover:text-blue-700">Sign Up</Link>
                </>
              )}
              {user && (
                <>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider py-2">Signed in as {user.name} ({user.role})</div>
                  <Link to="/dashboard" onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-slate-600">Dashboard</Link>
                  {user.role === 'Patient' && (
                    <>
                      <Link to="/patient/profile" onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-slate-600">Profile</Link>
                      <Link to="/patient/history" onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-slate-600">History</Link>
                    </>
                  )}
                  <button onClick={() => { setOpen(false); logout() }} className="block w-full text-left py-2 text-sm font-medium text-red-500">Logout</button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
