import { useEffect, useState } from 'react'
import API from '../services/api'
import Card from '../components/Card'
import BarChart from '../components/BarChart'

export default function AdminAnalytics(){
  const [data, setData] = useState(null)
  useEffect(()=>{ const fetch = async ()=>{ try{ const res = await API.get('/admin/analytics'); setData(res.data.data) }catch(e){console.error(e)} }; fetch() },[])

  if(!data) return <div className="text-slate-600">Loading...</div>

  const chartData = [
    { name: 'Total Users', value: data.totalUsers, color: 'bg-blue-500' },
    { name: 'Total Appointments', value: data.totalAppointments, color: 'bg-green-500' },
    { name: 'Completed', value: data.completedAppointments, color: 'bg-emerald-500' },
    { name: 'Total Doctors', value: data.totalDoctors, color: 'bg-purple-500' },
    { name: 'Total Patients', value: data.totalPatients, color: 'bg-pink-500' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-slate-900">System Analytics</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Total Users" value={data.totalUsers} />
        <Card title="Completion Rate" value={data.appointmentCompletionRate} />
        <Card title="Total Doctors" value={data.totalDoctors} />
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Key Metrics</h3>
        <BarChart data={chartData} />
      </div>
    </div>
  )
}
