interface PayloadAccessArgs {
  req?: {
    user?: {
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

export function canAccessPrescriptions(args: PayloadAccessArgs): boolean {
  const roles = getUserRoles(args);
  return roles.some((r) =>
    ['admin', 'front_desk_coordinator', 'phlebotomy_dispatch'].includes(r),
  );
}

export function canDeletePrescription(args: PayloadAccessArgs): boolean {
  return getUserRoles(args).includes('admin');
}

/**
 * Private authenticated media collection for patient doctor prescriptions.
 * Stored outside `public/` under `data/prescriptions` so public anonymous requests
 * can never enumerate or download sensitive medical attachments.
 */
export const PrescriptionUploads = {
  slug: 'prescription-uploads',
  admin: {
    useAsTitle: 'patientName',
    defaultColumns: ['filename', 'patientName', 'patientPhone', 'mimeType', 'verifiedByStaff', 'createdAt'],
    group: 'Patient Bookings & CRM',
    description: 'Private authenticated storage for patient doctor prescriptions (JPEG, PNG, WEBP, PDF ≤ 10 MB).',
  },
  access: {
    read: canAccessPrescriptions,
    create: canAccessPrescriptions,
    update: canAccessPrescriptions,
    delete: canDeletePrescription,
  },
  upload: {
    staticDir: 'data/prescriptions',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
    filesRequiredOnCreate: true,
  },
  fields: [
    { name: 'patientName', type: 'text', required: true },
    { name: 'patientPhone', type: 'text', index: true },
    { name: 'uploadedFromUrl', type: 'text' },
    { name: 'verifiedByStaff', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
} as const;

export default PrescriptionUploads;
