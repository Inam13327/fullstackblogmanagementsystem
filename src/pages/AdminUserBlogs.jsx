import React, { useEffect, useState } from 'react'

const API_BASE = 'http://localhost:8080/api'

const AdminUserBlogs = () => {
  const [users, setUsers] = useState([])
  const [selected, setSelected] = useState('')
  const [blogs, setBlogs] = useState([])

  useEffect(() => {
    const loadUsers = async () => {
      const res = await fetch(`${API_BASE}/admin/users`)
      const data = await res.json()
      setUsers(data.users || [])
    }
    loadUsers()
  }, [])

  useEffect(() => {
    const loadBlogs = async () => {
      if (!selected) return setBlogs([])
      const res = await fetch(`${API_BASE}/admin/user-blogs?username=${encodeURIComponent(selected)}`)
      const data = await res.json()
      setBlogs(data.blogs || [])
    }
    loadBlogs()
  }, [selected])

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Users Blog</h1>
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select User</label>
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Choose a user</option>
          {users.map((u) => (
            <option key={u.id} value={u.username}>
              {u.username}
            </option>
          ))}
        </select>
      </div>
      {blogs.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-600">No blogs to display</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <div key={blog.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {blog.date} {blog.time}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">{blog.title}</h2>
                <p className="text-gray-600 leading-relaxed">{blog.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminUserBlogs
