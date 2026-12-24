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

export const BookingLeads: CollectionConfig = {
  slug: 'booking-leads',
  admin: {
    useAsTitle: 'appointmentId',
    defaultColumns: ['appointmentId', 'name', 'phone', 'service', 'city', 'workflowStatus', 'createdAt'],
    group: 'Patient Bookings & CRM',
  },
  access: {
    create: () => true,
    read: canStaffAccess,
    update: canStaffAccess,
    delete: canAdminOnly,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data;
        if (!data.appointmentId) {
          data.appointmentId = String(
            data.id || `HN-${Date.now().toString(36).toUpperCase()}`,
          );
        }
        // Store inline prescription metadata objects from syncLeadToPayloadCms safely
        if (
          data.prescription &&
          typeof data.prescription === 'object' &&
          !Array.isArray(data.prescription)
        ) {
          data.prescriptionMeta = data.prescription;
          delete data.prescription;
        }
        return data;
      },
    ],
  },
  fields: [
    { name: 'appointmentId', type: 'text', required: true, unique: true, index: true },
    { name: 'name', type: 'text', required: true },
    { name: 'phone', type: 'text', required: true, index: true },
    { name: 'email', type: 'email' },
    { name: 'service', type: 'text', required: true, index: true },
    { name: 'serviceSlug', type: 'text', index: true },
    { name: 'city', type: 'text', index: true },
    { name: 'location', type: 'text' },
    { name: 'pincode', type: 'text', index: true },
    { name: 'collectionType', type: 'text', defaultValue: 'Home Sample Collection' },
    { name: 'date', type: 'text' },
    { name: 'time', type: 'text' },
    { name: 'price', type: 'number' },
    {
      name: 'workflowStatus',
      type: 'select',
      required: true,
      defaultValue: 'new',
      index: true,
      options: [
        { label: 'New Request', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Sample Collected', value: 'sample_collected' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'assignedTo', type: 'text', admin: { position: 'sidebar' } },
    { name: 'assignedRole', type: 'text', admin: { position: 'sidebar' } },
    {
      name: 'prescription',
      type: 'relationship',
      relationTo: 'prescription-uploads',
      admin: { position: 'sidebar' },
    },
    { name: 'prescriptionMeta', type: 'json' },
    { name: 'notes', type: 'textarea' },
    { name: 'internalNotes', type: 'textarea', admin: { position: 'sidebar' } },
    { name: 'pageUrl', type: 'text' },
    { name: 'source', type: 'text', index: true },
    { name: 'channel', type: 'text', index: true, defaultValue: 'patient_booking_form' },
    { name: 'utmSource', type: 'text', index: true },
    { name: 'utmMedium', type: 'text' },
    { name: 'utmCampaign', type: 'text' },
    { name: 'utmTerm', type: 'text' },
    { name: 'utmContent', type: 'text' },
    { name: 'gclid', type: 'text' },
    { name: 'fbclid', type: 'text' },
    { name: 'referrer', type: 'text' },
    { name: 'alertsDispatched', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
};
