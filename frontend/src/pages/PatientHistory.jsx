import { useEffect, useState } from 'react'
import API from '../services/api'

export default function PatientHistory(){
  const [timeline, setTimeline] = useState([])

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/patient/history')
        setTimeline(res.data.data)
      }catch(err){ console.error(err) }
    }
    fetch()
  },[])

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Medical History</h2>
      {timeline.length===0 && <p className="text-slate-600">No records found.</p>}
      <div className="flow-root">
        <ul className="-mb-8">
          {timeline.map((item, idx)=> (
            <li key={idx} className="mb-8">
              <div className="relative pb-8">
                <span className="absolute left-0 -ml-1.5 mt-1 w-3 h-3 rounded-full bg-sky-600" />
                <div className="ml-6">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-slate-800">{item.type}</div>
                    <div className="text-sm text-slate-500">{new Date(item.date).toLocaleString()}</div>
                  </div>
                  <div className="mt-2 text-sm text-slate-700">{item.type==='Diagnosis' ? item.data.diagnosis : item.type==='Prescription' ? `${item.data.medicines?.length||0} medicines` : item.data.reason || ''}</div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
