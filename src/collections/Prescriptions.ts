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
 * Strictly private patient prescription upload collection.
 * Stored outside `public/` under `data/prescriptions` so anonymous static requests
 * can never enumerate or download sensitive medical attachments.
 */
export const Prescriptions = {
  slug: 'prescriptions',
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
    staticDir: process.env.PRIVATE_PRESCRIPTIONS_DIR || 'data/prescriptions',
    mimeTypes: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'],
    filesRequiredOnCreate: true,
  },
  fields: [
    { name: 'patientName', type: 'text', required: true },
    { name: 'patientPhone', type: 'text', index: true },
    { name: 'uploadedFromUrl', type: 'text' },
    { name: 'verifiedByStaff', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
} as const;

export default Prescriptions;
