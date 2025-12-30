import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AllBlogs from './pages/AllBlogs'
import AddBlog from './pages/AddBlog'
import AdminDashboard from './pages/AdminDashboard'
import AdminUsers from './pages/AdminUsers'
import AdminUploads from './pages/AdminUploads'
import AdminUserBlogs from './pages/AdminUserBlogs'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Navigate to="all-blogs" replace />} />
          <Route path="all-blogs" element={<AllBlogs />} />
          <Route path="add-blog" element={<AddBlog />} />
        </Route>
        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<Navigate to="users" replace />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="uploads" element={<AdminUploads />} />
          <Route path="user-blogs" element={<AdminUserBlogs />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
