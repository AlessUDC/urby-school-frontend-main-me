import React, { useState, useRef, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import AvatarInitials from '../components/ui/AvatarInitials';
import { useTheme } from '../context/ThemeContext';

const DashboardLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  
  // Collapse by default
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  
  // Extract active menu from path (e.g., "/matricula" -> "matricula")
  const pathParts = location.pathname.split('/');
  const activeMenu = pathParts[1] || 'dashboard';

  useEffect(() => {
    // Close dropdown if clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Collapse sidebar when changing pages (on all screens)
  useEffect(() => {
    setIsCollapsed(true);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('avp_session');
    navigate('/login');
  };

  const handleMenuSelect = (menu: string) => {
    navigate(menu === 'dashboard' ? '/' : `/${menu}`);
    setIsCollapsed(true);
  };

  return (
    <div className="flex h-screen w-full bg-brand-gray-bg text-brand-gray-dark font-sans overflow-hidden transition-colors relative">
      {/* Mobile/Tablet Backdrop Overlay */}
      {!isCollapsed && (
        <div
          onClick={() => setIsCollapsed(true)}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden animate-in fade-in duration-200 print:hidden"
        />
      )}
      
      <Sidebar
        activeMenu={activeMenu}
        setActiveMenu={handleMenuSelect}
        isCollapsed={isCollapsed}
      />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-surface border-b border-brand-gray-border flex items-center justify-between px-4 sm:px-6 transition-colors relative z-20 print:hidden">
          <div className="flex items-center space-x-4 text-sm text-brand-gray-light">
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded hover:bg-brand-gray-bg text-brand-gray-dark transition-colors focus:outline-none"
              title="Alternar Menú"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
            <div className="hidden sm:flex items-center space-x-2">
              <span>Inicio</span>
              <span>/</span>
              <span className="text-brand-gray-dark font-medium capitalize">{activeMenu}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-6">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-brand-gray-bg text-brand-gray-dark transition-colors focus:outline-none"
              title={theme === 'light' ? 'Activar Modo Oscuro' : 'Activar Modo Claro'}
            >
              {theme === 'light' ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              )}
            </button>

            {/* Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-3 focus:outline-none p-1 rounded-md hover:bg-brand-gray-bg transition-colors"
              >
                <AvatarInitials firstName="Administrador" lastName="Dashboard" size="custom" className="w-8 h-8 text-sm shadow-sm" />
                <div className="flex-col hidden sm:flex text-left">
                  <span className="text-sm font-bold text-brand-gray-dark leading-tight">Administrador</span>
                  <span className="text-xs text-brand-gray-light leading-tight">admin@aulavirtual.com</span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-4 h-4 text-brand-gray-light transition-transform ${isProfileOpen ? 'rotate-180' : ''}`}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-lg border border-brand-gray-border py-1 z-50">
                  <button 
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-state-danger hover:bg-brand-gray-bg transition-colors flex items-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                    </svg>
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-y-auto p-8 xl:px-20 2xl:px-85">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
