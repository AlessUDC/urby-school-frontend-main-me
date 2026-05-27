import React, { useState } from 'react';
import Modal from '../ui/Modal';
import InputFloating from '../ui/InputFloating';
import { AnnouncementAttachmentsBar } from './AnnouncementAttachmentsBar';
import type { AnnouncementAttachment, AttachmentType } from './AnnouncementAttachmentsBar';

export interface AnnouncementFormData {
  title: string;
  content: string;
  target: string;
  priority: string;
  attachments: AnnouncementAttachment[];
}

interface AnnouncementFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  submitLabel: string;
  formData: AnnouncementFormData;
  onChange: (data: AnnouncementFormData) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const AnnouncementFormModal: React.FC<AnnouncementFormModalProps> = ({
  isOpen,
  onClose,
  title,
  submitLabel,
  formData,
  onChange,
  onSubmit,
}) => {
  const [pendingType, setPendingType] = useState<AttachmentType | null>(null);
  const [draftLabel, setDraftLabel] = useState('');
  const [draftPollOptions, setDraftPollOptions] = useState('');
  const [draftEventDate, setDraftEventDate] = useState('');
  const [draftUrl, setDraftUrl] = useState('');

  const resetDraft = () => {
    setPendingType(null);
    setDraftLabel('');
    setDraftPollOptions('');
    setDraftEventDate('');
    setDraftUrl('');
  };

  const handleAddAttachment = (type: AttachmentType) => {
    setPendingType(type);
    setDraftLabel('');
    setDraftPollOptions('');
    setDraftEventDate('');
    setDraftUrl('');
  };

  const confirmAttachment = () => {
    if (!pendingType || !draftLabel.trim()) return;

    const attachment: AnnouncementAttachment = {
      id: `att_${Date.now()}`,
      type: pendingType,
      label: draftLabel.trim(),
    };

    if (pendingType === 'poll') {
      attachment.pollQuestion = draftLabel.trim();
      attachment.pollOptions = draftPollOptions
        .split(',')
        .map((o) => o.trim())
        .filter(Boolean);
      if (attachment.pollOptions.length < 2) return;
    }

    if (pendingType === 'event') {
      attachment.eventDate = draftEventDate;
    }

    if (['document', 'photo', 'video', 'audio'].includes(pendingType)) {
      attachment.fileName = draftLabel.trim();
      if (draftUrl.trim()) attachment.url = draftUrl.trim();
    }

    onChange({
      ...formData,
      attachments: [...formData.attachments, attachment],
    });
    resetDraft();
  };

  const removeAttachment = (id: string) => {
    onChange({
      ...formData,
      attachments: formData.attachments.filter((a) => a.id !== id),
    });
  };

  const pendingTypeLabel =
    pendingType === 'poll'
      ? 'Encuesta'
      : pendingType === 'document'
        ? 'Documento'
        : pendingType === 'photo'
          ? 'Foto'
          : pendingType === 'video'
            ? 'Video'
            : pendingType === 'audio'
              ? 'Audio'
              : pendingType === 'event'
                ? 'Evento'
                : '';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-2xl">
      <form onSubmit={onSubmit} className="space-y-4">
        <InputFloating
          id="ann_title"
          label="Título del Comunicado"
          value={formData.title}
          onChange={(e) => onChange({ ...formData, title: e.target.value })}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">
              Destinatarios
            </label>
            <select
              value={formData.target}
              onChange={(e) => onChange({ ...formData, target: e.target.value })}
              className="w-full text-sm bg-surface border border-brand-gray-border rounded px-3 py-2.5 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue outline-none"
            >
              <option value="Todos">Toda la Institución (Todos)</option>
              <option value="Inicial">Nivel Inicial</option>
              <option value="Primaria">Nivel Primaria</option>
              <option value="Secundaria">Nivel Secundaria</option>
              <option value="Docentes">Solo Docentes</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">
              Prioridad
            </label>
            <select
              value={formData.priority}
              onChange={(e) => onChange({ ...formData, priority: e.target.value })}
              className="w-full text-sm bg-surface border border-brand-gray-border rounded px-3 py-2.5 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue outline-none"
            >
              <option value="Baja">Baja</option>
              <option value="Media">Media</option>
              <option value="Alta">Alta</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">
            Mensaje del Comunicado
          </label>
          <textarea
            value={formData.content}
            onChange={(e) => onChange({ ...formData, content: e.target.value })}
            rows={5}
            className="w-full text-sm bg-surface border border-brand-gray-border rounded p-3 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue outline-none"
            placeholder="Escribe el cuerpo del comunicado aquí..."
            required
          />
        </div>

        <AnnouncementAttachmentsBar
          attachments={formData.attachments}
          onAdd={handleAddAttachment}
          onRemove={removeAttachment}
        />

        {pendingType && (
          <div className="p-4 border border-module-comunicado/30 rounded-lg bg-module-comunicado/5 space-y-3">
            <p className="text-xs font-bold text-brand-gray-dark">
              Configurar {pendingTypeLabel}
            </p>

            <InputFloating
              id="att_label"
              label={
                pendingType === 'poll'
                  ? 'Pregunta de la encuesta'
                  : pendingType === 'event'
                    ? 'Nombre del evento'
                    : 'Nombre o título'
              }
              value={draftLabel}
              onChange={(e) => setDraftLabel(e.target.value)}
            />

            {pendingType === 'poll' && (
              <div>
                <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">
                  Opciones (separadas por coma)
                </label>
                <input
                  type="text"
                  value={draftPollOptions}
                  onChange={(e) => setDraftPollOptions(e.target.value)}
                  placeholder="Ej: Sí, No, Tal vez"
                  className="w-full text-sm bg-surface border border-brand-gray-border rounded px-3 py-2.5 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue outline-none"
                />
              </div>
            )}

            {pendingType === 'event' && (
              <div>
                <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">
                  Fecha del evento
                </label>
                <input
                  type="date"
                  value={draftEventDate}
                  onChange={(e) => setDraftEventDate(e.target.value)}
                  className="w-full text-sm bg-surface border border-brand-gray-border rounded px-3 py-2.5 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue outline-none"
                />
              </div>
            )}

            {['document', 'photo', 'video', 'audio'].includes(pendingType) && (
              <InputFloating
                id="att_url"
                label="URL o enlace (opcional)"
                value={draftUrl}
                onChange={(e) => setDraftUrl(e.target.value)}
              />
            )}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={resetDraft}
                className="text-xs font-semibold text-brand-gray-light hover:text-brand-gray-dark px-3 py-1.5"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmAttachment}
                className="text-xs font-semibold bg-module-comunicado text-white px-3 py-1.5 rounded"
              >
                Añadir {pendingTypeLabel}
              </button>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3 pt-4 border-t border-brand-gray-border">
          <button
            type="button"
            onClick={onClose}
            className="border border-brand-gray-border bg-surface text-brand-gray-dark hover:bg-brand-gray-bg px-4 py-2 rounded text-sm font-semibold transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-module-comunicado hover:bg-emerald-600 text-white px-4 py-2 rounded text-sm font-semibold shadow transition-colors"
          >
            {submitLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AnnouncementFormModal;
