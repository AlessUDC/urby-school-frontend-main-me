import React from 'react';
import type { ClassroomCourse } from '../../pages/VirtualClassroom';

interface CourseCardProfileProps {
  activeCourse: ClassroomCourse;
}

const CourseCardProfile: React.FC<CourseCardProfileProps> = ({ activeCourse }) => {
  return (
    <div className="bg-surface border border-brand-gray-border rounded-lg p-6 shadow-sm">
      <h3 className="text-xl font-bold text-brand-gray-dark">{activeCourse.courseName}</h3>
      <p className="text-sm text-brand-blue font-semibold mt-1">
        {activeCourse.gradeName} • {activeCourse.sectionName}
      </p>

      <div className="border-t border-brand-gray-border mt-4 pt-4 space-y-3">
        <div>
          <span className="block text-xs text-brand-gray-light uppercase font-bold tracking-wider">Profesor Titular</span>
          <span className="font-medium text-brand-gray-dark text-sm">{activeCourse.teacherName}</span>
        </div>
        <div>
          <span className="block text-xs text-brand-gray-light uppercase font-bold tracking-wider">Modalidad</span>
          <span className="bg-emerald-500/10 text-emerald-500 text-xs font-semibold px-2.5 py-0.5 rounded border border-emerald-500/20 mt-1 inline-block">
            100% Presencial + Soporte
          </span>
        </div>
      </div>
    </div>
  );
};

export default CourseCardProfile;
