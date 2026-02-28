import { useEffect, useState } from 'react'
import API from '../services/api'
import { DoctorIcon, PatientIcon, CalendarIcon, UserIcon } from '../components/Icons'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await API.get('/auth/me')
        setUser(res.data.user)
        const role = res.data.user?.role?.toLowerCase()
        if (role) {
          try {
            const d = await API.get(`/${role}/dashboard`)
            setStats(d.data.data)
          } catch (e) { setStats(null) }
        }
      } catch (err) {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-[80vh]">
      <div className="text-center space-y-4 animate-fade-in">
        <svg className="animate-spin h-10 w-10 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-slate-500 font-medium">Loading workspace...</p>
      </div>
    </div>
  )

  const getStatColorHover = (index) => {
    const colors = [
      'group-hover:text-blue-600 group-hover:bg-blue-50',
      'group-hover:text-teal-600 group-hover:bg-teal-50',
      'group-hover:text-indigo-600 group-hover:bg-indigo-50'
    ]
    return colors[index % 3]
  }

  const getStatIcon = (label) => {
    if (label.includes('Doctor')) return <DoctorIcon />
    if (label.includes('Patient')) return <PatientIcon />
    if (label.includes('Appointment')) return <CalendarIcon />
    return <UserIcon />
  }

  return (
    <div className="space-y-10 animate-fade-in pb-12 pt-20">
      {/* Welcome Section */}
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Welcome back, <span className="text-blue-700">{user?.name}</span> 👋
            </h1>
            <p className="text-slate-500 font-medium">
              You're logged in as <span className="font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded ml-1">{user?.role}</span>
            </p>
          </div>
          <div className="hidden md:block">
            <div className="h-12 w-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold shadow-inner">
              {user?.name?.charAt(0)}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      {stats && Object.keys(stats).length > 0 && (
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-xl font-bold text-slate-900 mb-5">Quick Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(stats).slice(0, 3).map(([k, v], idx) => (
              <div key={k} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group cursor-default">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-slate-50 text-slate-500 transition-colors ${getStatColorHover(idx)}`}>
                    {getStatIcon(k)}
                  </div>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900 tracking-tight">{v}</p>
                  <p className="text-sm font-medium text-slate-500 capitalize mt-1 border-t border-slate-100 pt-3">{k.replace(/([A-Z])/g, ' $1').trim()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <h2 className="text-xl font-bold text-slate-900 mb-5">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {user?.role === 'Patient' && (
            <>
              <a href="/patient/profile" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">👤</div>
                <h3 className="font-semibold text-slate-900">View Profile</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">Edit personal info</p>
              </a>
              <a href="/patient/history" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">📋</div>
                <h3 className="font-semibold text-slate-900">Medical History</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">View past records</p>
              </a>
              <a href="/patient/prescriptions" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">💊</div>
                <h3 className="font-semibold text-slate-900">Prescriptions</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">View medications</p>
              </a>
            </>
          )}
          {user?.role === 'Doctor' && (
            <>
              <a href="/doctor/appointments" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">📅</div>
                <h3 className="font-semibold text-slate-900">Appointments</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">View schedule</p>
              </a>
              <a href="/doctor/diagnosis" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">🔬</div>
                <h3 className="font-semibold text-slate-900">Diagnosis</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">Add diagnosis</p>
              </a>
              <a href="/doctor/prescription" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">💊</div>
                <h3 className="font-semibold text-slate-900">Prescriptions</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">Write prescription</p>
              </a>
            </>
          )}
          {user?.role === 'Receptionist' && (
            <>
              <a href="/receptionist/register-patient" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">➕</div>
                <h3 className="font-semibold text-slate-900">Register Patient</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">New patient</p>
              </a>
              <a href="/receptionist/book-appointment" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">📅</div>
                <h3 className="font-semibold text-slate-900">Book Appointment</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">Schedule visit</p>
              </a>
              <a href="/receptionist/schedule" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">📋</div>
                <h3 className="font-semibold text-slate-900">Schedule</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">View appointments</p>
              </a>
            </>
          )}
          {user?.role === 'Admin' && (
            <>
              <a href="/admin/patients" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">👥</div>
                <h3 className="font-semibold text-slate-900">Patients</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">Manage patients</p>
              </a>
              <a href="/admin/doctors" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">🏥</div>
                <h3 className="font-semibold text-slate-900">Doctors</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">Manage doctors</p>
              </a>
              <a href="/admin/receptionists" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">🔔</div>
                <h3 className="font-semibold text-slate-900">Receptionists</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">Manage staff</p>
              </a>
              <a href="/admin/analytics" className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group block">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center text-xl mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">📊</div>
                <h3 className="font-semibold text-slate-900">Analytics</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">View reports</p>
              </a>
            </>
          )}
        </div>
      </div>

      {/* System Information */}
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <h2 className="text-xl font-bold text-slate-900 mb-5">System Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Account Type</p>
            <p className="text-base font-bold text-slate-800">{user?.role}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Email</p>
            <p className="text-base font-bold text-slate-800 truncate pl-4">{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
