import React from 'react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  return (
    <>
      {isOpen && (
        <div 
          onClick={onToggle}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden animate-fade-in"
        ></div>
      )}
      
      <div className={`
        fixed top-0 left-0 h-full bg-gradient-to-b from-white to-gray-50 shadow-2xl z-50 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0 animate-slide-in' : '-translate-x-full animate-slide-out'}
        lg:relative lg:translate-x-0 lg:shadow-none lg:w-72 lg:flex-shrink-0
      `}>
        {/* Header */}
        <div className="p-6 border-b border-gray-200 bg-white">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              G
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Giglyte
              </span>
              <p className="text-xs text-gray-500 font-medium">Marketplace</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-2">
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Main Menu
            </h3>
            <ul className="space-y-1">
              {[
                { label: 'Dashboard', icon: '🏠', active: true, badge: null },
                { label: 'My Gigs', icon: '💼', active: false, badge: '12' },
                { label: 'Orders', icon: '📦', active: false, badge: '5' },
                { label: 'Messages', icon: '💬', active: false, badge: '3' },
                { label: 'Analytics', icon: '📈', active: false, badge: null },
              ].map((item) => (
                <li key={item.label}>
                  <a 
                    href="#" 
                    className={`
                      group flex items-center justify-between p-3 rounded-xl transition-all duration-200 relative overflow-hidden
                      ${item.active 
                        ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-200 shadow-sm' 
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                      }
                    `}
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`text-lg transition-transform duration-200 group-hover:scale-110 ${item.active ? 'animate-pulse' : ''}`}>
                        {item.icon}
                      </span>
                      <span className={`font-medium ${item.active ? 'font-semibold' : ''}`}>
                        {item.label}
                      </span>
                    </div>
                    {item.badge && (
                      <span className={`
                        px-2 py-1 text-xs font-bold rounded-full transition-all duration-200
                        ${item.active 
                          ? 'bg-blue-100 text-blue-700' 
                          : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                        }
                      `}>
                        {item.badge}
                      </span>
                    )}
                    {item.active && (
                      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-600 rounded-l-full"></div>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Tools
            </h3>
            <ul className="space-y-1">
              {[
                { label: 'Settings', icon: '⚙️', active: false },
                { label: 'Help Center', icon: '❓', active: false },
                { label: 'Feedback', icon: '💡', active: false },
              ].map((item) => (
                <li key={item.label}>
                  <a 
                    href="#" 
                    className="group flex items-center space-x-3 p-3 rounded-xl text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200"
                  >
                    <span className="text-lg transition-transform duration-200 group-hover:scale-110">
                      {item.icon}
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Stats */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
            <h3 className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-3">
              Quick Stats
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-blue-600">Active Gigs</span>
                <span className="text-sm font-semibold text-blue-800">8</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-blue-600">This Month</span>
                <span className="text-sm font-semibold text-blue-800">$2,450</span>
              </div>
            </div>
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-4 border border-gray-200">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-sm font-bold">R</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">Revaldo</p>
                <p className="text-sm text-gray-600">UI Designer</p>
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
            <div className="flex space-x-2">
              <button className="flex-1 bg-white text-gray-700 py-2 px-3 rounded-lg text-sm font-medium border border-gray-300 hover:bg-gray-50 transition-colors duration-200">
                Profile
              </button>
              <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-sm">
                Upgrade
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar; 