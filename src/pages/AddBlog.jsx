import React, { useState } from 'react'
import { Save } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const API_BASE = 'http://localhost:8080/api'

const AddBlog = () => {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}')
    try {
      const res = await fetch(`${API_BASE}/blogs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content, username: user.username })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'create_failed')
      setTitle('')
      setContent('')
      navigate('/dashboard/all-blogs')
    } catch (err) {
      setError('Failed to publish blog')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Create New Blog Post</h1>
          <p className="text-gray-500 mt-1">Share your thoughts with the world</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Blog Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter an engaging title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
            <textarea
              required
              rows="8"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Write your blog content here..."
            ></textarea>
          </div>

          {error && <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2">{error}</div>}

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-60"
            >
              <Save className="h-5 w-5 mr-2" />
              Publish Blog
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddBlog
