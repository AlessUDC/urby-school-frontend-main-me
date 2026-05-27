import React from 'react';

export type AttachmentType = 'poll' | 'document' | 'photo' | 'video' | 'audio' | 'event';

export interface AnnouncementAttachment {
  id: string;
  type: AttachmentType;
  label: string;
  pollQuestion?: string;
  pollOptions?: string[];
  fileName?: string;
  url?: string;
  eventDate?: string;
}

const ATTACHMENT_BUTTONS: {
  type: AttachmentType;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    type: 'poll',
    label: 'Encuesta',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    type: 'document',
    label: 'Documento',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    type: 'photo',
    label: 'Foto',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
  },
  {
    type: 'video',
    label: 'Video',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
  {
    type: 'audio',
    label: 'Audio',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
      </svg>
    ),
  },
  {
    type: 'event',
    label: 'Evento',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
];

const typeLabels: Record<AttachmentType, string> = {
  poll: 'Encuesta',
  document: 'Documento',
  photo: 'Foto',
  video: 'Video',
  audio: 'Audio',
  event: 'Evento',
};

interface AnnouncementAttachmentsBarProps {
  attachments: AnnouncementAttachment[];
  onAdd: (type: AttachmentType) => void;
  onRemove: (id: string) => void;
}

export const AnnouncementAttachmentsBar: React.FC<AnnouncementAttachmentsBarProps> = ({
  attachments,
  onAdd,
  onRemove,
}) => (
  <div className="space-y-3">
    <div>
      <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">
        Añadir al comunicado
      </label>
      <div className="flex flex-wrap gap-2">
        {ATTACHMENT_BUTTONS.map(({ type, label, icon }) => (
          <button
            key={type}
            type="button"
            onClick={() => onAdd(type)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-brand-gray-border bg-brand-gray-bg/50 text-brand-gray-dark hover:border-module-comunicado hover:text-module-comunicado hover:bg-module-comunicado/5 transition-colors"
          >
            {icon}
            {label}
          </button>
        ))}
      </div>
    </div>

    {attachments.length > 0 && (
      <ul className="space-y-2 border border-brand-gray-border rounded-lg p-3 bg-brand-gray-bg/20">
        {attachments.map((att) => (
          <li
            key={att.id}
            className="flex items-start justify-between gap-2 text-sm py-1.5 border-b border-brand-gray-border/50 last:border-0"
          >
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase text-module-comunicado">
                {typeLabels[att.type]}
              </span>
              <p className="font-medium text-brand-gray-dark truncate">{att.label}</p>
              {att.type === 'poll' && att.pollOptions && (
                <p className="text-xs text-brand-gray-light mt-0.5">
                  {att.pollOptions.length} opciones
                </p>
              )}
              {att.type === 'event' && att.eventDate && (
                <p className="text-xs text-brand-gray-light mt-0.5">{att.eventDate}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onRemove(att.id)}
              className="shrink-0 text-state-danger hover:text-red-700 text-xs font-medium px-2 py-1"
            >
              Quitar
            </button>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export const attachmentTypeIcon = (type: AttachmentType) =>
  ATTACHMENT_BUTTONS.find((b) => b.type === type)?.icon;

export { typeLabels };
