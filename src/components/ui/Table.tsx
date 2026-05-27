import type { ReactNode } from 'react';

interface TableProps {
  children: ReactNode;
  maxHeight?: string;
}

export const Table = ({ children, maxHeight = 'max-h-[420px]' }: TableProps) => (
  <div className={`overflow-x-auto overflow-y-auto ${maxHeight}`}>
    <table className="w-full text-left text-sm text-brand-gray-dark whitespace-nowrap">
      {children}
    </table>
  </div>
);

export const Thead = ({ children }: { children: ReactNode }) => (
  <thead className="bg-surface text-brand-gray-light uppercase text-xs font-semibold border-b border-brand-gray-border sticky top-0 z-10">
    <tr>
      {children}
    </tr>
  </thead>
);

export const Th = ({ children, className = "" }: { children: ReactNode, className?: string }) => (
  <th className={`px-6 py-4 ${className}`}>{children}</th>
);

export const Tbody = ({ children }: { children: ReactNode }) => (
  <tbody className="divide-y divide-brand-gray-border">
    {children}
  </tbody>
);

export const Tr = ({ children }: { children: ReactNode }) => (
  <tr className="hover:bg-brand-gray-bg transition-colors group">
    {children}
  </tr>
);

export const Td = ({ children, className = "", colSpan }: { children: ReactNode, className?: string, colSpan?: number }) => (
  <td className={`px-6 py-4 ${className}`} colSpan={colSpan}>{children}</td>
);
