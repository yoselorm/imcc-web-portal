import React from 'react';
import { Menu, Bell, LogOut } from 'lucide-react';
import { getViewTitle } from '../utils/helpers';

const Header = ({ currentView, setSidebarOpen, sidebarOpen }) => {
  return (
    <header className="bg-white border-b px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)} 
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <Menu size={24} />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{getViewTitle(currentView)}</h2>
          <p className="text-sm text-gray-500">Manage your IMCC system</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;