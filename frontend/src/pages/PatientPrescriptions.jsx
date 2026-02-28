import { useEffect, useState } from 'react'
import API from '../services/api'

export default function PatientPrescriptions(){
  const [prescriptions, setPrescriptions] = useState([])

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/patient/prescriptions')
        setPrescriptions(res.data.data)
      }catch(err){ console.error(err) }
    }
    fetch()
  },[])

  const download = (id)=>{
    window.open(`${import.meta.env.VITE_API_BASE_URL||'http://localhost:5000'}/api/patient/prescription/${id}/download`, '_blank')
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Prescriptions</h2>
      <div className="grid gap-3">
        {prescriptions.map(p=> (
          <div key={p._id} className="bg-white p-3 rounded shadow flex justify-between items-center">
            <div>
              <div className="text-sm font-medium">{p.diagnosis || 'Prescription'}</div>
              <div className="text-sm text-slate-500">Issued: {new Date(p.issuedDate).toLocaleDateString()}</div>
            </div>
            <div>
              <button onClick={()=>download(p._id)} className="bg-sky-600 text-white px-3 py-1 rounded">Download PDF</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
