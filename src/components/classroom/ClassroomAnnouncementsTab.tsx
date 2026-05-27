import React from 'react';
import type { ClassroomCourse } from '../../pages/VirtualClassroom';

interface ClassroomAnnouncementsTabProps {
  activeCourse: ClassroomCourse;
  setIsAddAnnouncementOpen: (open: boolean) => void;
}

const ClassroomAnnouncementsTab: React.FC<ClassroomAnnouncementsTabProps> = ({
  activeCourse,
  setIsAddAnnouncementOpen,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex justify-between items-center bg-surface border border-brand-gray-border p-4 rounded-lg shadow-sm">
        <div>
          <h4 className="font-bold text-brand-gray-dark text-base">Tablón de Anuncios</h4>
          <p className="text-xs text-brand-gray-light mt-0.5">Comunicados oficiales y recordatorios importantes del curso.</p>
        </div>
        <button
          onClick={() => setIsAddAnnouncementOpen(true)}
          className="bg-brand-blue hover:bg-blue-700 text-white text-xs font-bold px-3 py-2 rounded transition-colors"
        >
          + Publicar Anuncio
        </button>
      </div>

      <div className="space-y-4">
        {activeCourse.announcements && activeCourse.announcements.length > 0 ? (
          [...activeCourse.announcements].reverse().map((ann) => (
            <div key={ann.id} className="bg-surface border border-brand-gray-border rounded-lg p-6 shadow-sm hover:border-brand-gray-light transition-all">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h5 className="font-bold text-brand-gray-dark text-sm">{ann.title}</h5>
                  <p className="text-[10px] text-brand-gray-light mt-0.5">
                    Por: <span className="font-semibold text-brand-gray-dark">{ann.sender}</span> • {ann.date}
                  </p>
                </div>
                <span className="bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  Curso
                </span>
              </div>
              <p className="text-xs text-brand-gray-light leading-relaxed whitespace-pre-wrap">{ann.content}</p>
            </div>
          ))
        ) : (
          <div className="bg-surface border border-brand-gray-border rounded-lg p-8 text-center shadow-sm">
            <p className="text-xs text-brand-gray-light italic">No hay anuncios publicados en este curso.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassroomAnnouncementsTab;
