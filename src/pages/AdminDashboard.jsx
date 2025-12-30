import React from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import AdminSidebar from '../components/AdminSidebar'

const AdminDashboard = () => {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}')
  if (currentUser.role !== 'admin') return <Navigate to="/" replace />
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="ml-64 p-8">
        <Outlet />
      </div>
    </div>
  )
}

export default AdminDashboard
