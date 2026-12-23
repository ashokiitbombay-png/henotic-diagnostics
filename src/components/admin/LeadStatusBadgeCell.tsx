'use client';

import React from 'react';
import {
  LEAD_WORKFLOW_STATUS_LABELS,
  type LeadWorkflowStatus,
} from '@/lib/leads/lead-validation';

interface LeadStatusBadgeCellProps {
  /** Standalone React prop */
  status?: LeadWorkflowStatus | string;
  /** Payload CMS v3 custom list cell prop */
  cellData?: LeadWorkflowStatus | string;
  size?: 'sm' | 'md';
}

const BADGE_STYLES: Record<LeadWorkflowStatus, { classes: string; dot: string }> = {
  new: {
    classes: 'bg-rose-50 text-rose-800 border-rose-200',
    dot: 'bg-rose-500 animate-pulse',
  },
  contacted: {
    classes: 'bg-sky-50 text-sky-800 border-sky-200',
    dot: 'bg-sky-500',
  },
  confirmed: {
    classes: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    dot: 'bg-indigo-500',
  },
  sample_collected: {
    classes: 'bg-violet-50 text-violet-800 border-violet-200',
    dot: 'bg-violet-500',
  },
  completed: {
    classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    dot: 'bg-emerald-500',
  },
  cancelled: {
    classes: 'bg-slate-100 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
  },
};

function normalizeStatus(value?: string): LeadWorkflowStatus {
  const s = (value || 'new').toLowerCase();
  if (s in BADGE_STYLES) return s as LeadWorkflowStatus;
  return 'new';
}

/**
 * Reusable color-coded workflow status pill compatible with both standalone
 * React tables and Payload CMS v3 custom list-table `components.Cell`.
 */
export function LeadStatusBadgeCell({
  status,
  cellData,
  size = 'sm',
}: LeadStatusBadgeCellProps) {
  const normalized = normalizeStatus(status ?? cellData);
  const style = BADGE_STYLES[normalized];
  const label = LEAD_WORKFLOW_STATUS_LABELS[normalized];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-extrabold whitespace-nowrap ${
        size === 'md' ? 'px-3 py-1 text-xs' : 'px-2.5 py-0.5 text-[11px]'
      } ${style.classes}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export default LeadStatusBadgeCell;
