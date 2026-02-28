import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../../services/api'
import { validateForm, validateEmail, validatePassword } from '../../utils/validation'
import { UserIcon, LockIcon, PhoneIcon, CheckIcon } from '../../components/Icons'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'Patient' })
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
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email) newErrors.email = validateEmail(form.email) || 'Valid email required'
    if (!form.password) newErrors.password = validatePassword(form.password) || 'Password requirements not met'
    if (!form.phone.trim()) newErrors.phone = 'Phone is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    setLoading(true)
    try {
      const res = await API.post('/auth/register', form)
      const { token, refreshToken } = res.data
      if (token) {
        localStorage.setItem('accessToken', token)
        localStorage.setItem('refreshToken', refreshToken)
        window.showToast('Account created successfully', 'success')
        navigate('/dashboard', { replace: true })
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed'
      setErrors({ form: msg })
      window.showToast(msg, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 py-12 bg-slate-50">
      <div className="w-full max-w-md relative z-10 animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-6 shadow-md shadow-blue-600/20">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">ClinicHub</h1>
          <p className="text-slate-500 font-medium">Create Your Account</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl overflow-hidden p-8 shadow-xl shadow-slate-200/50 border border-slate-100 mb-8">
          <div className="w-full">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Get Started</h2>

            {errors.form && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <div className="text-sm text-red-700 font-medium">{errors.form}</div>
              </div>
            )}

            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
                <div className="relative group">
                  <div className="absolute left-4 top-3 text-slate-400 group-focus-within:text-blue-600 transition-colors"><UserIcon /></div>
                  <input
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className={`w-full pl-12 pr-4 py-2.5 border border-slate-200 bg-slate-50 text-slate-900 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white placeholder-slate-400 ${errors.name ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : ''}`}
                  />
                </div>
                {errors.name && <p className="text-red-500 text-sm mt-1.5 font-medium">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                <div className="relative group">
                  <div className="absolute left-4 top-3 text-slate-400 group-focus-within:text-blue-600 transition-colors"><UserIcon /></div>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className={`w-full pl-12 pr-4 py-2.5 border border-slate-200 bg-slate-50 text-slate-900 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white placeholder-slate-400 ${errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : ''}`}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-sm mt-1.5 font-medium">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone Number</label>
                <div className="relative group">
                  <div className="absolute left-4 top-3 text-slate-400 group-focus-within:text-blue-600 transition-colors"><PhoneIcon /></div>
                  <input
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 (555) 123-4567"
                    className={`w-full pl-12 pr-4 py-2.5 border border-slate-200 bg-slate-50 text-slate-900 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white placeholder-slate-400 ${errors.phone ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : ''}`}
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-sm mt-1.5 font-medium">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
                <div className="relative group">
                  <div className="absolute left-4 top-3 text-slate-400 group-focus-within:text-blue-600 transition-colors"><LockIcon /></div>
                  <input
                    type="password"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••"
                    className={`w-full pl-12 pr-4 py-2.5 border border-slate-200 bg-slate-50 text-slate-900 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white placeholder-slate-400 ${errors.password ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : ''}`}
                  />
                </div>
                {errors.password && <p className="text-red-500 text-sm mt-1.5 font-medium">{errors.password}</p>}
                <p className="text-xs text-slate-500 mt-1.5">Minimum 8 chars, 1 uppercase, 1 lowercase, 1 symbol</p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 mt-6 shadow-sm hover:shadow"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating account...
                  </>
                ) : (
                  <>
                    <CheckIcon /> Create Account
                  </>
                )}
              </button>
            </form>

            <div className="mt-8">
              <p className="text-center text-slate-500 text-sm">
                Already have an account? <Link to="/login" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">Sign in</Link>
              </p>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-400 text-sm mt-8">
          Secure clinic management system. All rights reserved.
        </p>
      </div>
    </div>
  )
}
