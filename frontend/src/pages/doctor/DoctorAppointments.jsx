import { useEffect, useState } from 'react'
import API from '../../services/api'
import { CalendarIcon, UserIcon } from '../../components/Icons'

export default function DoctorAppointments(){
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/doctor/appointments')
        setAppointments(res.data.data || [])
      }catch(err){ console.error(err) }
      finally{ setLoading(false) }
    }
    fetch()
  },[])

  const filteredAppointments = appointments.filter(a => {
    if (filter === 'all') return true
    return a.status?.toLowerCase() === filter.toLowerCase()
  })

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()){
      case 'pending': return 'bg-yellow-100 text-yellow-800 border border-yellow-300'
      case 'completed': return 'bg-green-100 text-green-800 border border-green-300'
      case 'cancelled': return 'bg-red-100 text-red-800 border border-red-300'
      default: return 'bg-slate-100 text-slate-800 border border-slate-300'
    }
  }

  if(loading) return (
    <div className="flex items-center justify-center h-96">
      <svg className="animate-spin h-12 w-12 text-sky-600" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">My Appointments</h1>
        <p className="text-slate-600 mt-2">Manage your patient appointments</p>
      </div>

      {/* Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['All', 'Pending', 'Completed', 'Cancelled'].map(s => (
          <button
            key={s}
            onClick={() => setFilter(s.toLowerCase())}
            className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition ${
              filter === s.toLowerCase()
                ? 'bg-sky-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {filteredAppointments.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="text-5xl mb-3">📅</div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">No Appointments</h3>
          <p className="text-slate-600">You don't have any appointments yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredAppointments.map((apt) => (
            <div key={apt._id} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Appointment</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(apt.status)}`}>
                  {apt.status || 'Pending'}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <UserIcon />
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">PATIENT</p>
                    <p className="font-semibold text-slate-900">{apt.patientId?.userId?.name || 'N/A'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <CalendarIcon />
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">DATE & TIME</p>
                    <p className="font-semibold text-slate-900">
                      {apt.appointmentDate ? new Date(apt.appointmentDate).toLocaleString() : 'N/A'}
                    </p>
                  </div>
                </div>

                {apt.reason && (
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-blue-600 font-semibold mb-1">REASON</p>
                    <p className="text-slate-800">{apt.reason}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
