import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Users, Table, Newspaper, LogOut } from 'lucide-react'

const AdminSidebar = () => {
  const navigate = useNavigate()
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}')

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    navigate('/')
  }

  return (
    <div className="w-64 bg-white h-screen shadow-lg flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold text-blue-600">Admin</h2>
        <p className="text-sm text-gray-500 mt-1">Signed in as {currentUser.username}</p>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 text-gray-700 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`
          }
        >
          <Users className="h-5 w-5 mr-3" />
          Users
        </NavLink>
        <NavLink
          to="/admin/uploads"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 text-gray-700 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`
          }
        >
          <Table className="h-5 w-5 mr-3" />
          Uploads
        </NavLink>
        <NavLink
          to="/admin/user-blogs"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 text-gray-700 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`
          }
        >
          <Newspaper className="h-5 w-5 mr-3" />
          Users Blog
        </NavLink>
      </nav>
      <div className="p-4 border-t">
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-4 py-3 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
        >
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </button>
      </div>
    </div>
  )
}

export default AdminSidebar
