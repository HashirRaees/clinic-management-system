import { useEffect, useState } from 'react'
import API from '../services/api'
import Table from '../components/Table'

export default function AdminReceptionists(){
  const [items, setItems] = useState([])

  useEffect(()=>{
    const fetch = async ()=>{
      try{ const res = await API.get('/admin/receptionists'); setItems(res.data.data) }catch(e){console.error(e)}
    }
    fetch()
  },[])

  const columns = [ { label:'Name', render: r=> r.userId?.name }, { label:'Email', render: r=> r.userId?.email }, { label:'Employee ID', key:'employeeId' } ]

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Receptionists</h2>
      <Table columns={columns} data={items} />
    </div>
  )
}
