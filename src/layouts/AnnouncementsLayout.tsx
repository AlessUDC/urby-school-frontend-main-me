import React from 'react';
import { Outlet } from 'react-router-dom';
import { AnnouncementsProvider } from '../context/AnnouncementsContext';
import AnnouncementFormModal from '../components/announcements/AnnouncementFormModal';
import { useAnnouncements } from '../context/AnnouncementsContext';

const AnnouncementsModals: React.FC = () => {
  const {
    isNewModalOpen,
    setIsNewModalOpen,
    isEditModalOpen,
    setIsEditModalOpen,
    formData,
    setFormData,
    resetForm,
    handleCreateAnnouncement,
    handleUpdateAnnouncement,
  } = useAnnouncements();

  return (
    <>
      <AnnouncementFormModal
        isOpen={isNewModalOpen}
        onClose={() => {
          setIsNewModalOpen(false);
          resetForm();
        }}
        title="Redactar Comunicado Oficial"
        submitLabel="Publicar Comunicado"
        formData={formData}
        onChange={setFormData}
        onSubmit={handleCreateAnnouncement}
      />
      <AnnouncementFormModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          resetForm();
        }}
        title="Editar Comunicado"
        submitLabel="Guardar Cambios"
        formData={formData}
        onChange={setFormData}
        onSubmit={handleUpdateAnnouncement}
      />
    </>
  );
};

const AnnouncementsLayout: React.FC = () => (
  <AnnouncementsProvider>
    <Outlet />
    <AnnouncementsModals />
  </AnnouncementsProvider>
);

export default AnnouncementsLayout;
