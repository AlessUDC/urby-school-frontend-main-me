import React from 'react';
import { attachmentTypeIcon, typeLabels } from './AnnouncementAttachmentsBar';
import type { AnnouncementAttachment } from './AnnouncementAttachmentsBar'

interface AnnouncementAttachmentsListProps {
  attachments?: AnnouncementAttachment[];
}

const AnnouncementAttachmentsList: React.FC<AnnouncementAttachmentsListProps> = ({
  attachments = [],
}) => {
  if (attachments.length === 0) return null;

  return (
    <div className="space-y-2 pt-2">
      <h4 className="text-xs font-bold text-brand-gray-light uppercase tracking-wider">
        Contenido adjunto
      </h4>
      <div className="grid gap-2 sm:grid-cols-2">
        {attachments.map((att) => (
          <div
            key={att.id}
            className="flex items-start gap-3 p-3 rounded-lg border border-brand-gray-border bg-brand-gray-bg/30"
          >
            <span className="text-module-comunicado shrink-0 mt-0.5">
              {attachmentTypeIcon(att.type)}
            </span>
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase text-module-comunicado">
                {typeLabels[att.type]}
              </span>
              <p className="text-sm font-medium text-brand-gray-dark">{att.label}</p>
              {att.type === 'poll' && att.pollOptions && (
                <ul className="mt-1 text-xs text-brand-gray-light list-disc list-inside">
                  {att.pollOptions.map((opt) => (
                    <li key={opt}>{opt}</li>
                  ))}
                </ul>
              )}
              {att.type === 'event' && att.eventDate && (
                <p className="text-xs text-brand-gray-light mt-1">Fecha: {att.eventDate}</p>
              )}
              {att.url && (
                <a
                  href={att.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-brand-blue hover:underline mt-1 block truncate"
                >
                  Ver enlace
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementAttachmentsList;
