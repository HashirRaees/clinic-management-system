import { useEffect, useState } from 'react'
import API from '../services/api'
import Table from '../components/Table'

export default function AdminDoctors(){
  const [doctors, setDoctors] = useState([])

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/admin/doctors')
        setDoctors(res.data.data)
      }catch(err){ console.error(err) }
    }
    fetch()
  },[])

  const columns = [
    { label: 'Name', render: r => r.userId?.name },
    { label: 'Email', render: r => r.userId?.email },
    { label: 'Specialization', key: 'specialization' }
  ]

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Doctors</h2>
      <Table columns={columns} data={doctors} />
    </div>
  )
}
