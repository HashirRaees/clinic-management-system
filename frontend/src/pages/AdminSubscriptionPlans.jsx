import { useEffect, useState } from 'react'
import API from '../services/api'

export default function AdminSubscriptionPlans(){
  const [plans, setPlans] = useState([])
  useEffect(()=>{ const fetch = async ()=>{ try{ const res = await API.get('/admin/subscription-plans'); setPlans(res.data.data) }catch(e){console.error(e)} }; fetch() },[])

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Subscription Plans</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map(p=> (
          <div key={p._id} className="bg-white p-4 rounded shadow">
            <div className="text-lg font-semibold">{p.name}</div>
            <div className="text-sm text-slate-500">{p.description}</div>
            <div className="mt-2 font-semibold">${p.price}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
