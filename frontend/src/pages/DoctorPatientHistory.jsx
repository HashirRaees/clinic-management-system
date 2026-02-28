import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import API from '../services/api'

export default function DoctorPatientHistory(){
  const { patientId } = useParams()
  const [history, setHistory] = useState(null)

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get(`/doctor/patient-history/${patientId}`)
        setHistory(res.data.data)
      }catch(err){ console.error(err) }
    }
    if (patientId) fetch()
  },[patientId])

  if(!history) return <div className="text-slate-600">Loading...</div>

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Patient: {history.patient.userId?.name || history.patient._id}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-slate-500">Appointments</div>
          <div className="text-lg font-semibold mt-2">{history.appointments}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-slate-500">Diagnoses</div>
          <div className="text-lg font-semibold mt-2">{history.diagnoses}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-slate-500">Prescriptions</div>
          <div className="text-lg font-semibold mt-2">{history.prescriptions}</div>
        </div>
      </div>
    </div>
  )
}
