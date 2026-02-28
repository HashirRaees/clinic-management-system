import { useEffect, useState } from 'react'
import API from '../../services/api'
import { DoctorIcon, UserIcon } from '../../components/Icons'

export default function AdminDoctors(){
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/admin/doctors')
        setDoctors(res.data.data || [])
      }catch(err){ console.error(err) }
      finally{ setLoading(false) }
    }
    fetch()
  },[])

  if(loading) return (
    <div className="flex items-center justify-center h-96">
      <svg className="animate-spin h-12 w-12 text-sky-600" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">Doctor Management</h1>
        <p className="text-slate-600 mt-2">Total doctors: <strong>{doctors.length}</strong></p>
      </div>

      {doctors.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="text-5xl mb-3">🏥</div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">No Doctors</h3>
          <p className="text-slate-600">No doctors registered yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((d) => (
            <div key={d._id} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <DoctorIcon />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-slate-900">{d.userId?.name || 'N/A'}</h3>
              <p className="text-slate-600 text-sm mt-3">{d.userId?.email || 'N/A'}</p>
              {d.specialization && (
                <p className="text-sm text-purple-600 font-semibold mt-2">🎓 {d.specialization}</p>
              )}
              {d.qualifications && (
                <p className="text-xs text-slate-500 mt-3">{d.qualifications}</p>
              )}
              <div className="mt-4 pt-4 border-t border-slate-200">
                <p className="text-xs text-slate-500">Joined: {d.userId?.createdAt ? new Date(d.userId.createdAt).toLocaleDateString() : 'N/A'}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
