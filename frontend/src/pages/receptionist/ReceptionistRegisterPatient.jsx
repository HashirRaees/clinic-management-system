import { useState } from 'react'
import API from '../../services/api'
import { CheckIcon, UserIcon, LockIcon, PhoneIcon } from '../../components/Icons'
import { validateEmail, validatePassword } from '../../utils/validation'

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
      window.showToast('Patient registered', 'success')
    }catch(err){ 
      setMsg(err.response?.data?.message || 'Error registering patient')
      window.showToast('Error registering patient', 'error')
    }finally{ setLoading(false) }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">Register New Patient</h1>
        <p className="text-slate-600 mt-2">Add new patient to the system</p>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 max-w-2xl">
        {msg && (
          <div className={`p-4 rounded-lg mb-6 flex items-start gap-3 ${msg.includes('success') ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            {msg.includes('success') ? <CheckIcon /> : <span>❌</span>}
            <span className={msg.includes('success') ? 'text-green-700' : 'text-red-700'}>{msg}</span>
          </div>
        )}

        <form onSubmit={submit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
              <div className="relative">
                <div className="absolute left-3 top-3 text-slate-400"><UserIcon /></div>
                <input 
                  value={form.name} 
                  onChange={e=>setForm({...form, name:e.target.value})} 
                  placeholder="John Doe"
                  className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg transition focus:outline-none ${errors.name ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50 focus:border-sky-500 focus:bg-white'}`}
                />
              </div>
              {errors.name && <p className="text-red-600 text-sm mt-2">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number *</label>
              <div className="relative">
                <div className="absolute left-3 top-3 text-slate-400"><PhoneIcon /></div>
                <input 
                  value={form.phone} 
                  onChange={e=>setForm({...form, phone:e.target.value})} 
                  placeholder="+1 (555) 123-4567"
                  className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg transition focus:outline-none ${errors.phone ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50 focus:border-sky-500 focus:bg-white'}`}
                />
              </div>
              {errors.phone && <p className="text-red-600 text-sm mt-2">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
            <div className="relative">
              <div className="absolute left-3 top-3 text-slate-400"><UserIcon /></div>
              <input 
                type="email"
                value={form.email} 
                onChange={e=>setForm({...form, email:e.target.value})} 
                placeholder="patient@example.com"
                className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg transition focus:outline-none ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50 focus:border-sky-500 focus:bg-white'}`}
              />
            </div>
            {errors.email && <p className="text-red-600 text-sm mt-2">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Password *</label>
            <div className="relative">
              <div className="absolute left-3 top-3 text-slate-400"><LockIcon /></div>
              <input 
                type="password" 
                value={form.password} 
                onChange={e=>setForm({...form, password:e.target.value})} 
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg transition focus:outline-none ${errors.password ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50 focus:border-sky-500 focus:bg-white'}`}
              />
            </div>
            {errors.password && <p className="text-red-600 text-sm mt-2">{errors.password}</p>}
            <p className="text-xs text-slate-500 mt-2">Minimum 8 characters, must include uppercase, lowercase, and special character</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Date of Birth</label>
              <input 
                type="date"
                value={form.dateOfBirth} 
                onChange={e=>setForm({...form, dateOfBirth:e.target.value})} 
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Gender</label>
              <select
                value={form.gender} 
                onChange={e=>setForm({...form, gender:e.target.value})} 
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:outline-none transition"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Address</label>
            <input 
              value={form.address} 
              onChange={e=>setForm({...form, address:e.target.value})} 
              placeholder="123 Main Street, City, State 12345"
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:outline-none transition"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 disabled:from-slate-400 disabled:to-slate-400 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Registering...
              </>
            ) : (
              <>
                <CheckIcon /> Register Patient
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
