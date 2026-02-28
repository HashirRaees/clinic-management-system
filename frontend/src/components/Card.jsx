export default function Card({ title, value, children }){
  return (
    <div className="bg-white p-5 rounded-lg shadow-sm">
      {title && <div className="text-sm text-slate-500">{title}</div>}
      {value && <div className="text-2xl font-semibold mt-2">{value}</div>}
      {children}
    </div>
  )
}
