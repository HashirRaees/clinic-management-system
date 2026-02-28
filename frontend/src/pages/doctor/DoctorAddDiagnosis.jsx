import { useState } from 'react'
import API from '../../services/api'
import { CheckIcon } from '../../components/Icons'

export default function DoctorAddDiagnosis(){
  const [form, setForm] = useState({ appointmentId:'', patientId:'', diagnosis:'', symptoms:'', severity:'Moderate', treatmentPlan:'', followUpDate:'', notes:'' })
  const [msg, setMsg] = useState(null)

  const submit = async (e) =>{
    e.preventDefault()
    try{
      await API.post('/doctor/diagnosis', { ...form, symptoms: form.symptoms.split(',').map(s=>s.trim()) })
      setMsg('Diagnosis added')
      setForm({  appointmentId:'', patientId:'', diagnosis:'', symptoms:'', severity:'Moderate', treatmentPlan:'', followUpDate:'', notes:'' })
    }catch(err){ setMsg(err.response?.data?.message || 'Error') }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">Add Patient Diagnosis</h1>
        <p className="text-slate-600 mt-2">Record patient medical diagnosis and treatment</p>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200">
        {msg && (
          <div className={`p-4 rounded-lg mb-6 flex items-start gap-3 ${msg.includes('Error') ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'}`}>
            <CheckIcon />
            <span className={msg.includes('Error') ? 'text-red-700' : 'text-green-700'}>{msg}</span>
          </div>
        )}
        
        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Appointment ID *</label>
            <input placeholder="Enter appointment ID" value={form.appointmentId} onChange={e=>setForm({...form, appointmentId:e.target.value})} className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 focus:border-sky-500 focus:outline-none transition" required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Patient ID *</label>
            <input placeholder="Enter patient ID" value={form.patientId} onChange={e=>setForm({...form, patientId:e.target.value})} className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 focus:border-sky-500 focus:outline-none transition" required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Diagnosis *</label>
              <input placeholder="e.g. Hypertension" value={form.diagnosis} onChange={e=>setForm({...form, diagnosis:e.target.value})} className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 focus:border-sky-500 focus:outline-none transition" required />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Severity *</label>
              <select value={form.severity} onChange={e=>setForm({...form, severity:e.target.value})} className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 focus:border-sky-500 focus:outline-none transition">
                <option>Mild</option>
                <option>Moderate</option>
                <option>Severe</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Symptoms (comma separated) *</label>
            <input placeholder="e.g. fever, cough, fatigue" value={form.symptoms} onChange={e=>setForm({...form, symptoms:e.target.value})} className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 focus:border-sky-500 focus:outline-none transition" required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Treatment Plan *</label>
            <textarea placeholder="Describe the treatment approach and medications" value={form.treatmentPlan} onChange={e=>setForm({...form, treatmentPlan:e.target.value})} className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 focus:border-sky-500 focus:outline-none transition" rows="4" required />
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold py-3 rounded-lg transition">
            💾 Save Diagnosis
          </button>
        </form>
      </div>
    </div>
  )
}
