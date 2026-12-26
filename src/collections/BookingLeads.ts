import { bookingLeadAfterChangeHook } from '@/lib/leads/lead-notifications';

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

/**
 * RBAC: Admins, Front-Desk Coordinators, and Phlebotomy Dispatch can read booking leads.
 * Anonymous public visitors CANNOT read patient PII.
 */
export function canReadBookingLeads(args: PayloadAccessArgs): boolean {
  const roles = getUserRoles(args);
  return roles.some((r) =>
    ['admin', 'front_desk_coordinator', 'phlebotomy_dispatch'].includes(r),
  );
}

/**
 * RBAC: Admins, Front-Desk Coordinators, and Phlebotomy Dispatch can update workflow statuses.
 */
export function canUpdateBookingLeads(args: PayloadAccessArgs): boolean {
  const roles = getUserRoles(args);
  return roles.some((r) =>
    ['admin', 'front_desk_coordinator', 'phlebotomy_dispatch'].includes(r),
  );
}

/**
 * RBAC: Only Administrators may delete booking lead records.
 */
export function canDeleteBookingLeads(args: PayloadAccessArgs): boolean {
  return getUserRoles(args).includes('admin');
}

/**
 * Payload CMS v3 `BookingLeads` collection backed by PostgreSQL (`booking_leads`).
 * Mirrors `src/collections/GeneticServices.ts` conventions with full URL/city/UTM attribution,
 * prescription upload relation, workflow status assignment, and Nodemailer + WhatsApp hooks.
 */
export const BookingLeads = {
  slug: 'booking-leads',
  admin: {
    useAsTitle: 'appointmentId',
    defaultColumns: [
      'appointmentId',
      'name',
      'phone',
      'service',
      'city',
      'workflowStatus',
      'assignedTo',
      'createdAt',
    ],
    group: 'Patient Bookings & CRM',
    components: {
      beforeDashboard: ['@/components/admin/LeadKpiSummaryBanner'],
      views: {
        leadsDashboard: {
          Component: '@/components/admin/LeadsAnalyticsView',
          path: '/leads-dashboard',
        },
      },
    },
  },
  access: {
    create: () => true, // Validated & rate-limited server-side via /api/leads/submit
    read: canReadBookingLeads,
    update: canUpdateBookingLeads,
    delete: canDeleteBookingLeads,
  },
  hooks: {
    afterChange: [bookingLeadAfterChangeHook],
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
    {
      name: 'collectionType',
      type: 'select',
      defaultValue: 'Home Sample Collection',
      options: [
        { label: 'Home Sample Collection', value: 'Home Sample Collection' },
        { label: 'Center Visit', value: 'Center Visit' },
        { label: 'Hospital / Ward Pickup', value: 'Hospital / Ward Pickup' },
      ],
    },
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
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/LeadStatusBadgeCell',
        },
      },
    },
    { name: 'assignedTo', type: 'text', admin: { position: 'sidebar' } },
    {
      name: 'assignedRole',
      type: 'select',
      admin: { position: 'sidebar' },
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Front-Desk Coordinator', value: 'front_desk_coordinator' },
        { label: 'Phlebotomy Dispatch', value: 'phlebotomy_dispatch' },
      ],
    },
    {
      name: 'prescription',
      type: 'relationship',
      relationTo: 'prescriptions',
      admin: { position: 'sidebar' },
    },
    { name: 'notes', type: 'textarea' },
    { name: 'internalNotes', type: 'textarea', admin: { position: 'sidebar' } },
    { name: 'pageUrl', type: 'text' },
    { name: 'sourcePagePath', type: 'text', index: true },
    { name: 'source', type: 'text', index: true },
    { name: 'consentAcceptedAt', type: 'date', index: true },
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
} as const;

export default BookingLeads;
