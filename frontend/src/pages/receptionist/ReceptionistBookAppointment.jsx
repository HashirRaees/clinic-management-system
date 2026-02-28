import { useState } from 'react'
import API from '../../services/api'
import { CheckIcon, CalendarIcon } from '../../components/Icons'

export default function ReceptionistBookAppointment(){
  const [form, setForm] = useState({ patientId:'', doctorId:'', appointmentDate:'', timeSlot:'', reason:'' })
  const [msg, setMsg] = useState(null)
  const [loading, setLoading] = useState(false)

  const submit = async (e)=>{
    e.preventDefault()
    if(!form.patientId || !form.doctorId || !form.appointmentDate || !form.timeSlot) {
      setMsg('All required fields must be filled')
      return
    }
    setLoading(true)
    try{
      await API.post('/receptionist/book-appointment', form)
      setMsg('Appointment booked successfully')
      setForm({ patientId:'', doctorId:'', appointmentDate:'', timeSlot:'', reason:'' })
      window.showToast('Appointment booked', 'success')
    }catch(err){ 
      setMsg(err.response?.data?.message || 'Error booking appointment')
      window.showToast('Error booking appointment', 'error')
    }finally{ setLoading(false) }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">Book Appointment</h1>
        <p className="text-slate-600 mt-2">Schedule patient-doctor appointment</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-8 max-w-2xl">
        {msg && (
          <div className={`p-4 rounded-lg mb-6 flex items-start gap-3 ${msg.includes('successfully') ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            {msg.includes('successfully') ? <CheckIcon /> : <span>❌</span>}
            <span className={msg.includes('successfully') ? 'text-green-700' : 'text-red-700'}>{msg}</span>
          </div>
        )}

        <form onSubmit={submit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Patient ID *</label>
              <input placeholder="Enter patient ID" value={form.patientId} onChange={e=>setForm({...form, patientId:e.target.value})} className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:outline-none transition" required />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Doctor ID *</label>
              <input placeholder="Enter doctor ID" value={form.doctorId} onChange={e=>setForm({...form, doctorId:e.target.value})} className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:outline-none transition" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Appointment Date *</label>
            <div className="flex items-center gap-2 border-2 border-slate-200 rounded-lg px-4 py-3 focus-within:border-sky-500 focus-within:outline-none transition">
              <CalendarIcon />
              <input type="date" value={form.appointmentDate} onChange={e=>setForm({...form, appointmentDate:e.target.value})} className="flex-1 outline-none" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Time Slot *</label>
            <input placeholder="e.g. 09:00 AM - 10:00 AM" value={form.timeSlot} onChange={e=>setForm({...form, timeSlot:e.target.value})} className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:outline-none transition" required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Reason for Visit</label>
            <textarea placeholder="Enter reason / chief complaint" value={form.reason} onChange={e=>setForm({...form, reason:e.target.value})} className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:outline-none transition" rows="3" />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-slate-400 disabled:to-slate-400 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Booking...
              </>
            ) : (
              <>
                <CheckIcon /> Book Appointment
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
