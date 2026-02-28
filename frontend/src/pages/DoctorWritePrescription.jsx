import { useState } from 'react'
import API from '../services/api'
import { CheckIcon } from '../components/Icons'

export default function DoctorWritePrescription(){
  const [form, setForm] = useState({ appointmentId:'', patientId:'', medicines:'', diagnosis:'', notes:'', expiryDate:'' })
  const [msg, setMsg] = useState(null)

  const submit = async (e) =>{
    e.preventDefault()
    try{
      const meds = form.medicines.split('\n').map(l=>{
        const parts = l.split('|').map(p=>p.trim())
        return { name: parts[0]||'', dosage: parts[1]||'', frequency: parts[2]||'', duration: parts[3]||'', instructions: parts[4]||'' }
      }).filter(m=>m.name)
      await API.post('/doctor/prescription', { ...form, medicines: meds })
      setMsg('Prescription created')
    }catch(err){ setMsg(err.response?.data?.message || 'Error') }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Write Prescription</h2>
      {msg && (
        <div className={`p-3 rounded mb-4 flex items-center gap-2 text-sm ${msg.includes('Error') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
          <CheckIcon /> {msg}
        </div>
      )}
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Appointment ID *</label>
          <input placeholder="Enter appointment ID" value={form.appointmentId} onChange={e=>setForm({...form, appointmentId:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Patient ID *</label>
          <input placeholder="Enter patient ID" value={form.patientId} onChange={e=>setForm({...form, patientId:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Diagnosis *</label>
          <input placeholder="Enter diagnosis" value={form.diagnosis} onChange={e=>setForm({...form, diagnosis:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Medicines *</label>
          <textarea placeholder="Format: name | dosage | frequency | duration | instructions&#10;Example: Paracetamol | 500mg | Twice daily | 7 days | Take with food" value={form.medicines} onChange={e=>setForm({...form, medicines:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 h-32" required />
          <p className="text-xs text-slate-500 mt-1">• One medicine per line</p>
          <p className="text-xs text-slate-500">• Separate fields with |</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
          <textarea placeholder="Additional notes or instructions for patient" value={form.notes} onChange={e=>setForm({...form, notes:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" rows="3" />
        </div>
        <div className="flex gap-3">
          <button type="submit" className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded font-medium transition">
            Create Prescription
          </button>
        </div>
      </form>
    </div>
  )
}
