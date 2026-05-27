import React from 'react';
import type { Announcement } from '../../types/announcement';
import { priorityBadgeClass } from '../../utils/announcementStyles';
import AnnouncementAttachmentsList from './AnnouncementAttachmentsList';

interface AnnouncementDetailViewProps {
  announcement: Announcement;
  onEdit: () => void;
  onDelete: () => void;
}

const ActionButtons: React.FC<{ onEdit: () => void; onDelete: () => void }> = ({
  onEdit,
  onDelete,
}) => (
  <div className="flex items-center gap-2">
    <button
      type="button"
      onClick={onEdit}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-brand-gray-border text-brand-gray-dark hover:border-brand-blue hover:text-brand-blue bg-surface transition-colors"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-4 h-4"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
        />
      </svg>
      Editar
    </button>
    <button
      type="button"
      onClick={onDelete}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-state-danger/30 text-state-danger hover:bg-state-danger/10 bg-surface transition-colors"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-4 h-4"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
        />
      </svg>
      Eliminar
    </button>
  </div>
);

const AnnouncementDetailView: React.FC<AnnouncementDetailViewProps> = ({
  announcement,
  onEdit,
  onDelete,
}) => (
  <div className="space-y-6 animate-in fade-in duration-300">
    <div className="border-b border-brand-gray-border pb-6 space-y-4">
      <div className="flex flex-wrap justify-between items-start gap-3">
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <span className="text-xs text-brand-gray-light font-medium">
            De: <strong className="text-brand-gray-dark">{announcement.sender}</strong>
          </span>
          <span className="text-xs text-brand-gray-light">
            Publicado: <strong>{announcement.date}</strong>
          </span>
        </div>

        <div className="hidden lg:block">
          <ActionButtons onEdit={onEdit} onDelete={onDelete} />
        </div>
      </div>

      <h3 className="text-xl font-bold text-brand-gray-dark">{announcement.title}</h3>

      <div className="flex flex-wrap gap-2 items-center pt-2">
        <span className="bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-[10px] font-bold px-2 py-0.5 rounded">
          Para: {announcement.target}
        </span>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded ${priorityBadgeClass(announcement.priority)}`}
        >
          Prioridad {announcement.priority}
        </span>
      </div>
    </div>

    <div className="text-brand-gray-dark text-sm whitespace-pre-line leading-relaxed">
      {announcement.content}
    </div>

    <AnnouncementAttachmentsList attachments={announcement.attachments} />

    <div className="lg:hidden flex flex-wrap items-center gap-2 py-4 border-t border-brand-gray-border">
      <ActionButtons onEdit={onEdit} onDelete={onDelete} />
    </div>
  </div>
);

export default AnnouncementDetailView;
