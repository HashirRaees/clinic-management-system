import { useState } from 'react'
import API from '../services/api'
import { CheckIcon } from '../components/Icons'

export default function DoctorAddDiagnosis(){
  const [form, setForm] = useState({ appointmentId:'', patientId:'', diagnosis:'', symptoms:'', severity:'Moderate', treatmentPlan:'', followUpDate:'', notes:'' })
  const [msg, setMsg] = useState(null)

  const submit = async (e) =>{
    e.preventDefault()
    try{
      await API.post('/doctor/diagnosis', { ...form, symptoms: form.symptoms.split(',').map(s=>s.trim()) })
      setMsg('Diagnosis added')
    }catch(err){ setMsg(err.response?.data?.message || 'Error') }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Add Patient Diagnosis</h2>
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
          <label className="block text-sm font-medium text-slate-700 mb-1">Symptoms (comma separated) *</label>
          <input placeholder="e.g. fever, cough, fatigue" value={form.symptoms} onChange={e=>setForm({...form, symptoms:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Severity</label>
          <select value={form.severity} onChange={e=>setForm({...form, severity:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500">
            <option>Mild</option>
            <option>Moderate</option>
            <option>Severe</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Treatment Plan *</label>
          <textarea placeholder="Enter treatment plan" value={form.treatmentPlan} onChange={e=>setForm({...form, treatmentPlan:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" rows="3" required />
        </div>
        <div className="flex gap-3">
          <button type="submit" className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded font-medium transition">
            Save Diagnosis
          </button>
        </div>
      </form>
    </div>
  )
}
