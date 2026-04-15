import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiUsers, 
  FiBookOpen, 
  FiBarChart2, 
  FiCheckCircle,
  FiSettings,
  FiHelpCircle
} from 'react-icons/fi';

const Sidebar = () => {
  const userType = localStorage.getItem('userType');

  const adminLinks = [
    { to: '/admin/dashboard', icon: FiHome, label: 'Dashboard' },
    { to: '/admin/students', icon: FiUsers, label: 'Students' },
    { to: '/admin/exams', icon: FiBookOpen, label: 'Exams' },
    { to: '/admin/analytics', icon: FiBarChart2, label: 'Analytics' },
  ];

  const studentLinks = [
    { to: '/student/dashboard', icon: FiHome, label: 'Dashboard' },
    { to: '/student/exams', icon: FiBookOpen, label: 'Available Exams' },
    { to: '/student/results', icon: FiCheckCircle, label: 'My Results' },
  ];

  const links = userType === 'admin' ? adminLinks : studentLinks;

  return (
    <aside className="w-64 bg-white shadow-md h-screen sticky top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary-600">ExamPortal</h1>
      </div>

      <nav className="mt-6">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition ${
                isActive ? 'bg-primary-50 text-primary-600 border-r-4 border-primary-600' : ''
              }`
            }
          >
            <link.icon className="text-xl" />
            <span className="font-medium">{link.label}</span>
          </NavLink>
        ))}

        <div className="absolute bottom-0 w-full p-6">
          <NavLink
            to="/settings"
            className="flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition rounded-lg"
          >
            <FiSettings className="text-xl" />
            <span className="font-medium">Settings</span>
          </NavLink>
          <NavLink
            to="/help"
            className="flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition rounded-lg"
          >
            <FiHelpCircle className="text-xl" />
            <span className="font-medium">Help</span>
          </NavLink>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;