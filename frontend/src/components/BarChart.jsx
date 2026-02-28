export default function BarChart({ data, max }){
  const maxVal = max || Math.max(...data.map(d=>d.value))
  return (
    <div className="space-y-2">
      {data.map(d=> (
        <div key={d.name}>
          <div className="text-xs font-medium text-slate-700">{d.name}</div>
          <div className="bg-slate-200 rounded h-4 overflow-hidden">
            <div className={`h-full ${d.color||'bg-sky-600'}`} style={{width: `${(d.value/maxVal)*100}%`}} />
          </div>
          <div className="text-xs text-slate-500">{d.value}</div>
        </div>
      ))}
    </div>
  )
}
