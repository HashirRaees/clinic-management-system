import { useEffect, useState } from 'react'

let toastId = 0

export default function Toast(){
  const [toasts, setToasts] = useState([])

  window.showToast = (message, type='info', duration=3000)=>{
    const id = toastId++
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(()=>setToasts(prev => prev.filter(t=>t.id !== id)), duration)
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map(t=> (
        <div key={t.id} className={`p-3 rounded shadow text-white text-sm ${t.type==='error' ? 'bg-red-500' : t.type==='success' ? 'bg-green-500' : 'bg-blue-500'}`}>
          {t.message}
        </div>
      ))}
    </div>
  )
}
