import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { usePagination } from '../hooks/usePagination';
import Pagination from '../components/ui/Pagination';
import { useAnnouncements } from '../context/AnnouncementsContext';
import AnnouncementDetailView from '../components/announcements/AnnouncementDetailView';
import { priorityFilterBtnClass, priorityBadgeClass } from '../utils/announcementStyles';

const Announcements: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    announcements,
    selectedId,
    setSelectedId,
    openNewModal,
    openEditModal,
    handleDeleteAnnouncement,
  } = useAnnouncements();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<string>('Todas');

  useEffect(() => {
    const state = location.state as { selectedId?: string } | null;
    if (state?.selectedId) {
      setSelectedId(state.selectedId);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate, setSelectedId]);

  const selectedAnnouncement = announcements.find((a) => a.id === selectedId);

  const filteredAnnouncements = announcements.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.sender.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = selectedPriority === 'Todas' || a.priority === selectedPriority;
    return matchesSearch && matchesPriority;
  });

  const {
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    paginatedData,
  } = usePagination(filteredAnnouncements, 5);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedPriority, setCurrentPage]);

  const handleAnnouncementClick = (id: string) => {
    setSelectedId(id);
    if (window.innerWidth < 768) {
      navigate(`/comunicados/${id}`);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-gray-border pb-5">
        <div>
          <h2 className="text-2xl font-bold text-brand-gray-dark flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-7 h-7 mr-2 text-module-comunicado"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"
              />
            </svg>
            Bandeja de Comunicados Institucionales
          </h2>
          <p className="text-brand-gray-light text-sm mt-1">
            Crea y emite comunicados masivos o segmentados a toda la comunidad escolar.
          </p>
        </div>

        <button
          type="button"
          onClick={openNewModal}
          className="bg-module-comunicado hover:bg-emerald-600 text-white font-bold text-sm px-4 py-2.5 rounded shadow transition-colors w-full sm:w-auto"
        >
          + Redactar Comunicado
        </button>
      </div>

      <div className="bg-surface border border-brand-gray-border rounded-lg shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-3 min-h-[500px]">
        <div className="md:col-span-1 border-r border-brand-gray-border flex flex-col h-full bg-brand-gray-bg/15">
          <div className="p-4 border-b border-brand-gray-border space-y-3 bg-surface">
            <input
              type="text"
              placeholder="Buscar comunicado..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-surface border border-brand-gray-border rounded p-2 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue outline-none"
            />
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {['Todas', 'Alta', 'Media', 'Baja'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setSelectedPriority(p)}
                  className={`text-[10px] font-bold px-2 py-1 rounded transition-colors whitespace-nowrap ${priorityFilterBtnClass(selectedPriority === p)}`}
                >
                  {p === 'Todas' ? 'Todas' : `Prioridad ${p}`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 divide-y divide-brand-gray-border overflow-y-auto max-h-[480px]">
              {paginatedData.length > 0 ? (
                paginatedData.map((ann) => (
                  <div
                    key={ann.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleAnnouncementClick(ann.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleAnnouncementClick(ann.id);
                      }
                    }}
                    className={`p-4 cursor-pointer transition-colors ${
                      selectedId === ann.id
                        ? 'bg-brand-blue/5 border-l-4 border-brand-blue'
                        : 'hover:bg-brand-gray-bg/50'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] text-brand-gray-light font-bold">{ann.date}</span>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${priorityBadgeClass(ann.priority)}`}
                      >
                        {ann.priority}
                      </span>
                    </div>
                    <h4 className="font-bold text-brand-gray-dark text-sm truncate">{ann.title}</h4>
                    <p className="text-xs text-brand-gray-light line-clamp-2 mt-1">{ann.content}</p>
                    {ann.attachments && ann.attachments.length > 0 && (
                      <p className="text-[10px] text-module-comunicado font-semibold mt-1">
                        {ann.attachments.length} adjunto{ann.attachments.length !== 1 ? 's' : ''}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-xs text-brand-gray-light italic">
                  No se encontraron comunicados.
                </div>
              )}
            </div>

            {filteredAnnouncements.length > 0 && (
              <Pagination
                totalItems={filteredAnnouncements.length}
                currentPage={currentPage}
                itemsPerPage={itemsPerPage}
                onPageChange={setCurrentPage}
                onLimitChange={setItemsPerPage}
              />
            )}
          </div>
        </div>

        {/* Detalle solo en escritorio */}
        <div className="hidden md:flex md:col-span-2 p-6 md:p-8 flex-col justify-between h-full bg-surface">
          {selectedAnnouncement ? (
            <>
              <AnnouncementDetailView
                announcement={selectedAnnouncement}
                onEdit={() => openEditModal(selectedAnnouncement)}
                onDelete={() => handleDeleteAnnouncement(selectedAnnouncement.id)}
              />
              <div className="border-t border-brand-gray-border/50 pt-4 flex justify-end text-xs text-brand-gray-light">
                <span>SaaS Mailbox Engine • Urby College</span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center text-center h-full py-12 text-brand-gray-light">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-12 h-12 mb-3"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
              <p className="text-sm font-medium">Selecciona un comunicado para ver los detalles.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Announcements;
