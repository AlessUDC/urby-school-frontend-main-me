import React from 'react';

interface PaginationProps {
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void; // Añadimos el selector de límite
  colorClass?: string;
}

const Pagination: React.FC<PaginationProps> = ({ 
  totalItems, 
  currentPage,
  itemsPerPage = 5,
  onPageChange,
  onLimitChange,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const handlePageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    if (inputValue === '') return;
    
    const pageNum = parseInt(inputValue, 10);
    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
      onPageChange(pageNum);
    }
  };

  return (
    <div className="p-4 border-t border-brand-gray-border bg-surface flex flex-wrap items-center justify-between gap-4 text-sm transition-colors">
      <div className="flex items-center gap-4">
        <span className="text-brand-gray-light">
          Mostrando {startItem} a {endItem} de {totalItems} resultados
        </span>
        
        {/* Selector de límite integrado para evitar saturación */}
        <select 
          value={itemsPerPage}
          onChange={(e) => onLimitChange(Number(e.target.value))}
          className="bg-transparent border border-brand-gray-border rounded px-2 py-1 text-brand-gray-dark focus:outline-none focus:ring-1 focus:ring-brand-blue"
        >
          {[5, 10, 20, 50].map(val => (
            <option key={val} value={val}>Ver {val}</option>
          ))}
        </select>
      </div>

      <div className="flex space-x-1 items-center">
        <button 
          onClick={() => onPageChange(currentPage - 1)}
          className="px-3 py-1 border border-brand-gray-border rounded text-brand-gray-light hover:bg-brand-gray-bg disabled:opacity-30 transition-colors" 
          disabled={currentPage === 1}
        >
          Anterior
        </button>
        
        <div className="flex items-center gap-2 px-2">
          <span className="text-sm text-brand-gray-light">Página</span>
          <input 
            type="number" 
            value={currentPage}
            onChange={handlePageInput}
            min="1"
            max={totalPages}
            className="w-12 px-2 py-1 border border-brand-gray-border rounded text-center text-brand-gray-dark focus:outline-none focus:ring-1 focus:ring-brand-blue"
          />
          <span className="text-sm text-brand-gray-light">de {totalPages || 1}</span>
        </div>

        <button 
          onClick={() => onPageChange(currentPage + 1)}
          className="px-3 py-1 border border-brand-gray-border rounded text-brand-gray-light hover:bg-brand-gray-bg disabled:opacity-30 transition-colors"
          disabled={currentPage === totalPages || totalPages === 0}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default Pagination;