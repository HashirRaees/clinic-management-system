import { useEffect, useState } from 'react'
import API from '../services/api'
import Table from '../components/Table'

export default function AdminPatients(){
  const [patients, setPatients] = useState([])

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/admin/patients')
        setPatients(res.data.data)
      }catch(err){ console.error(err) }
    }
    fetch()
  },[])

  const columns = [
    { label: 'Name', key: 'userId', render: (r) => r.userId?.name },
    { label: 'Email', key: 'userId', render: (r) => r.userId?.email },
    { label: 'Phone', key: 'phone' },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Patients</h2>
      </div>

      <div>
        <Table columns={columns} data={patients} />
      </div>
    </div>
  )
}
