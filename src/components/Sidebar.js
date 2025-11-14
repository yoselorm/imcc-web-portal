import React from 'react';
import { LayoutDashboard, Building2, Users, AlertCircle, BarChart3, Settings, Shield } from 'lucide-react';

const Sidebar = ({ sidebarOpen, currentView, setCurrentView }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'districts', icon: Building2, label: 'Districts' },
    { id: 'officers', icon: Users, label: 'Officers' },
    { id: 'issues', icon: AlertCircle, label: 'All Issues' },
    // { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white h-screen fixed left-0 top-0 shadow-lg transition-all duration-300 z-40`}>
      {/* Header */}
      <div className="p-6 border-b bg-gradient-to-r from-green-600 to-green-700">
        {sidebarOpen ? (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <Shield className="text-green-600" size={24} />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">IMCC Portal</h1>
              <p className="text-green-100 text-xs">Super Admin</p>
            </div>
          </div>
        ) : (
          <Shield className="text-white mx-auto" size={24} />
        )}
      </div>

      {/* Navigation */}
      <nav className="p-4">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
              currentView === item.id 
                ? 'bg-green-50 text-green-700 border-l-4 border-green-600' 
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <item.icon size={20} />
            {sidebarOpen && <span className="font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* User Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
        {sidebarOpen ? (
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Users size={20} className="text-green-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900 text-sm">Super Admin</p>
              <p className="text-xs text-gray-500">admin@imcc.gov.gh</p>
            </div>
          </div>
        ) : (
          <Users size={20} className="text-green-600 mx-auto" />
        )}
      </div>
    </div>
  );
};

export default Sidebar;