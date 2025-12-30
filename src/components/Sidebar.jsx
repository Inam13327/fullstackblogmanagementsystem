import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, LogOut, Shield } from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  return (
    <div className="w-64 bg-white h-screen shadow-lg flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold text-blue-600">BlogAdmin</h2>
        <p className="text-sm text-gray-500 mt-1">Welcome, {currentUser.username}</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <NavLink
          to="/dashboard/all-blogs"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 text-gray-700 rounded-lg transition-colors ${
              isActive ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
            }`
          }
        >
          <LayoutDashboard className="h-5 w-5 mr-3" />
          All Blogs
        </NavLink>

        <NavLink
          to="/dashboard/add-blog"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 text-gray-700 rounded-lg transition-colors ${
              isActive ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
            }`
          }
        >
          <PlusCircle className="h-5 w-5 mr-3" />
          Add New Blog
        </NavLink>
        {currentUser.role === 'admin' && (
          <NavLink
            to="/admin/users"
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-gray-700 rounded-lg transition-colors ${
                isActive ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
              }`
            }
          >
            <Shield className="h-5 w-5 mr-3" />
            Admin Portal
          </NavLink>
        )}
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
  );
};

export default Sidebar;
