import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

interface SidebarProps {
  activeMenu: string;
  setActiveMenu: (menu: string) => void;
  isCollapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeMenu, setActiveMenu, isCollapsed }) => {
  const [isAcademicOpen, setIsAcademicOpen] = useState(true);
  const location = useLocation();

  const {theme} = useTheme();

  return (
    <aside className={`bg-surface border-r border-brand-gray-border flex flex-col fixed inset-y-0 left-0 z-40 lg:relative lg:translate-x-0 transition-all duration-300 ease-in-out print:hidden ${isCollapsed ? '-translate-x-full lg:translate-x-0 lg:w-[80px]' : 'translate-x-0 lg:w-[240px]'} w-[240px]`}>
      <div className="h-16 flex items-center justify-center border-b border-brand-gray-border overflow-hidden whitespace-nowrap">
        {isCollapsed ? (
          <span className="text-brand-blue font-bold text-xl">A<span className="text-module-cursos">P</span></span>
        ) : (
          <>
            <h1 className="text-brand-blue font-bold text-xl tracking-wider">AULA VIRTUAL</h1>
            <span className="text-module-cursos font-bold text-xl ml-1">PRO</span>
          </>
        )}
      </div>

      <nav className={`flex-1 ${isCollapsed ? 'overflow-visible' : 'overflow-y-auto overflow-x-hidden'} py-4`}>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => setActiveMenu('dashboard')}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'px-6'} py-3 transition-colors relative group ${activeMenu === 'dashboard' ? 'bg-brand-gray-bg text-brand-blue border-r-4 border-brand-blue font-semibold' : 'hover:bg-brand-gray-bg hover:text-brand-blue text-brand-gray-light'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
              </svg>
              {!isCollapsed && <span className="ml-3">Dashboard</span>}
              {isCollapsed && (
                <span className={`absolute left-full ml-3 px-3 py-1.5 bg-brand-gray-dark/95 backdrop-blur-sm border border-brand-gray-border/10 text-white text-xs font-semibold rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap z-50
                  ${theme === 'dark' && 'bg-gray-600'}
                `}>
                  Dashboard
                </span>
              )}
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveMenu('matricula')}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'px-6'} py-3 transition-colors relative group ${activeMenu === 'matricula' ? 'bg-brand-gray-bg text-module-matricula border-r-4 border-module-matricula font-semibold' : 'hover:bg-brand-gray-bg hover:text-module-matricula text-brand-gray-light'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0zM4 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 10.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
              </svg>
              {!isCollapsed && <span className="ml-3">Matrícula</span>}
              {isCollapsed && (
                <span className={`absolute left-full ml-3 px-3 py-1.5 bg-brand-gray-dark/95 backdrop-blur-sm border border-brand-gray-border/10 text-white text-xs font-semibold rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap z-50
                  ${theme === 'dark' && 'bg-gray-600'}
                `}>
                  Matrícula
                </span>
              )}
            </button>
          </li>
          {/* ... dentro de la lista <ul> del Sidebar ... */}
<li>
  <div className="flex flex-col relative group">
    <button
      onClick={() => {
        if (isCollapsed) {
          setActiveMenu('academico/primaria');
        } else {
          setIsAcademicOpen(!isAcademicOpen);
        }
      }}
      className={`w-full flex items-center justify-between ${isCollapsed ? 'justify-center px-0' : 'px-6'} py-3 transition-colors ${
        activeMenu.includes('academico') 
          ? 'bg-brand-gray-bg text-brand-blue border-r-4 border-brand-blue font-semibold' 
          : 'hover:bg-brand-gray-bg hover:text-brand-blue text-brand-gray-light'
      }`}
    >
      <div className="flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
        {!isCollapsed && <span className="ml-3">Aulas</span>}
      </div>
      {!isCollapsed && (
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform ${isAcademicOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      )}
    </button>

    {/* TOOLTIP/DROPDOWN COLAPSADO - Ajuste de Contraste Modo Oscuro */}
    {isCollapsed && (
      <div className={`absolute left-full top-0 pl-3 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 translate-x-2 group-hover:translate-x-0 z-50`}>
        {/* CAMBIO: bg-brand-gray-dark en light, y un gris más elevado en dark para contraste */}
        <div className={`backdrop-blur-sm border border-brand-gray-border/10 text-white rounded shadow-md w-40 overflow-hidden py-1 
          ${theme === 'dark' ? 'bg-gray-600' : 'bg-brand-gray-dark/95'}`}>
          <div className="px-3 py-1.5 text-xs font-bold border-b border-brand-gray-border/20 text-brand-gray-light">
            Aulas
          </div>
          <ul className="text-xs">
            {['Inicial', 'Primaria', 'Secundaria'].map((nivel) => (
              <li key={nivel}>
                <button
                  onClick={() => setActiveMenu(`academico/${nivel.toLowerCase()}`)}
                  className="w-full text-left px-3 py-2 hover:bg-brand-blue/20 hover:text-brand-blue transition-colors"
                >
                  {nivel}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )}

    {/* MENÚ EXPANDIDO - Ajuste de colores de sub-items */}
    {!isCollapsed && isAcademicOpen && (
      <ul className="bg-brand-gray-bg/10 border-y border-brand-gray-border/30 py-1">
        {['inicial', 'primaria', 'secundaria'].map((sub) => (
          <li key={sub}>
            <button 
              onClick={() => setActiveMenu(`academico/${sub}`)} 
              className={`w-full flex items-center capitalize pl-14 pr-6 py-2 text-sm transition-colors ${
                activeMenu === `academico/${sub}` 
                ? 'text-brand-blue font-bold' 
                : 'text-brand-gray-light hover:text-brand-blue'
              }`}
            >
              {sub}
            </button>
          </li>
        ))}
      </ul>
    )}
  </div>
</li>
          <li>
            <button
              onClick={() => setActiveMenu('cursos')}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'px-6'} py-3 transition-colors relative group ${activeMenu === 'cursos' ? 'bg-brand-gray-bg text-module-cursos border-r-4 border-module-cursos font-semibold' : 'hover:bg-brand-gray-bg hover:text-module-cursos text-brand-gray-light'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              {!isCollapsed && <span className="ml-3">Cursos</span>}
              {isCollapsed && (
                <span className={`absolute left-full ml-3 px-3 py-1.5 bg-brand-gray-dark/95 backdrop-blur-sm border border-brand-gray-border/10 text-white text-xs font-semibold rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap z-50
                  ${theme === 'dark' && 'bg-gray-600'}
                `}>
                  Cursos
                </span>
              )}
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveMenu('profesores')}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'px-6'} py-3 transition-colors relative group ${activeMenu === 'profesores' ? 'bg-brand-gray-bg text-module-profesores border-r-4 border-module-profesores font-semibold' : 'hover:bg-brand-gray-bg hover:text-module-profesores text-brand-gray-light'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-.84-1.875-1.875-1.875s-1.875.84-1.875 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875.84-1.875 1.875s.84 1.875 1.875 1.875c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.536.57a48.124 48.124 0 01-.3 4.163c1.613-.186 3.25-.293 4.907-.315a.656.656 0 01.663.658v0c0 .355-.186.676-.401.959a1.647 1.647 0 00-.349 1.003c0 1.036.84 1.875 1.875 1.875s1.875-.84 1.875-1.875a1.647 1.647 0 00-.349-1.003c-.215-.283-.401-.604-.401-.959v0c0-.31.26-.555.57-.536 1.39.106 2.77.206 4.163.3-.186-1.613-.293-3.25-.315-4.907a.656.656 0 01.658-.663v0c.355 0 .676.186.959.401.29.221.634.349 1.003.349 1.036 0 1.875-.84 1.875-1.875s-.84-1.875-1.875-1.875a1.647 1.647 0 00-1.003.349c-.283.215-.604.401-.959.401v0a.64.64 0 01-.643-.657 48.39 48.39 0 01.3-4.163c-1.613.186-3.25.293-4.907.315a.656.656 0 01-.663-.658zm-7.673 4.148c-1.127.185-2.261.353-3.403.504.148-1.135.313-2.263.496-3.385a49.624 49.624 0 012.907 2.881zm7.142 7.142c-1.122.183-2.25.348-3.385.496.151-1.142.319-2.276.504-3.403a49.623 49.623 0 012.881 2.907z" />
              </svg>
              {!isCollapsed && <span className="ml-3">Profesores</span>}
              {isCollapsed && (
                <span className={`absolute left-full ml-3 px-3 py-1.5 bg-brand-gray-dark/95 backdrop-blur-sm border border-brand-gray-border/10 text-white text-xs font-semibold rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap z-50
                  ${theme === 'dark' && 'bg-gray-600'}
                `}>
                  Profesores
                </span>
              )}
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveMenu('alumnos')}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'px-6'} py-3 transition-colors relative group ${activeMenu === 'alumnos' ? 'bg-brand-gray-bg text-module-alumnos border-r-4 border-module-alumnos font-semibold' : 'hover:bg-brand-gray-bg hover:text-module-alumnos text-brand-gray-light'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
              </svg>
              {!isCollapsed && <span className="ml-3">Alumnos</span>}
              {isCollapsed && (
                <span className={`absolute left-full ml-3 px-3 py-1.5 bg-brand-gray-dark/95 backdrop-blur-sm border border-brand-gray-border/10 text-white text-xs font-semibold rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap z-50
                  ${theme === 'dark' && 'bg-gray-600'}
                `}>
                  Alumnos
                </span>
              )}
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveMenu('aula-virtual')}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'px-6'} py-3 transition-colors relative group ${activeMenu === 'aula-virtual' ? 'bg-brand-gray-bg text-module-contenido border-r-4 border-module-contenido font-semibold' : 'hover:bg-brand-gray-bg hover:text-module-contenido text-brand-gray-light'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
              </svg>
              {!isCollapsed && <span className="ml-3">Aula Virtual</span>}
              {isCollapsed && (
                <span className={`absolute left-full ml-3 px-3 py-1.5 bg-brand-gray-dark/95 backdrop-blur-sm border border-brand-gray-border/10 text-white text-xs font-semibold rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap z-50
                  ${theme === 'dark' && 'bg-gray-600'}
                `}>
                  Aula Virtual
                </span>
              )}
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveMenu('calificaciones')}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'px-6'} py-3 transition-colors relative group ${activeMenu === 'calificaciones' ? 'bg-brand-gray-bg text-module-alumnos border-r-4 border-module-alumnos font-semibold' : 'hover:bg-brand-gray-bg hover:text-module-alumnos text-brand-gray-light'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.375M9 18h3.375m1.5-13.5h3.375a2.625 2.625 0 0 1 2.625 2.625v12.75a2.625 2.625 0 0 1-2.625 2.625H9.75a2.625 2.625 0 0 1-2.625-2.625V7.125A2.625 2.625 0 0 1 9.75 4.5h3.375z" />
              </svg>
              {!isCollapsed && <span className="ml-3">Calificaciones</span>}
              {isCollapsed && (
                <span className={`absolute left-full ml-3 px-3 py-1.5 bg-brand-gray-dark/95 backdrop-blur-sm border border-brand-gray-border/10 text-white text-xs font-semibold rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap z-50
                  ${theme === 'dark' && 'bg-gray-600'}
                `}>
                  Calificaciones
                </span>
              )}
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveMenu('comunicados')}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'px-6'} py-3 transition-colors relative group ${activeMenu === 'comunicados' ? 'bg-brand-gray-bg text-module-comunicado border-r-4 border-module-comunicado font-semibold' : 'hover:bg-brand-gray-bg hover:text-module-comunicado text-brand-gray-light'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
              </svg>
              {!isCollapsed && <span className="ml-3">Comunicados</span>}
              {isCollapsed && (
                <span className={`absolute left-full ml-3 px-3 py-1.5 bg-brand-gray-dark/95 backdrop-blur-sm border border-brand-gray-border/10 text-white text-xs font-semibold rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap z-50
                  ${theme === 'dark' && 'bg-gray-600'}
                `}>
                  Comunicados
                </span>
              )}
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveMenu('root-config')}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'px-6'} py-3 transition-colors relative group ${activeMenu === 'root-config' ? 'bg-brand-gray-bg text-brand-blue border-r-4 border-brand-blue font-semibold' : 'hover:bg-brand-gray-bg hover:text-brand-blue text-brand-gray-light'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a9.003 9.003 0 0 1 8.716 6.747M12 3a9.003 9.003 0 0 0-8.716 6.747M21 9h-3.75M20.25 12h-2.25m1.5 3H16.5m-12.75-6h3.75m-3 3h2.25m-1.5 3H7.5" />
              </svg>
              {!isCollapsed && <span className="ml-3">Configuración SaaS</span>}
              {isCollapsed && (
                <span className={`absolute left-full ml-3 px-3 py-1.5 bg-brand-gray-dark/95 backdrop-blur-sm border border-brand-gray-border/10 text-white text-xs font-semibold rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap z-50
                  ${theme === 'dark' && 'bg-gray-600'}
                `}>
                  Configuración SaaS
                </span>
              )}
            </button>
          </li>
        </ul>
      </nav>

      <div className="p-4 border-t border-brand-gray-border mt-auto">
        <button
          onClick={() => setActiveMenu('configuracion')}
          className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'px-4'} py-3 rounded-lg transition-colors font-medium relative group ${activeMenu === 'configuracion' ? 'bg-brand-gray-bg/50 text-brand-blue' : 'text-brand-gray-light hover:bg-brand-gray-bg/30 hover:text-brand-blue'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143-.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {!isCollapsed && <span className="ml-3">Configuración</span>}
          {isCollapsed && (
            <span className={`absolute left-full ml-3 px-3 py-1.5 bg-brand-gray-dark/95 backdrop-blur-sm border border-brand-gray-border/10 text-white text-xs font-semibold rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap z-50
              ${theme === 'dark' && 'bg-gray-600'}
            `}>
              Configuración
            </span>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
