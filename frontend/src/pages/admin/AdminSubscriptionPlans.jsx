import { useEffect, useState } from 'react'
import API from '../../services/api'

export default function AdminSubscriptionPlans(){
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/admin/subscription-plans')
        setPlans(res.data.data || [])
      }catch(err){ console.error(err) }
      finally{ setLoading(false) }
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
        <h1 className="text-3xl font-bold text-slate-900">Subscription Plans</h1>
        <p className="text-slate-600 mt-2">Manage available subscription plans</p>
      </div>

      {plans.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="text-5xl mb-3">💳</div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">No Plans</h3>
          <p className="text-slate-600">No subscription plans available.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div key={p._id} className={`rounded-xl p-6 border-2 transition ${p.isPopular ? 'border-sky-500 bg-sky-50 shadow-lg' : 'border-slate-200 bg-white'}`}>
              {p.isPopular && (
                <div className="bg-sky-600 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-4">
                  ⭐ POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{p.name || 'Plan'}</h3>
              <p className="text-slate-600 text-sm mb-4">{p.description || 'Plan description'}</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900">${p.price || '0'}</span>
                <span className="text-slate-600 ml-2">/month</span>
              </div>

              {p.features && Array.isArray(p.features) && (
                <ul className="space-y-3 mb-6">
                  {p.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span className="text-slate-700">{f}</span>
                    </li>
                  ))}
                </ul>
              )}

              <button className={`w-full py-2 rounded-lg font-semibold transition ${p.isPopular ? 'bg-sky-600 text-white hover:bg-sky-700' : 'bg-slate-200 text-slate-900 hover:bg-slate-300'}`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
