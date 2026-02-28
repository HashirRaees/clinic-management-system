import { useEffect, useState } from 'react'
import API from '../../services/api'
import BarChart from '../../components/BarChart'

export default function AdminAnalytics(){
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/admin/analytics')
        setData(res.data.data)
      }catch(err){ 
        console.error(err)
      }finally{
        setLoading(false)
      }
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

  if(!data) return <div className="text-slate-600 py-12 text-center">Failed to load analytics</div>

  const chartData = [
    { name: 'Total Users', value: data.totalUsers || 0, color: 'bg-blue-500' },
    { name: 'Total Appointments', value: data.totalAppointments || 0, color: 'bg-green-500' },
    { name: 'Completed', value: data.completedAppointments || 0, color: 'bg-emerald-500' },
    { name: 'Total Doctors', value: data.totalDoctors || 0, color: 'bg-purple-500' },
    { name: 'Total Patients', value: data.totalPatients || 0, color: 'bg-pink-500' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">System Analytics</h1>
        <p className="text-slate-600 mt-2">Comprehensive clinic statistics and reports</p>
      </div>

      {/* Key Metrics */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Key Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-lg">
            <p className="text-white/80 text-sm font-medium mb-2">TOTAL USERS</p>
            <p className="text-5xl font-bold">{data.totalUsers || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-8 text-white shadow-lg">
            <p className="text-white/80 text-sm font-medium mb-2">APPOINTMENT COMPLETION RATE</p>
            <p className="text-5xl font-bold">{data.appointmentCompletionRate || 0}%</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-8 text-white shadow-lg">
            <p className="text-white/80 text-sm font-medium mb-2">TOTAL DOCTORS</p>
            <p className="text-5xl font-bold">{data.totalDoctors || 0}</p>
          </div>
        </div>
      </div>

      {/* Visualization */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">System Overview</h2>
        <BarChart data={chartData} />
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <p className="text-slate-600 text-sm font-semibold mb-2">TOTAL APPOINTMENTS</p>
          <p className="text-4xl font-bold text-slate-900">{data.totalAppointments || 0}</p>
          <p className="text-xs text-slate-500 mt-3">All scheduled appointments</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <p className="text-slate-600 text-sm font-semibold mb-2">COMPLETED APPOINTMENTS</p>
          <p className="text-4xl font-bold text-emerald-600">{data.completedAppointments || 0}</p>
          <p className="text-xs text-slate-500 mt-3">Successfully completed</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <p className="text-slate-600 text-sm font-semibold mb-2">TOTAL PATIENTS</p>
          <p className="text-4xl font-bold text-slate-900">{data.totalPatients || 0}</p>
          <p className="text-xs text-slate-500 mt-3">Registered patients</p>
        </div>
      </div>
    </div>
  )
}
