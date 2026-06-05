import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Camera, History, BookOpen, HelpCircle, Settings, Users } from 'lucide-react';

const DashboardSidebar: React.FC = () => {
  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/analyze', icon: Camera, label: 'New Analysis' },
    { path: '/history', icon: History, label: 'History' },
    { path: '/skin-diseases', icon: BookOpen, label: 'Disease Dictionary' },
    { path: '/faq', icon: HelpCircle, label: 'FAQ' },
    { path: '/dashboard/profile', icon: Users, label: 'Account Info' },
    { path: '/dashboard/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="w-64 bg-white shadow-lg border-r">
      <nav className="p-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default DashboardSidebar;