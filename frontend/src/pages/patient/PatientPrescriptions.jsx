import { useEffect, useState } from 'react'
import API from '../../services/api'
import { DownloadIcon, CalendarIcon } from '../../components/Icons'

export default function PatientPrescriptions(){
  const [prescriptions, setPrescriptions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/patient/prescriptions')
        setPrescriptions(res.data.data || [])
      }catch(err){ 
        console.error(err)
      }finally{
        setLoading(false)
      }
    }
    fetch()
  },[])

  const downloadPDF = async (id) => {
    try{
      const res = await API.get(`/patient/prescription-pdf/${id}`, { responseType: 'blob' })
      const url = window.URL.createObjectURL(new Blob([res.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `prescription-${id}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.parentChild.removeChild(link)
    }catch(err){ 
      window.showToast('Failed to download prescription', 'error')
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">My Prescriptions</h1>
        <p className="text-slate-600 mt-2">View and download your medication prescriptions</p>
      </div>

      {prescriptions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="text-5xl mb-3">💊</div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">No Prescriptions</h3>
          <p className="text-slate-600">Your prescriptions will appear here once a doctor prescribes medication.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {prescriptions.map((rx) => (
            <div key={rx._id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900">Rx Prescription</h3>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">Active</span>
                </div>

                <div className="space-y-3 mb-6">
                  {rx.diagnosis && (
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Diagnosis</p>
                      <p className="text-slate-800">{rx.diagnosis}</p>
                    </div>
                  )}

                  {rx.medicines && rx.medicines.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Medications</p>
                      <div className="space-y-2">
                        {rx.medicines.map((med, idx) => (
                          <div key={idx} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <p className="font-semibold text-slate-900">{med.name}</p>
                            <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-slate-600">
                              <div><span className="font-semibold">Dosage:</span> {med.dosage}</div>
                              <div><span className="font-semibold">Frequency:</span> {med.frequency}</div>
                              <div><span className="font-semibold">Duration:</span> {med.duration}</div>
                              {med.instructions && <div><span className="font-semibold">Instructions:</span> {med.instructions}</div>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-sm text-slate-500 pt-3 border-t">
                    <CalendarIcon />
                    {new Date(rx.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <button
                  onClick={() => downloadPDF(rx._id)}
                  className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg transition"
                >
                  <DownloadIcon /> Download as PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
