import { useState } from 'react'
import API from '../services/api'
import { CheckIcon, CalendarIcon } from '../components/Icons'

export default function ReceptionistBookAppointment(){
  const [form, setForm] = useState({ patientId:'', doctorId:'', appointmentDate:'', timeSlot:'', reason:'' })
  const [msg, setMsg] = useState(null)
  const [loading, setLoading] = useState(false)

  const submit = async (e)=>{
    e.preventDefault()
    if(!form.patientId || !form.doctorId || !form.appointmentDate || !form.timeSlot) {
      setMsg('All fields are required')
      return
    }
    setLoading(true)
    try{
      await API.post('/receptionist/book-appointment', form)
      setMsg('Appointment booked successfully')
      setForm({ patientId:'', doctorId:'', appointmentDate:'', timeSlot:'', reason:'' })
    }catch(err){ 
      setMsg(err.response?.data?.message || 'Error booking appointment') 
    }finally{ setLoading(false) }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Book Appointment</h2>
      {msg && (
        <div className={`p-3 rounded mb-4 flex items-center gap-2 text-sm ${msg.includes('successfully') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          <CheckIcon /> {msg}
        </div>
      )}
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Patient ID *</label>
          <input placeholder="Enter patient ID" value={form.patientId} onChange={e=>setForm({...form, patientId:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Doctor ID *</label>
          <input placeholder="Enter doctor ID" value={form.doctorId} onChange={e=>setForm({...form, doctorId:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Appointment Date *</label>
          <div className="flex items-center gap-2 border border-slate-300 rounded px-3 py-2 focus-within:ring-2 focus-within:ring-sky-500">
            <CalendarIcon />
            <input type="date" value={form.appointmentDate} onChange={e=>setForm({...form, appointmentDate:e.target.value})} className="flex-1 outline-none" required />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Time Slot *</label>
          <input placeholder="e.g. 09:00 AM - 10:00 AM" value={form.timeSlot} onChange={e=>setForm({...form, timeSlot:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Reason for Visit</label>
          <textarea placeholder="Enter reason / chief complaint" value={form.reason} onChange={e=>setForm({...form, reason:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" rows="3" />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading} className="bg-sky-600 hover:bg-sky-700 disabled:bg-slate-400 text-white px-4 py-2 rounded font-medium transition">
            {loading ? 'Booking...' : 'Book Appointment'}
          </button>
        </div>
      </form>
    </div>
  )
}
