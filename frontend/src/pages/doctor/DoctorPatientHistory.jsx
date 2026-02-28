import { useEffect, useState } from 'react'
import API from '../../services/api'

export default function DoctorPatientHistory(){
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/doctor/patient-history')
        setPatients(res.data.data || [])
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
        <h1 className="text-3xl font-bold text-slate-900">Patient History</h1>
        <p className="text-slate-600 mt-2">View medical records of your patients</p>
      </div>

      {patients.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="text-5xl mb-3">📋</div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">No Patient History</h3>
          <p className="text-slate-600">You haven't consulted any patients yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Patient Name</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Email</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Phone</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Last Visit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {patients.map(p => (
                    <tr key={p._id} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4 text-slate-900 font-medium">{p.userId?.name || 'N/A'}</td>
                      <td className="px-6 py-4 text-slate-600">{p.userId?.email || 'N/A'}</td>
                      <td className="px-6 py-4 text-slate-600">{p.phone || 'N/A'}</td>
                      <td className="px-6 py-4 text-slate-600">
                        {p.lastAppointment ? new Date(p.lastAppointment).toLocaleDateString() : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
