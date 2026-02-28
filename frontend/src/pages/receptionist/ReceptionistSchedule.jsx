import { useEffect, useState } from 'react'
import API from '../../services/api'
import { CalendarIcon, UserIcon } from '../../components/Icons'

export default function ReceptionistSchedule(){
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/receptionist/appointments-schedule')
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
        <h1 className="text-3xl font-bold text-slate-900">Appointment Schedule</h1>
        <p className="text-slate-600 mt-2">View and manage all clinic appointments</p>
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
          <p className="text-slate-600">No appointments found for the selected filter.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Patient</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Doctor</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Date & Time</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Time Slot</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredAppointments.map(apt => (
                  <tr key={apt._id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <UserIcon />
                        <span className="font-medium text-slate-900">{apt.patientId?.userId?.name || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{apt.doctorId?.userId?.name || 'N/A'}</td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className="flex items-center gap-2">
                        <CalendarIcon />
                        {apt.appointmentDate ? new Date(apt.appointmentDate).toLocaleDateString() : 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{apt.timeSlot || 'N/A'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(apt.status)}`}>
                        {apt.status || 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
