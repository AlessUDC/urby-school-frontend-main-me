import React from 'react';

interface ToolbarProps {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  searchPlaceholder?: string;
  focusColorClass?: string;
  onFilterClick: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ 
  searchTerm, 
  setSearchTerm, 
  searchPlaceholder = "Buscar...", 
  focusColorClass = "focus:border-brand-blue focus:ring-brand-blue",
  onFilterClick 
}) => {
  return (
    <div className="p-4 border-b border-brand-gray-border bg-brand-gray-bg flex flex-col sm:flex-row justify-between items-center gap-4 transition-colors">
      <div className="relative w-full sm:w-80">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray-light">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`w-full pl-9 pr-3 py-2 border border-brand-gray-border rounded text-sm outline-none bg-surface text-brand-gray-dark transition-colors shadow-sm focus:ring-1 ${focusColorClass}`}
        />
      </div>
      <div className="flex items-center space-x-2 w-full sm:w-auto">
        <button
          onClick={onFilterClick}
          className="px-4 py-2 border border-brand-gray-border rounded bg-surface text-brand-gray-dark text-sm hover:bg-brand-gray-bg transition-colors w-full sm:w-auto flex items-center justify-center shadow-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
          </svg>
          Filtros Avanzados
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
