import { useState } from 'react'
import API from '../../services/api'
import { CheckIcon } from '../../components/Icons'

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
      setForm({ appointmentId:'', patientId:'', medicines:'', diagnosis:'', notes:'', expiryDate:'' })
    }catch(err){ setMsg(err.response?.data?.message || 'Error') }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">Write Prescription</h1>
        <p className="text-slate-600 mt-2">Create medication prescription for patient</p>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200">
        {msg && (
          <div className={`p-4 rounded-lg mb-6 flex items-start gap-3 ${msg.includes('Error') ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'}`}>
            <CheckIcon />
            <span className={msg.includes('Error') ? 'text-red-700' : 'text-green-700'}>{msg}</span>
          </div>
        )}

        <form onSubmit={submit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Appointment ID *</label>
              <input placeholder="Enter appointment ID" value={form.appointmentId} onChange={e=>setForm({...form, appointmentId:e.target.value})} className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 focus:border-sky-500 focus:outline-none transition" required />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Patient ID *</label>
              <input placeholder="Enter patient ID" value={form.patientId} onChange={e=>setForm({...form, patientId:e.target.value})} className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 focus:border-sky-500 focus:outline-none transition" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Diagnosis *</label>
            <input placeholder="Enter patient diagnosis" value={form.diagnosis} onChange={e=>setForm({...form, diagnosis:e.target.value})} className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 focus:border-sky-500 focus:outline-none transition" required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">Medications *</label>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-3">
              <p className="text-sm text-blue-700 font-semibold mb-2">Format:</p>
              <p className="text-sm text-blue-600"><code>name | dosage | frequency | duration | instructions</code></p>
              <p className="text-xs text-blue-600 mt-2">Example: Paracetamol | 500mg | Twice daily | 7 days | Take with food</p>
            </div>
            <textarea 
              value={form.medicines} 
              onChange={e=>setForm({...form, medicines:e.target.value})} 
              placeholder="Enter one medicine per line&#10;Paracetamol | 500mg | Twice daily | 7 days | Take with food&#10;Ibuprofen | 400mg | Once daily | 3 days | With meals"
              className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 focus:border-sky-500 focus:outline-none transition" 
              rows="5" 
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Additional Notes</label>
            <textarea 
              value={form.notes} 
              onChange={e=>setForm({...form, notes:e.target.value})} 
              placeholder="Any additional instructions for the patient"
              className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 focus:border-sky-500 focus:outline-none transition" 
              rows="3"
            />
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 rounded-lg transition">
            💊 Create Prescription
          </button>
        </form>
      </div>
    </div>
  )
}
