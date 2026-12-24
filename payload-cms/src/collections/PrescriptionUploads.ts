import type { CollectionConfig } from 'payload';

function getRole(req: { user?: unknown }): string {
  const user = req.user as { role?: string; roles?: string[] } | null | undefined;
  if (!user) return '';
  if (typeof user.role === 'string') return user.role;
  if (Array.isArray(user.roles) && user.roles[0]) return String(user.roles[0]);
  return '';
}

const canStaffAccess = ({ req }: { req: { user?: unknown } }) =>
  ['admin', 'front_desk_coordinator', 'phlebotomy_dispatch'].includes(getRole(req));

const canAdminOnly = ({ req }: { req: { user?: unknown } }) => getRole(req) === 'admin';

export const PrescriptionUploads: CollectionConfig = {
  slug: 'prescription-uploads',
  admin: {
    useAsTitle: 'patientName',
    defaultColumns: ['filename', 'patientName', 'patientPhone', 'mimeType', 'verifiedByStaff', 'createdAt'],
    group: 'Patient Bookings & CRM',
  },
  access: {
    read: canStaffAccess,
    create: canStaffAccess,
    update: canStaffAccess,
    delete: canAdminOnly,
  },
  upload: {
    staticDir: process.env.PRESCRIPTIONS_DIR || '/var/www/henotic-diagnostics/data/prescriptions',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
    filesRequiredOnCreate: true,
  },
  fields: [
    { name: 'patientName', type: 'text', required: true },
    { name: 'patientPhone', type: 'text', index: true },
    { name: 'uploadedFromUrl', type: 'text' },
    { name: 'verifiedByStaff', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
};
