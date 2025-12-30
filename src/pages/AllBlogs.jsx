import React, { useEffect, useState } from 'react'
import { User, Calendar } from 'lucide-react'

const API_BASE = 'http://localhost:8080/api'

const AllBlogs = () => {
  const [blogs, setBlogs] = useState([])
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_BASE}/blogs`)
        const data = await res.json()
        setBlogs(data.blogs || [])
      } catch {
        setBlogs([])
      }
    }
    load()
  }, [])

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">All Blog Posts</h1>
          <p className="text-gray-500 mt-2">
            Viewing as <span className="font-semibold text-blue-600">{currentUser.username}</span>
          </p>
        </div>
        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
          Total Posts: {blogs.length}
        </div>
      </div>

      {blogs.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-400 mb-4">
            <Calendar className="h-16 w-16 mx-auto opacity-50" />
          </div>
          <h3 className="text-xl font-medium text-gray-900">No blogs yet</h3>
          <p className="text-gray-500 mt-2">Create your first blog post to get started</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <div key={blog.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <User className="h-4 w-4 mr-1" />
                    <span>{blog.author}</span>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {blog.date} {blog.time}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{blog.title}</h2>
                <p className="text-gray-600 mb-4 line-clamp-4 leading-relaxed">{blog.content}</p>
                <div className="flex justify-end items-center pt-4 border-t border-gray-50">
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Read More</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AllBlogs
