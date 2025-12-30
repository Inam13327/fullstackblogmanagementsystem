import React, { useEffect, useState } from 'react'

const API_BASE = 'http://localhost:8080/api'

const AdminUploads = () => {
  const [rows, setRows] = useState([])

  useEffect(() => {
    const load = async () => {
      const res = await fetch(`${API_BASE}/admin/uploads`)
      const data = await res.json()
      setRows(data.uploads || [])
    }
    load()
  }, [])

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Uploads</h1>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{r.username}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{r.title}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{r.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminUploads
