import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api'
import { validateForm } from '../utils/validation'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
    const formErrors = validateForm({ email, password }, { email: { required: true, email: true }, password: { required: true } })
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }
    setErrors({})
    setLoading(true)
    try{
      const res = await API.post('/auth/login', { email, password })
      const { token, refreshToken } = res.data
      if (token) {
        localStorage.setItem('accessToken', token)
        localStorage.setItem('refreshToken', refreshToken)
        window.showToast('Login successful', 'success')
        navigate('/dashboard', { replace: true })
      }
    }catch(err){
      const msg = err.response?.data?.message || 'Login failed'
      setErrors({ form: msg })
      window.showToast(msg, 'error')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-6">Sign In</h2>
      {errors.form && <div className="text-red-600 text-sm mb-3 p-2 bg-red-50 rounded">{errors.form}</div>}
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} className={`w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 ${ errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-sky-500'}`} />
          {errors.email && <div className="text-red-600 text-xs mt-1">{errors.email}</div>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className={`w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 ${errors.password ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-sky-500'}`} />
          {errors.password && <div className="text-red-600 text-xs mt-1">{errors.password}</div>}
        </div>
        <button disabled={loading} className="w-full bg-sky-600 text-white py-2 rounded-lg hover:bg-sky-700 disabled:opacity-50">{loading ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </div>
  )
}
