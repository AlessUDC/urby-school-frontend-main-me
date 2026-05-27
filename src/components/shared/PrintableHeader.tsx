import React from 'react';

interface PrintableHeaderProps {
  title: string;
  documentNumber: string;
  subtitle?: string;
  nodeText?: string;
  periodText?: string;
}

const PrintableHeader: React.FC<PrintableHeaderProps> = ({
  title,
  documentNumber,
  subtitle = "Institución Educativa Particular",
  nodeText = "SaaS Subdomain: urby-college.aula-virtual.pro",
  periodText,
}) => {
  return (
    <div className="flex justify-between items-start border-b-2 border-gray-800 pb-4 mb-6">
      <div>
        <h1 className="text-2xl font-black uppercase tracking-wider text-gray-900">URBY COLLEGE</h1>
        <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mt-1">{subtitle}</p>
        <p className="text-[10px] text-gray-600 mt-1">{nodeText}</p>
      </div>
      <div className="text-right">
        <h2 className="text-lg font-black text-gray-800 uppercase tracking-widest bg-gray-100 px-3 py-1 border border-gray-400 rounded">
          {title}
        </h2>
        {periodText && (
          <p className="text-xs font-bold text-gray-700 mt-1">
            {periodText}
          </p>
        )}
        <p className="text-sm font-bold text-gray-700 mt-2">Nro: {documentNumber}</p>
        <p className="text-xs text-gray-500 mt-1">Fecha Emisión: {new Date().toLocaleDateString('es-PE')}</p>
      </div>
    </div>
  );
};

export default PrintableHeader;
