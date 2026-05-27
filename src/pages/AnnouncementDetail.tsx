import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAnnouncements } from '../context/AnnouncementsContext';
import AnnouncementDetailView from '../components/announcements/AnnouncementDetailView';

const AnnouncementDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getAnnouncementById, openEditModal, handleDeleteAnnouncement } = useAnnouncements();
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  const announcement = id ? getAnnouncementById(id) : undefined;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (isDesktop && id) {
      navigate('/comunicados', { state: { selectedId: id }, replace: true });
    }
  }, [isDesktop, id, navigate]);

  if (isDesktop === null || isDesktop) {
    return null;
  }

  if (!announcement) {
    return (
      <div className="space-y-4 animate-in fade-in duration-300">
        <button
          type="button"
          onClick={() => navigate('/comunicados')}
          className="flex items-center text-sm font-medium text-module-comunicado hover:text-emerald-600 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-4 h-4 mr-1"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Volver a la bandeja
        </button>
        <p className="text-brand-gray-light text-sm text-center py-12">
          Comunicado no encontrado.
        </p>
      </div>
    );
  }

  const handleDelete = () => {
    handleDeleteAnnouncement(announcement.id);
    navigate('/comunicados');
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      <button
        type="button"
        onClick={() => navigate('/comunicados')}
        className="flex items-center text-sm font-medium text-module-comunicado hover:text-emerald-600 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-4 h-4 mr-1"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Volver a la Bandeja de Comunicados
      </button>

      <div className="bg-surface border border-brand-gray-border rounded-lg shadow-sm p-5 sm:p-6 flex flex-col min-h-fit">
        <AnnouncementDetailView
          announcement={announcement}
          onEdit={() => openEditModal(announcement)}
          onDelete={handleDelete}
        />
        <div className="border-t border-brand-gray-border/50 pt-4 flex justify-end text-xs text-brand-gray-light">
          <span>SaaS Mailbox Engine • Urby College</span>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementDetail;
