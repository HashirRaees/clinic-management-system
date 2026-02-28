import { useEffect, useState } from 'react'
import API from '../services/api'

export default function ReceptionistSchedule(){
  const [date, setDate] = useState('')
  const [appointments, setAppointments] = useState([])

  const fetch = async (d)=>{
    try{
      const q = d ? `?date=${d}` : ''
      const res = await API.get(`/receptionist/appointments${q}`)
      setAppointments(res.data.data)
    }catch(err){ console.error(err) }
  }

  useEffect(()=>{ fetch(date) },[date])

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="border rounded px-3 py-2" />
        <button onClick={()=>fetch(date)} className="bg-sky-600 text-white px-3 py-2 rounded">Load</button>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold">Schedule</h3>
        <ul className="mt-3 space-y-2">
          {appointments.map(a=> (
            <li key={a._id} className="border p-3 rounded">
              <div className="flex justify-between">
                <div>
                  <div className="text-sm font-medium">{a.patientId?.name}</div>
                  <div className="text-sm text-slate-500">{new Date(a.appointmentDate).toLocaleString()} — {a.timeSlot}</div>
                </div>
                <div className="text-sm">{a.status}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
