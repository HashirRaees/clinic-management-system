import { useEffect, useState } from 'react'
import API from '../services/api'

export default function PatientProfile(){
  const [profile, setProfile] = useState(null)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({})

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/patient/profile')
        setProfile(res.data.data)
        setForm(res.data.data)
      }catch(err){ }
    }
    fetch()
  },[])

  const save = async ()=>{
    try{
      const res = await API.put('/patient/profile', form)
      setProfile(res.data.data)
      setEditing(false)
    }catch(err){ console.error(err) }
  }

  if(!profile) return <div className="text-center text-slate-600">Loading...</div>

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Patient Profile</h2>
        <button onClick={()=>setEditing(!editing)} className="text-sm bg-sky-600 text-white px-3 py-1 rounded">{editing ? 'Close' : 'Edit'}</button>
      </div>

      {!editing ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div>
            <div className="text-sm text-slate-500">Phone</div>
            <div className="text-base">{profile.phone}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500">DOB</div>
            <div className="text-base">{profile.dateOfBirth ? new Date(profile.dateOfBirth).toLocaleDateString() : 'N/A'}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500">Gender</div>
            <div className="text-base">{profile.gender || 'N/A'}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500">Address</div>
            <div className="text-base">{profile.address || 'N/A'}</div>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div>
            <label className="block text-sm text-slate-700">Phone</label>
            <input value={form.phone||''} onChange={e=>setForm({...form, phone:e.target.value})} className="w-full border rounded px-3 py-2 mt-1" />
          </div>
          <div>
            <label className="block text-sm text-slate-700">Address</label>
            <input value={form.address||''} onChange={e=>setForm({...form, address:e.target.value})} className="w-full border rounded px-3 py-2 mt-1" />
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={save} className="bg-sky-600 text-white px-4 py-2 rounded">Save changes</button>
            <button onClick={()=>setEditing(false)} className="px-4 py-2">Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}
