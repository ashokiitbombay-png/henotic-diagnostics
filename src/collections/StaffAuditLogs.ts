/**
 * Append-only Payload CMS v3 `StaffAuditLogs` collection for DPDP Act compliance.
 * Records every sensitive clinical PII access (`view_prescription`, `export_leads_csv`,
 * `view_patient_lead`). `update` and `delete` are permanently denied.
 */
interface PayloadAccessArgs {
  req?: {
    user?: {
      id?: string;
      roles?: string[];
      role?: string;
    } | null;
  };
}

function getUserRoles(args: PayloadAccessArgs): string[] {
  const user = args?.req?.user;
  if (!user) return [];
  if (Array.isArray(user.roles)) return user.roles;
  if (typeof user.role === 'string') return [user.role];
  return [];
}

export function canReadStaffAuditLogs(args: PayloadAccessArgs): boolean {
  return getUserRoles(args).includes('admin');
}

export const StaffAuditLogs = {
  slug: 'staff-audit-logs',
  admin: {
    useAsTitle: 'action',
    defaultColumns: ['action', 'actorRole', 'targetCollection', 'targetId', 'createdAt'],
    group: 'Compliance & Security',
  },
  access: {
    create: () => true,
    read: canReadStaffAuditLogs,
    update: () => false,
    delete: () => false,
  },
  fields: [
    { name: 'actorId', type: 'text', required: true, index: true },
    {
      name: 'actorRole',
      type: 'select',
      required: true,
      index: true,
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Front-Desk Coordinator', value: 'front_desk_coordinator' },
        { label: 'Phlebotomy Dispatch', value: 'phlebotomy_dispatch' },
      ],
    },
    {
      name: 'action',
      type: 'select',
      required: true,
      index: true,
      options: [
        { label: 'View Prescription', value: 'view_prescription' },
        { label: 'Export Leads CSV', value: 'export_leads_csv' },
        { label: 'View Patient Lead', value: 'view_patient_lead' },
        { label: 'Verify Payment UTR', value: 'verify_payment_utr' },
      ],
    },
    { name: 'targetCollection', type: 'text', required: true, index: true },
    { name: 'targetId', type: 'text', required: true, index: true },
    { name: 'ipHash', type: 'text', required: true },
    { name: 'createdAt', type: 'date', required: true, index: true },
  ],
} as const;

export default StaffAuditLogs;
