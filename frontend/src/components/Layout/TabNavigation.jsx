import React from 'react';
import { 
  HomeIcon, 
  ShoppingCartIcon, 
  Cog6ToothIcon 
} from '@heroicons/react/24/outline';

const TabNavigation = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
    { id: 'orders', label: 'Orders', icon: ShoppingCartIcon },
    { id: 'settings', label: 'Settings', icon: Cog6ToothIcon },
  ];

  return (
    <div className="border-b border-gray-200 dark:border-gray-700">
      <nav className="flex space-x-4 md:space-x-8 px-4 md:px-6 overflow-x-auto" aria-label="Tabs">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                group inline-flex items-center gap-1 md:gap-2 py-3 md:py-4 px-1 md:px-0 border-b-2 font-medium text-xs md:text-sm whitespace-nowrap transition-all duration-200
                ${isActive 
                  ? 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                }
              `}
            >
              <Icon className={`
                w-4 md:w-5 h-4 md:h-5 flex-shrink-0
                ${isActive 
                  ? 'text-primary-600 dark:text-primary-400' 
                  : 'text-gray-400 group-hover:text-gray-500 dark:text-gray-500 dark:group-hover:text-gray-400'
                }
              `} />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default TabNavigation;