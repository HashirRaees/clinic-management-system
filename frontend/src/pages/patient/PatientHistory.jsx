import { useEffect, useState } from 'react'
import API from '../../services/api'
import { CalendarIcon, DownloadIcon } from '../../components/Icons'

export default function PatientHistory(){
  const [history, setHistory] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/patient/medical-history')
        setHistory(res.data.data)
      }catch(err){ 
        console.error(err)
      }finally{
        setLoading(false)
      }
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
        <h1 className="text-3xl font-bold text-slate-900">Medical History</h1>
        <p className="text-slate-600 mt-2">Complete timeline of your medical records</p>
      </div>

      {!history || history.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="text-5xl mb-3">📋</div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">No Medical History</h3>
          <p className="text-slate-600">Your medical history will appear here once you visit a doctor.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map((item, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 p-6 hover:border-sky-300 hover:shadow-md transition">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CalendarIcon />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900">{item.type || 'Medical Record'}</h3>
                    <p className="text-sm text-slate-500 mt-1">
                      {item.date ? new Date(item.date).toLocaleDateString() : new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
              
              {item.diagnosis && (
                <div className="mb-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs font-semibold text-blue-600 uppercase mb-1">Diagnosis</p>
                  <p className="text-slate-800">{item.diagnosis}</p>
                </div>
              )}
              
              {item.symptoms && (
                <div className="mb-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-xs font-semibold text-green-600 uppercase mb-1">Symptoms</p>
                  <p className="text-slate-800">{item.symptoms}</p>
                </div>
              )}
              
              {item.treatmentPlan && (
                <div className="mb-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <p className="text-xs font-semibold text-purple-600 uppercase mb-1">Treatment Plan</p>
                  <p className="text-slate-800">{item.treatmentPlan}</p>
                </div>
              )}
              
              {item.appointmentDate && (
                <div className="text-xs text-slate-500">
                  <span className="font-semibold">Date:</span> {new Date(item.appointmentDate).toLocaleDateString()}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
