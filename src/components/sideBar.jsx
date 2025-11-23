import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Map, Calendar, Settings, HelpCircle } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const [activeItem, setActiveItem] = useState(location.pathname);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home, path: '/' },
    { id: 'anylist', label: 'Anylist', icon: Search, path: '/anylist' },
    { id: 'costPrediction', label: 'Cost Prediction', icon: Map, path: '/cost-prediction' },
    { id: 'recommendation', label: 'Recommendation', icon: Calendar, path: '/recommendation' },
    { id: 'connection', label: 'Connection', icon: Calendar, path: '/connection' },
  ];

  const secondaryItems = [
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
    { id: 'help', label: 'Help', icon: HelpCircle, path: '/help' },
  ];

  const handleItemClick = (path) => {
    setActiveItem(path);
    if (window.innerWidth < 1024) onClose();
  };

  const renderNavItem = (item) => {
    const Icon = item.icon;
    return (
      <Link
        key={item.id}
        to={item.path}
        onClick={() => handleItemClick(item.path)}
        className={`
          w-full flex items-center gap-3 px-4 py-4 rounded-lg text-left
          transition-all duration-300 group
          ${activeItem === item.path
            ? 'bg-gradient-to-r from-[#35AF87] to-[#16796E] text-white shadow-lg shadow-[#35AF87]/20'
            : 'text-gray-400 hover:bg-[#232423] hover:text-[#35AF87]'}
        `}
      >
        <span
          className={`transition-transform duration-300 ${activeItem === item.path ? 'scale-110' : 'group-hover:scale-110'}`}
        >
          <Icon size={22} />
        </span>
        <span className="font-medium">{item.label}</span>
      </Link>
    );
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-[#1B1B1B] border-r border-[#232423] z-40
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full py-6">
          <nav className="flex-1 px-3 space-y-1">
            {navItems.map(renderNavItem)}
          </nav>

          <div className="border-t border-[#232423] pt-4 px-3 space-y-1">
            {secondaryItems.map(renderNavItem)}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
