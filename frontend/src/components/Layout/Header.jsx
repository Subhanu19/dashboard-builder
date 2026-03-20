import React, { useState } from 'react';
import { useOrders } from '../../contexts/OrderContext';
import { DATE_FILTER_OPTIONS } from '../../utils/constants';
import { 
  BellIcon, 
  MagnifyingGlassIcon,
  SunIcon,
  MoonIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

const Header = ({ onMenuToggle, isSidebarOpen }) => {
  const { filter, setFilter } = useOrders();
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem('theme') === 'dark'
  );

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
    
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 px-4 md:px-8 py-4 shadow-soft sticky top-0 z-40">
      <div className="flex items-center justify-between gap-4">
        {/* Mobile Menu Toggle */}
        <button
          onClick={onMenuToggle}
          className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700/50 rounded-lg transition-all duration-200"
        >
          {isSidebarOpen ? (
            <XMarkIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          ) : (
            <Bars3Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          )}
        </button>

        {/* Search Bar - Hidden on mobile, visible on tablet+ */}
        <div className="hidden sm:flex flex-1 max-w-xl">
          <div className="relative group w-full">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
            <input
              type="text"
              placeholder="Search orders..."
              className="w-full pl-12 pr-4 py-2.5 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 dark:text-white placeholder-gray-500 transition-all duration-200 text-sm"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Date Filter - Hidden on mobile */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="hidden sm:block px-3 md:px-4 py-2 md:py-2.5 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700/50 rounded-lg md:rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 dark:text-white text-xs md:text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200"
          >
            {DATE_FILTER_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {/* Mobile Search Icon */}
          <button className="sm:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700/50 rounded-lg transition-all duration-200">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>

          {/* Notification Bell */}
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700/50 rounded-lg md:rounded-xl transition-all duration-200 relative group">
            <BellIcon className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-gradient-to-br from-red-500 to-rose-500 rounded-full animate-pulse shadow-lg"></span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700/50 rounded-lg md:rounded-xl transition-all duration-200 group"
          >
            {isDarkMode ? (
              <SunIcon className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-yellow-500 transition-colors" />
            ) : (
              <MoonIcon className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-indigo-600 transition-colors" />
            )}
          </button>

          {/* Divider - Hidden on mobile */}
          <div className="hidden sm:block w-px h-6 bg-gray-200 dark:bg-gray-700"></div>

          {/* User Profile - Hidden on mobile, text hidden on tablet */}
          <button className="flex items-center gap-2 md:gap-3 px-2 md:px-4 py-2 md:py-2.5 rounded-lg md:rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-all duration-200 group">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-semibold text-xs md:text-sm shadow-md-soft group-hover:shadow-lg-soft transition-shadow flex-shrink-0">
              JD
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">John Dollet</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Administrator</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;