import { useEffect, useState } from 'react'
import API from '../../services/api'
import { PhoneIcon, UserIcon, CalendarIcon } from '../../components/Icons'

export default function PatientProfile(){
  const [profile, setProfile] = useState(null)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({})
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/patient/profile')
        setProfile(res.data.data)
        setForm(res.data.data)
      }catch(err){ 
        setMessage('Failed to load profile')
      }finally{
        setLoading(false)
      }
    }
    fetch()
  },[])

  const save = async ()=>{
    try{
      const res = await API.put('/patient/profile', form)
      setProfile(res.data.data)
      setEditing(false)
      setMessage('Profile updated successfully')
      window.showToast('Profile updated', 'success')
    }catch(err){ 
      setMessage(err.response?.data?.message || 'Error updating profile')
      window.showToast('Error updating profile', 'error')
    }
  }

  if(loading) return (
    <div className="flex items-center justify-center h-96">
      <svg className="animate-spin h-12 w-12 text-sky-600" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </div>
  )

  if(!profile) return <div className="text-center text-slate-600 py-12">Failed to load profile</div>

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>
          <p className="text-slate-600 mt-2">Manage your personal information</p>
        </div>
        <button 
          onClick={()=>setEditing(!editing)}
          className={`px-6 py-3 rounded-lg font-semibold transition ${editing ? 'bg-slate-600 text-white hover:bg-slate-700' : 'bg-sky-600 text-white hover:bg-sky-700'}`}
        >
          {editing ? '✕ Close' : '✏️ Edit'}
        </button>
      </div>

      {message && (
        <div className={`p-4 rounded-lg ${message.includes('success') || message.includes('updated') ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {message}
        </div>
      )}

      {!editing ? (
        // View Mode
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-8 space-y-6">
            {/* Profile Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Full Name</label>
                  <p className="text-xl font-semibold text-slate-900">{profile.userId?.name || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Email Address</label>
                  <p className="text-xl font-semibold text-slate-900">{profile.userId?.email || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Phone Number</label>
                  <p className="text-xl font-semibold text-slate-900 flex items-center gap-2">
                    <PhoneIcon /> {profile.phone || 'N/A'}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Date of Birth</label>
                  <p className="text-xl font-semibold text-slate-900 flex items-center gap-2">
                    <CalendarIcon /> {profile.dateOfBirth ? new Date(profile.dateOfBirth).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Gender</label>
                  <p className="text-xl font-semibold text-slate-900">{profile.gender || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Address</label>
                  <p className="text-xl font-semibold text-slate-900">{profile.address || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Edit Mode
        <div className="bg-white rounded-2xl border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Edit Profile</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
              <div className="relative">
                <div className="absolute left-3 top-3 text-slate-400"><PhoneIcon /></div>
                <input 
                  value={form.phone||''} 
                  onChange={e=>setForm({...form, phone:e.target.value})} 
                  className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:outline-none transition"
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Address</label>
              <input 
                value={form.address||''} 
                onChange={e=>setForm({...form, address:e.target.value})} 
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:outline-none transition"
                placeholder="Enter your address"
              />
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button 
                onClick={save}
                className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg transition"
              >
                💾 Save Changes
              </button>
              <button 
                onClick={()=>{
                  setEditing(false)
                  setForm(profile)
                }}
                className="px-6 py-3 bg-slate-300 hover:bg-slate-400 text-slate-900 font-semibold rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
