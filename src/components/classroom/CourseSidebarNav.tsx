import React from 'react';

interface CourseSidebarNavProps {
  activeTab: 'content' | 'tasks' | 'announcements';
  setActiveTab: (tab: 'content' | 'tasks' | 'announcements') => void;
}

const CourseSidebarNav: React.FC<CourseSidebarNavProps> = ({
  activeTab,
  setActiveTab,
}) => {
  return (
    <div className="bg-surface border border-brand-gray-border rounded-lg shadow-sm overflow-hidden">
      <button
        onClick={() => setActiveTab('content')}
        className={`w-full flex items-center px-6 py-4 text-sm font-semibold border-b border-brand-gray-border transition-colors ${
          activeTab === 'content'
            ? 'bg-brand-gray-bg text-brand-blue border-l-4 border-brand-blue'
            : 'text-brand-gray-light hover:bg-brand-gray-bg/50 hover:text-brand-blue'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-3">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
        Material de Clase
      </button>

      <button
        onClick={() => setActiveTab('tasks')}
        className={`w-full flex items-center px-6 py-4 text-sm font-semibold border-b border-brand-gray-border transition-colors ${
          activeTab === 'tasks'
            ? 'bg-brand-gray-bg text-brand-blue border-l-4 border-brand-blue'
            : 'text-brand-gray-light hover:bg-brand-gray-bg/50 hover:text-brand-blue'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-3">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.375M9 18h3.375m1.5-13.5h3.375a2.625 2.625 0 012.625 2.625v12.75a2.625 2.625 0 01-2.625 2.625H9.75a2.625 2.625 0 01-2.625-2.625V7.125A2.625 2.625 0 019.75 4.5h3.375z" />
        </svg>
        Evaluación de Tareas
      </button>

      <button
        onClick={() => setActiveTab('announcements')}
        className={`w-full flex items-center px-6 py-4 text-sm font-semibold transition-colors ${
          activeTab === 'announcements'
            ? 'bg-brand-gray-bg text-brand-blue border-l-4 border-brand-blue'
            : 'text-brand-gray-light hover:bg-brand-gray-bg/50 hover:text-brand-blue'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-3">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
        </svg>
        Anuncios del Curso
      </button>
    </div>
  );
};

export default CourseSidebarNav;
