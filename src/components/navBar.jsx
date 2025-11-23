import { useState } from 'react';
import { Menu, X, Bell, User } from 'lucide-react';

const Navbar = ({ onMenuToggle, isSidebarOpen }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-[#1B1B1B] border-b border-[#232423] z-50">
      <div className="h-full px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 rounded-lg text-gray-300 hover:bg-[#232423] hover:text-[#35AF87] transition-all duration-300"
            aria-label="Toggle menu"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#35AF87] to-[#16796E] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <span className="text-white font-semibold text-lg hidden sm:block">Electro Wav</span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            className="relative p-2 rounded-lg text-gray-300 hover:bg-[#232423] hover:text-[#35AF87] transition-all duration-300"
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#35AF87] rounded-full"></span>
          </button>

          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-2 rounded-lg text-gray-300 hover:bg-[#232423] transition-all duration-300"
              aria-label="User menu"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-[#35AF87] to-[#16796E] rounded-full flex items-center justify-center">
                <User size={18} className="text-white" />
              </div>
              <span className="text-sm font-medium text-white hidden sm:block">John Doe</span>
            </button>

            {showProfileMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowProfileMenu(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-[#232423] rounded-lg shadow-xl border border-[#35AF87]/20 z-50 overflow-hidden">
                  <a
                    href="#"
                    className="block px-4 py-3 text-sm text-gray-300 hover:bg-[#0B0B0B] hover:text-[#35AF87] transition-colors duration-200"
                  >
                    Your Profile
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-3 text-sm text-gray-300 hover:bg-[#0B0B0B] hover:text-[#35AF87] transition-colors duration-200"
                  >
                    Settings
                  </a>
                  <div className="border-t border-[#35AF87]/20"></div>
                  <a
                    href="#"
                    className="block px-4 py-3 text-sm text-gray-300 hover:bg-[#0B0B0B] hover:text-[#35AF87] transition-colors duration-200"
                  >
                    Sign Out
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;