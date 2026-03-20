import React from 'react';
import { 
  HomeIcon, 
  ShoppingCartIcon, 
  Cog6ToothIcon,
  SparklesIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

const Sidebar = ({ activeTab, setActiveTab, isOpen = true, onClose = null }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: HomeIcon, description: 'Analytics & widgets' },
    { id: 'orders', label: 'Orders', icon: ShoppingCartIcon, description: 'Manage orders' },
    { id: 'settings', label: 'Settings', icon: Cog6ToothIcon, description: 'Preferences' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && onClose && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30 transition-opacity duration-200"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 w-72 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl border-r border-gray-200/50 dark:border-gray-700/50 flex flex-col shadow-soft z-40 transition-transform duration-200 translate-x-0 md:translate-x-0 ${
          !isOpen && onClose ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        {/* Logo Section */}
        <div className="p-4 md:p-6 border-b border-gray-200/50 dark:border-gray-700/50">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="w-8 md:w-10 h-8 md:h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg md:rounded-xl flex items-center justify-center shadow-lg-soft flex-shrink-0">
                <SparklesIcon className="w-4 md:w-6 h-4 md:h-6 text-white" />
              </div>
              <div className="min-w-0">
                <h1 className="text-base md:text-lg font-bold text-gradient truncate">Dashboard</h1>
                <p className="text-xs bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent font-semibold">Builder</p>
              </div>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="md:hidden p-1 hover:bg-gray-100 dark:hover:bg-gray-700/50 rounded-lg flex-shrink-0"
              >
                <XMarkIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Analytics & Order Management</p>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-3 md:p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (onClose) onClose();
                }}
                className={`w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3.5 rounded-lg md:rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/10 to-purple-600/10 dark:from-indigo-600/20 dark:to-purple-600/20 text-indigo-700 dark:text-indigo-300 shadow-soft border border-indigo-200/50 dark:border-indigo-500/30'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
              >
                <div className={`p-1.5 md:p-2 rounded-lg transition-all duration-200 flex-shrink-0 ${
                  isActive 
                    ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-md-soft' 
                    : 'group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/30 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                }`}>
                  <Icon className="w-4 md:w-5 h-4 md:h-5" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="font-semibold text-sm truncate">
                    {item.label}
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-400 transition-colors mt-0.5 truncate">
                    {item.description}
                  </div>
                </div>
                {isActive && (
                  <div className="w-1 md:w-1.5 h-6 md:h-7 bg-gradient-to-b from-indigo-600 to-purple-600 rounded-full shadow-md-soft flex-shrink-0"></div>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Profile Card */}
        <div className="p-3 md:p-4 border-t border-gray-200/50 dark:border-gray-700/50 flex-shrink-0">
          <div className="flex items-center gap-2 md:gap-3 p-2.5 md:p-3.5 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg md:rounded-xl border border-indigo-100/50 dark:border-indigo-700/30 hover:shadow-md-soft transition-all duration-200">
            <div className="w-8 md:w-10 h-8 md:h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-semibold text-xs md:text-sm shadow-md-soft flex-shrink-0">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                John Dollet
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                Administrator
              </p>
            </div>
            <div className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full shadow-lg animate-pulse flex-shrink-0"></div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;