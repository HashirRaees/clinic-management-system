import { useEffect, useState } from 'react'
import API from '../services/api'
import Table from '../components/Table'

export default function DoctorAppointments(){
  const [appointments, setAppointments] = useState([])

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/doctor/appointments')
        setAppointments(res.data.data)
      }catch(err){ console.error(err) }
    }
    fetch()
  },[])

  const columns = [
    { label: 'Patient', key: 'patientId', render: (r)=> r.patientId?.name },
    { label: 'Date', key: 'appointmentDate', render: (r)=> new Date(r.appointmentDate).toLocaleString() },
    { label: 'Timeslot', key: 'timeSlot' },
    { label: 'Status', key: 'status' },
  ]

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">My Appointments</h2>
      <Table columns={columns} data={appointments} />
    </div>
  )
}
