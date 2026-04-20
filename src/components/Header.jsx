import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, User, Plus, Menu } from 'lucide-react';

const Header = ({ onCreateClient, onToggleSidebar }) => {
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);

  const handleBell = () => {
    setToast('No new notifications');
    setTimeout(() => setToast(null), 2000);
  };

  const handleProfile = () => {
    navigate('/profile');
  };

  return (
    <header className="relative bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-200/50 px-4 py-4 lg:px-6 sticky top-0 z-30">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-xl hover:bg-gray-100/80 transition-colors duration-200"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900 tracking-tight">CRM</h1>
            <p className="text-sm text-gray-600 hidden sm:block">Manage your clients and their information</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={onCreateClient}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-4 py-2 lg:px-5 lg:py-2.5 rounded-xl flex items-center space-x-2 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 font-medium text-sm lg:text-base"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Create Client</span>
            <span className="sm:hidden">Add</span>
          </button>
          <button
            onClick={handleBell}
            className="p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100/80 transition-all duration-200 relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button
            onClick={handleProfile}
            className="p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100/80 transition-all duration-200"
          >
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
      {toast && (
        <div className="absolute right-4 top-full mt-2 rounded-xl bg-slate-900/95 text-white px-3 py-2 text-xs shadow-xl">
          {toast}
        </div>
      )}
    </header>
  );
};

export default Header;