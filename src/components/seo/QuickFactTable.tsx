import React from 'react';

export interface QuickFactRow {
  label: string;
  value: string;
}

interface QuickFactTableProps {
  title?: string;
  rows: QuickFactRow[];
  className?: string;
}

export default function QuickFactTable({ title, rows, className = '' }: QuickFactTableProps) {
  if (!rows.length) return null;
  return (
    <div className={`bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm ${className}`}>
      {title && (
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200">
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-800">{title}</h2>
        </div>
      )}
      <dl className="divide-y divide-slate-100">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-5 py-3">
            <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">{row.label}</dt>
            <dd className="sm:col-span-2 text-sm font-semibold text-slate-900">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
