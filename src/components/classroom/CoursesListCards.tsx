import React from 'react';
import type { ClassroomCourse } from '../../pages/VirtualClassroom';

interface CoursesListCardsProps {
  visibleCourses: ClassroomCourse[];
  onCourseClick: (course: ClassroomCourse) => void;
}

const CoursesListCards: React.FC<CoursesListCardsProps> = ({
  visibleCourses,
  onCourseClick,
}) => {
  if (visibleCourses.length === 0) {
    return (
      <div className="bg-surface border border-brand-gray-border rounded-lg p-12 text-center shadow-sm">
        <div className="text-brand-gray-light mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mx-auto">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-brand-gray-dark">No hay aulas virtuales</h3>
        <p className="text-sm text-brand-gray-light mt-1">No se encontraron cursos activos asignados para la sección elegida.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {visibleCourses.map((course) => {
        const totalTasks = course.units
          .flatMap((u) => u.weeks || [])
          .flatMap((w) => w.tasks || []).length;

        return (
          <div
            key={course.id}
            onClick={() => onCourseClick(course)}
            className="group bg-surface border border-brand-gray-border rounded-xl p-4 hover:border-brand-blue/50 hover:shadow-md cursor-pointer transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {course.speciality}
                </span>
                <span className="text-[10px] text-brand-gray-light font-medium truncate max-w-[130px]" title={course.teacherName}>
                  {course.teacherName}
                </span>
              </div>

              <h3 className="text-sm font-bold text-brand-gray-dark group-hover:text-brand-blue transition-colors mb-3 line-clamp-1">
                {course.courseName}
              </h3>
            </div>

            <div className="flex items-center gap-3 text-[11px] text-brand-gray-light border-t border-brand-gray-border/40 pt-3 mt-auto">
              <div className="flex items-center gap-1">
                <span className="font-bold text-brand-gray-dark">{totalTasks}</span>
                <span>tareas</span>
              </div>
              <span className="text-brand-gray-border/55">•</span>
              <div className="flex items-center gap-1">
                <span className="font-bold text-brand-gray-dark">
                  {course.announcements?.length || 0}
                </span>
                <span>anuncios</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CoursesListCards;
