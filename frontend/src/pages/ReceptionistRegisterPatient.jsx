import { useState } from 'react'
import API from '../services/api'
import { CheckIcon, UserIcon, LockIcon, PhoneIcon } from '../components/Icons'
import { validateEmail, validatePassword } from '../utils/validation'

export default function ReceptionistRegisterPatient(){
  const [form, setForm] = useState({ name:'', email:'', password:'', phone:'', dateOfBirth:'', gender:'', address:'' })
  const [msg, setMsg] = useState(null)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const submit = async (e)=>{
    e.preventDefault()
    const newErrors = {}
    if(!form.name.trim()) newErrors.name = 'Name is required'
    if(!form.email) newErrors.email = validateEmail(form.email) || 'Valid email required'
    if(!form.password) newErrors.password = validatePassword(form.password) || 'Password must be at least 8 characters with uppercase, lowercase, and special character'
    if(!form.phone.trim()) newErrors.phone = 'Phone is required'
    
    if(Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setMsg('Please fix errors above')
      return
    }
    
    setLoading(true)
    try{
      const res = await API.post('/receptionist/register-patient', form)
      setMsg('Patient registered successfully')
      setForm({ name:'', email:'', password:'', phone:'', dateOfBirth:'', gender:'', address:'' })
      setErrors({})
    }catch(err){ 
      setMsg(err.response?.data?.message || 'Error registering patient') 
    }finally{ setLoading(false) }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Register New Patient</h2>
      {msg && (
        <div className={`p-3 rounded mb-4 flex items-center gap-2 text-sm ${msg.includes('successfully') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          <CheckIcon /> {msg}
        </div>
      )}
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
          <div className="flex items-center gap-2 border border-slate-300 rounded px-3 py-2 focus-within:ring-2 focus-within:ring-sky-500">
            <UserIcon />
            <input placeholder="John Doe" value={form.name} onChange={e=>{setForm({...form, name:e.target.value}); setErrors({...errors, name:null})}} className="flex-1 outline-none" />
          </div>
          {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
          <input placeholder="patient@example.com" value={form.email} onChange={e=>{setForm({...form, email:e.target.value}); setErrors({...errors, email:null})}} className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 ${errors.email ? 'border-red-300' : 'border-slate-300'}`} />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Password *</label>
          <div className="flex items-center gap-2 border border-slate-300 rounded px-3 py-2 focus-within:ring-2 focus-within:ring-sky-500">
            <LockIcon />
            <input placeholder="Secure password" type="password" value={form.password} onChange={e=>{setForm({...form, password:e.target.value}); setErrors({...errors, password:null})}} className="flex-1 outline-none" />
          </div>
          {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Phone *</label>
          <div className="flex items-center gap-2 border border-slate-300 rounded px-3 py-2 focus-within:ring-2 focus-within:ring-sky-500">
            <PhoneIcon />
            <input placeholder="0300 1234567" value={form.phone} onChange={e=>{setForm({...form, phone:e.target.value}); setErrors({...errors, phone:null})}} className="flex-1 outline-none" />
          </div>
          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth</label>
          <input type="date" value={form.dateOfBirth} onChange={e=>setForm({...form, dateOfBirth:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Gender</label>
          <select value={form.gender} onChange={e=>setForm({...form, gender:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500">
            <option value="">Select gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
          <textarea placeholder="Patient's address" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" rows="2" />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading} className="bg-sky-600 hover:bg-sky-700 disabled:bg-slate-400 text-white px-4 py-2 rounded font-medium transition">
            {loading ? 'Registering...' : 'Register Patient'}
          </button>
        </div>
      </form>
    </div>
  )
}
