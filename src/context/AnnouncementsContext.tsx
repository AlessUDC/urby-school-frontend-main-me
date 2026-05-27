import React, { createContext, useContext, useState, useCallback } from 'react';
import initialAnnouncements from '../data/announcements.json';
import type { AnnouncementFormData } from '../components/announcements/AnnouncementFormModal';
import type { Announcement } from '../types/announcement';

const emptyForm = (): AnnouncementFormData => ({
  title: '',
  content: '',
  target: 'Todos',
  priority: 'Media',
  attachments: [],
});

interface AnnouncementsContextValue {
  announcements: Announcement[];
  selectedId: string;
  setSelectedId: (id: string) => void;
  getAnnouncementById: (id: string) => Announcement | undefined;
  handleCreateAnnouncement: (e: React.FormEvent) => string | null;
  openEditModal: (announcement: Announcement) => void;
  handleUpdateAnnouncement: (e: React.FormEvent) => void;
  handleDeleteAnnouncement: (id: string) => void;
  openNewModal: () => void;
  isNewModalOpen: boolean;
  setIsNewModalOpen: (open: boolean) => void;
  isEditModalOpen: boolean;
  setIsEditModalOpen: (open: boolean) => void;
  formData: AnnouncementFormData;
  setFormData: React.Dispatch<React.SetStateAction<AnnouncementFormData>>;
  resetForm: () => void;
}

const AnnouncementsContext = createContext<AnnouncementsContextValue | null>(null);

export const AnnouncementsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [selectedId, setSelectedId] = useState<string>(initialAnnouncements[0]?.id || '');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState<AnnouncementFormData>(emptyForm());
  const [editingId, setEditingId] = useState<string | null>(null);

  const resetForm = useCallback(() => setFormData(emptyForm()), []);

  const getAnnouncementById = useCallback(
    (id: string) => announcements.find((a) => a.id === id),
    [announcements]
  );

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return null;

    const created: Announcement = {
      id: 'ann_' + Date.now(),
      title: formData.title,
      content: formData.content,
      date: new Date().toISOString().split('T')[0],
      sender: 'Administrador Root',
      target: formData.target,
      priority: formData.priority,
      attachments: formData.attachments.length > 0 ? formData.attachments : undefined,
    };

    setAnnouncements((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setIsNewModalOpen(false);
    resetForm();
    return created.id;
  };

  const openEditModal = (announcement: Announcement) => {
    setEditingId(announcement.id);
    setFormData({
      title: announcement.title,
      content: announcement.content,
      target: announcement.target,
      priority: announcement.priority,
      attachments: announcement.attachments ? [...announcement.attachments] : [],
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId || !formData.title || !formData.content) return;

    setAnnouncements((prev) =>
      prev.map((a) =>
        a.id === editingId
          ? {
              ...a,
              title: formData.title,
              content: formData.content,
              target: formData.target,
              priority: formData.priority,
              attachments: formData.attachments.length > 0 ? formData.attachments : undefined,
            }
          : a
      )
    );
    setIsEditModalOpen(false);
    setEditingId(null);
    resetForm();
  };

  const handleDeleteAnnouncement = (id: string) => {
    if (
      !window.confirm('¿Está seguro de eliminar este comunicado? Esta acción no se puede deshacer.')
    ) {
      return;
    }

    setAnnouncements((prev) => {
      const remaining = prev.filter((a) => a.id !== id);
      if (selectedId === id) {
        setSelectedId(remaining[0]?.id || '');
      }
      return remaining;
    });
  };

  const openNewModal = () => {
    resetForm();
    setIsNewModalOpen(true);
  };

  return (
    <AnnouncementsContext.Provider
      value={{
        announcements,
        selectedId,
        setSelectedId,
        getAnnouncementById,
        handleCreateAnnouncement,
        openEditModal,
        handleUpdateAnnouncement,
        handleDeleteAnnouncement,
        openNewModal,
        isNewModalOpen,
        setIsNewModalOpen,
        isEditModalOpen,
        setIsEditModalOpen,
        formData,
        setFormData,
        resetForm,
      }}
    >
      {children}
    </AnnouncementsContext.Provider>
  );
};

export const useAnnouncements = () => {
  const ctx = useContext(AnnouncementsContext);
  if (!ctx) {
    throw new Error('useAnnouncements debe usarse dentro de AnnouncementsProvider');
  }
  return ctx;
};
