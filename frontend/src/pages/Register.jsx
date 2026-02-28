import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api'
import { validateForm } from '../utils/validation'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('Patient')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (localStorage.getItem('accessToken')) {
      navigate('/dashboard')
    }
  }, [navigate])

  const submit = async (e) => {
    e.preventDefault()
    const formErrors = validateForm({ name, email, password }, { name: { required: true }, email: { required: true, email: true }, password: { required: true, password: true } })
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }
    setErrors({})
    setLoading(true)
    try{
      const res = await API.post('/auth/register', { name, email, password, role })
      if (res.data.token) {
        localStorage.setItem('accessToken', res.data.token)
        localStorage.setItem('refreshToken', res.data.refreshToken)
        window.showToast('Registration successful', 'success')
        navigate('/dashboard', { replace: true })
      }
    }catch(err){
      const msg = err.response?.data?.message || 'Registration failed'
      setErrors({ form: msg })
      window.showToast(msg, 'error')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-6">Create Account</h2>
      {errors.form && <div className="text-red-600 text-sm mb-3 p-2 bg-red-50 rounded">{errors.form}</div>}
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} className={`w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-sky-500'}`} />
          {errors.name && <div className="text-red-600 text-xs mt-1">{errors.name}</div>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} className={`w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-sky-500'}`} />
          {errors.email && <div className="text-red-600 text-xs mt-1">{errors.email}</div>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className={`w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 ${errors.password ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-sky-500'}`} />
          {errors.password && <div className="text-red-600 text-xs mt-1">{errors.password}</div>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Role</label>
          <select value={role} onChange={e=>setRole(e.target.value)} className="w-full border border-slate-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-sky-500">
            <option value="Patient">Patient</option>
            <option value="Receptionist">Receptionist</option>
            <option value="Doctor">Doctor</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <button disabled={loading} className="w-full bg-sky-600 text-white py-2 rounded-lg hover:bg-sky-700 disabled:opacity-50">{loading ? 'Creating account...' : 'Create account'}</button>
      </form>
    </div>
  )
}
