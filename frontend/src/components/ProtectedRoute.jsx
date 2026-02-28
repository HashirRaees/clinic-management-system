import { Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import API from '../services/api'

export default function ProtectedRoute({ Component, allowedRoles }){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await API.get('/auth/me')
        setUser(res.data.user)
      }catch(e){
        setUser(null)
      }finally{
        setLoading(false)
      }
    }
    fetch()
  },[])

  if (loading) return <div className="text-center mt-12">Loading...</div>
  if (!user) return <Navigate to="/login" />
  if (allowedRoles && !allowedRoles.includes(user.role)) return <div className="text-center mt-12">Access Denied</div>

  return <Component />
}
