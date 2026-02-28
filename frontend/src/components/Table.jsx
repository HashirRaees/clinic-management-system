export default function Table({ columns, data }){
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead>
          <tr>
            {columns.map((c,i)=> (
              <th key={i} className="text-left text-sm text-slate-600 p-3 border-b">{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row,idx)=> (
            <tr key={idx} className="hover:bg-slate-50">
              {columns.map((c,ci)=> (
                <td key={ci} className="p-3 text-sm text-slate-700 border-b">{c.render ? c.render(row) : row[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
