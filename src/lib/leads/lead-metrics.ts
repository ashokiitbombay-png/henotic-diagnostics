import {
  getAllMergedLeads,
  getAllMergedLeadsAsync,
  resolveWorkflowStatus,
  type BookingLead,
} from './lead-service';
import {
  LEAD_WORKFLOW_STATUSES,
  LEAD_WORKFLOW_STATUS_LABELS,
  type LeadWorkflowStatus,
} from './lead-validation';

/**
 * Parameterized PostgreSQL / Drizzle ORM analytical queries for Payload CMS v3
 * (`booking_leads` table). Used directly when `DATABASE_URL` is connected to
 * PostgreSQL on the GCP Compute Engine VM.
 */
export const POSTGRES_LEAD_METRICS_SQL = {
  summary: `
    SELECT
      COUNT(*)::int AS total_in_range,
      COUNT(*) FILTER (WHERE workflow_status = 'new')::int AS unread_new_count,
      COUNT(*) FILTER (WHERE workflow_status = 'confirmed')::int AS confirmed_count,
      COUNT(*) FILTER (WHERE workflow_status = 'sample_collected')::int AS sample_collected_count,
      COUNT(*) FILTER (WHERE workflow_status = 'completed')::int AS completed_count,
      COUNT(*) FILTER (WHERE workflow_status = 'cancelled')::int AS cancelled_count,
      COALESCE(SUM(CASE WHEN workflow_status <> 'cancelled' THEN price ELSE 0 END), 0)::bigint AS estimated_revenue_inr
    FROM booking_leads
    WHERE created_at >= $1::timestamptz AND created_at <= $2::timestamptz;
  `,
  dailyTrend: `
    SELECT
      TO_CHAR(DATE_TRUNC('day', created_at AT TIME ZONE 'Asia/Kolkata'), 'YYYY-MM-DD') AS day,
      COUNT(*)::int AS total_count,
      COUNT(*) FILTER (WHERE workflow_status IN ('confirmed', 'sample_collected', 'completed'))::int AS confirmed_count
    FROM booking_leads
    WHERE created_at >= $1::timestamptz AND created_at <= $2::timestamptz
    GROUP BY 1
    ORDER BY 1 ASC;
  `,
  statusFunnel: `
    SELECT workflow_status AS status, COUNT(*)::int AS count
    FROM booking_leads
    WHERE created_at >= $1::timestamptz AND created_at <= $2::timestamptz
    GROUP BY workflow_status;
  `,
  topServices: `
    SELECT COALESCE(NULLIF(service, ''), 'Unspecified Test') AS service, COUNT(*)::int AS count
    FROM booking_leads
    WHERE created_at >= $1::timestamptz AND created_at <= $2::timestamptz
    GROUP BY 1
    ORDER BY count DESC
    LIMIT 10;
  `,
  topCities: `
    SELECT COALESCE(NULLIF(city, ''), NULLIF(location, ''), 'Unspecified City') AS city, COUNT(*)::int AS count
    FROM booking_leads
    WHERE created_at >= $1::timestamptz AND created_at <= $2::timestamptz
    GROUP BY 1
    ORDER BY count DESC
    LIMIT 10;
  `,
  sourceBreakdown: `
    SELECT COALESCE(NULLIF(utm_source, ''), NULLIF(channel, ''), 'direct') AS source, COUNT(*)::int AS count
    FROM booking_leads
    WHERE created_at >= $1::timestamptz AND created_at <= $2::timestamptz
    GROUP BY 1
    ORDER BY count DESC
    LIMIT 10;
  `,
} as const;

export type LeadDateRange = 'today' | '7d' | '30d' | 'all' | 'custom';

export interface LeadMetricsFilter {
  range?: LeadDateRange;
  from?: string;
  to?: string;
  status?: string;
  service?: string;
  city?: string;
  channel?: string;
  q?: string;
  limit?: number;
}

export interface LeadAnalyticsResult {
  range: LeadDateRange;
  generatedAt: string;
  summary: {
    totalInRange: number;
    todayCount: number;
    last7DaysCount: number;
    last30DaysCount: number;
    unreadNewCount: number;
    confirmedCount: number;
    completedCount: number;
    cancelledCount: number;
    conversionRatePct: number;
    totalEstimatedRevenueInr: number;
  };
  dailyTrend: Array<{ date: string; label: string; count: number; confirmed: number }>;
  statusFunnel: Array<{ status: LeadWorkflowStatus; label: string; count: number; pct: number }>;
  topTests: Array<{ service: string; count: number; pct: number }>;
  topCities: Array<{ city: string; count: number; pct: number }>;
  sourceBreakdown: Array<{ source: string; count: number; pct: number }>;
  filterOptions: {
    services: string[];
    cities: string[];
    channels: string[];
  };
  leads: BookingLead[];
  sqlReady: boolean;
}

const IST_DATE_FMT = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const IST_LABEL_FMT = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: 'numeric',
  month: 'short',
});

export function toIstDateKey(value: Date | string): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return '';
  return IST_DATE_FMT.format(date);
}

function addDaysToDateKey(dateKey: string, deltaDays: number): string {
  const dt = new Date(`${dateKey}T12:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return dt.toISOString().slice(0, 10);
}

function getDateWindow(range: LeadDateRange, from?: string, to?: string): { startKey?: string; endKey?: string } {
  const todayKey = toIstDateKey(new Date());
  switch (range) {
    case 'today':
      return { startKey: todayKey, endKey: todayKey };
    case '7d':
      return { startKey: addDaysToDateKey(todayKey, -6), endKey: todayKey };
    case '30d':
      return { startKey: addDaysToDateKey(todayKey, -29), endKey: todayKey };
    case 'custom':
      return {
        startKey: from && /^\d{4}-\d{2}-\d{2}$/.test(from) ? from : undefined,
        endKey: to && /^\d{4}-\d{2}-\d{2}$/.test(to) ? to : undefined,
      };
    case 'all':
    default:
      return {};
  }
}

function normalizeCityLabel(lead: BookingLead): string {
  const raw = (lead.city || lead.location || '').trim();
  return raw || 'Unspecified';
}

function normalizeSourceLabel(lead: BookingLead): string {
  if (lead.utmSource?.trim()) return lead.utmSource.trim().toLowerCase();
  if (lead.gclid?.trim()) return 'google_ads';
  if (lead.fbclid?.trim()) return 'meta_ads';
  if (lead.channel?.trim()) return lead.channel.trim();
  return 'direct';
}

export function filterLeads(leads: BookingLead[], filters: LeadMetricsFilter = {}): BookingLead[] {
  const range: LeadDateRange = filters.range || '30d';
  const { startKey, endKey } = getDateWindow(range, filters.from, filters.to);
  const statusFilter = (filters.status || '').trim().toLowerCase();
  const serviceFilter = (filters.service || '').trim().toLowerCase();
  const cityFilter = (filters.city || '').trim().toLowerCase();
  const channelFilter = (filters.channel || '').trim().toLowerCase();
  const query = (filters.q || '').trim().toLowerCase();

  return leads.filter((lead) => {
    const dayKey = toIstDateKey(lead.createdAt);
    if (startKey && dayKey < startKey) return false;
    if (endKey && dayKey > endKey) return false;

    if (statusFilter && statusFilter !== 'all') {
      if (resolveWorkflowStatus(lead) !== statusFilter) return false;
    }
    if (serviceFilter && serviceFilter !== 'all') {
      if (!lead.service.toLowerCase().includes(serviceFilter)) return false;
    }
    if (cityFilter && cityFilter !== 'all') {
      if (!normalizeCityLabel(lead).toLowerCase().includes(cityFilter)) return false;
    }
    if (channelFilter && channelFilter !== 'all') {
      const ch = (lead.channel || '').toLowerCase();
      const src = normalizeSourceLabel(lead);
      if (ch !== channelFilter && src !== channelFilter) return false;
    }
    if (query) {
      const haystack = [
        lead.appointmentId,
        lead.name,
        lead.phone,
        lead.email,
        lead.service,
        lead.city,
        lead.location,
        lead.pincode,
        lead.utmSource,
        lead.utmCampaign,
        lead.assignedTo,
        lead.pageUrl,
        lead.source,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

function buildRankedBreakdown<T extends Record<string, unknown>>(
  map: Map<string, number>,
  total: number,
  keyName: string,
  limit: number = 8,
): T[] {
  return Array.from(map.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([name, count]) => ({
      [keyName]: name,
      count,
      pct: total > 0 ? Math.round((count / total) * 1000) / 10 : 0,
    })) as unknown as T[];
}

/**
 * Computes full Lead Generation KPI metrics, time-series trend, status funnel,
 * top services/cities, attribution breakdown, and filtered operations rows.
 */
export function computeLeadAnalytics(
  filters: LeadMetricsFilter = {},
  sourceLeads?: BookingLead[],
): LeadAnalyticsResult {
  const allLeads = sourceLeads ?? getAllMergedLeads();
  const range: LeadDateRange = filters.range || '30d';
  const filtered = filterLeads(allLeads, { ...filters, range });
  const limit = Math.min(Math.max(filters.limit ?? 200, 1), 1000);

  const todayKey = toIstDateKey(new Date());
  const sevenDaysAgo = addDaysToDateKey(todayKey, -6);
  const thirtyDaysAgo = addDaysToDateKey(todayKey, -29);

  let todayCount = 0;
  let last7DaysCount = 0;
  let last30DaysCount = 0;
  let unreadNewCount = 0;

  const serviceOptionsSet = new Set<string>();
  const cityOptionsSet = new Set<string>();
  const channelOptionsSet = new Set<string>();

  for (const lead of allLeads) {
    const dayKey = toIstDateKey(lead.createdAt);
    if (dayKey === todayKey) todayCount++;
    if (dayKey >= sevenDaysAgo) last7DaysCount++;
    if (dayKey >= thirtyDaysAgo) last30DaysCount++;
    if (resolveWorkflowStatus(lead) === 'new') unreadNewCount++;

    if (lead.service) serviceOptionsSet.add(lead.service);
    const cityLabel = normalizeCityLabel(lead);
    if (cityLabel !== 'Unspecified') cityOptionsSet.add(cityLabel);
    if (lead.channel) channelOptionsSet.add(lead.channel);
  }

  const statusCounts = new Map<LeadWorkflowStatus, number>();
  for (const s of LEAD_WORKFLOW_STATUSES) statusCounts.set(s, 0);

  const serviceCounts = new Map<string, number>();
  const cityCounts = new Map<string, number>();
  const sourceCounts = new Map<string, number>();
  const dayBuckets = new Map<string, { count: number; confirmed: number }>();

  let confirmedCount = 0;
  let completedCount = 0;
  let cancelledCount = 0;
  let totalEstimatedRevenueInr = 0;

  for (const lead of filtered) {
    const ws = resolveWorkflowStatus(lead);
    statusCounts.set(ws, (statusCounts.get(ws) ?? 0) + 1);

    if (ws === 'confirmed' || ws === 'sample_collected' || ws === 'completed') {
      confirmedCount++;
    }
    if (ws === 'completed') completedCount++;
    if (ws === 'cancelled') cancelledCount++;
    if (ws !== 'cancelled' && typeof lead.price === 'number' && Number.isFinite(lead.price)) {
      totalEstimatedRevenueInr += lead.price;
    }

    const svcKey = lead.service || 'Unspecified Test';
    serviceCounts.set(svcKey, (serviceCounts.get(svcKey) ?? 0) + 1);

    const cKey = normalizeCityLabel(lead);
    cityCounts.set(cKey, (cityCounts.get(cKey) ?? 0) + 1);

    const srcKey = normalizeSourceLabel(lead);
    sourceCounts.set(srcKey, (sourceCounts.get(srcKey) ?? 0) + 1);

    const dayKey = toIstDateKey(lead.createdAt);
    if (dayKey) {
      const curr = dayBuckets.get(dayKey) ?? { count: 0, confirmed: 0 };
      curr.count++;
      if (ws === 'confirmed' || ws === 'sample_collected' || ws === 'completed') {
        curr.confirmed++;
      }
      dayBuckets.set(dayKey, curr);
    }
  }

  // Fill continuous calendar dates for 7d / 30d / today charts
  const trendDates: string[] = [];
  if (range === 'today') {
    trendDates.push(todayKey);
  } else if (range === '7d') {
    for (let i = 6; i >= 0; i--) trendDates.push(addDaysToDateKey(todayKey, -i));
  } else if (range === '30d') {
    for (let i = 29; i >= 0; i--) trendDates.push(addDaysToDateKey(todayKey, -i));
  } else {
    const sorted = Array.from(dayBuckets.keys()).sort();
    trendDates.push(...sorted.slice(-30));
  }

  const dailyTrend = trendDates.map((dateKey) => {
    const bucket = dayBuckets.get(dateKey) ?? { count: 0, confirmed: 0 };
    const dt = new Date(`${dateKey}T12:00:00Z`);
    return {
      date: dateKey,
      label: IST_LABEL_FMT.format(dt),
      count: bucket.count,
      confirmed: bucket.confirmed,
    };
  });

  const totalInRange = filtered.length;
  const activeDenominator = Math.max(0, totalInRange - cancelledCount);
  const conversionRatePct =
    activeDenominator > 0 ? Math.round((confirmedCount / activeDenominator) * 1000) / 10 : 0;

  const statusFunnel = LEAD_WORKFLOW_STATUSES.map((status) => {
    const count = statusCounts.get(status) ?? 0;
    return {
      status,
      label: LEAD_WORKFLOW_STATUS_LABELS[status],
      count,
      pct: totalInRange > 0 ? Math.round((count / totalInRange) * 1000) / 10 : 0,
    };
  });

  return {
    range,
    generatedAt: new Date().toISOString(),
    summary: {
      totalInRange,
      todayCount,
      last7DaysCount,
      last30DaysCount,
      unreadNewCount,
      confirmedCount,
      completedCount,
      cancelledCount,
      conversionRatePct,
      totalEstimatedRevenueInr,
    },
    dailyTrend,
    statusFunnel,
    topTests: buildRankedBreakdown<{ service: string; count: number; pct: number }>(
      serviceCounts,
      totalInRange,
      'service',
      8,
    ),
    topCities: buildRankedBreakdown<{ city: string; count: number; pct: number }>(
      cityCounts,
      totalInRange,
      'city',
      8,
    ),
    sourceBreakdown: buildRankedBreakdown<{ source: string; count: number; pct: number }>(
      sourceCounts,
      totalInRange,
      'source',
      8,
    ),
    filterOptions: {
      services: Array.from(serviceOptionsSet).sort(),
      cities: Array.from(cityOptionsSet).sort(),
      channels: Array.from(channelOptionsSet).sort(),
    },
    leads: filtered.slice(0, limit),
    sqlReady: Boolean(process.env.DATABASE_URL),
  };
}

/**
 * Escapes a single CSV field (RFC 4180) and neutralizes spreadsheet formula injection
 * (`=`, `+`, `-`, `@`, tab, CR prefixes).
 */
export function escapeCsvCell(raw: unknown): string {
  let str = raw === null || raw === undefined ? '' : String(raw);
  str = str.replace(/\r?\n/g, ' ');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Builds an RFC 4180 formula-safe CSV export string for filtered booking leads.
 */
export function buildLeadsCsv(leads: BookingLead[]): string {
  const headers = [
    'Lead ID',
    'Appointment ID',
    'Created At (IST)',
    'Workflow Status',
    'Patient Name',
    'Mobile',
    'Email',
    'Service / Test',
    'Service Slug',
    'City',
    'Location',
    'PIN Code',
    'Collection Type',
    'Preferred Date',
    'Preferred Time',
    'Estimated Price (INR)',
    'Assigned To',
    'Assigned Role',
    'Prescription File',
    'Channel',
    'UTM Source',
    'UTM Medium',
    'UTM Campaign',
    'UTM Term',
    'UTM Content',
    'GCLID',
    'FBCLID',
    'Landing Page URL',
    'Patient Notes',
    'Internal Notes',
  ];

  const rows = leads.map((l) => [
    l.id,
    l.appointmentId || '',
    new Date(l.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    resolveWorkflowStatus(l),
    l.name,
    l.phone,
    l.email || '',
    l.service,
    l.serviceSlug || '',
    l.city || '',
    l.location || '',
    l.pincode || '',
    l.collectionType || '',
    l.date || '',
    l.time || '',
    typeof l.price === 'number' ? l.price : '',
    l.assignedTo || '',
    l.assignedRole || '',
    l.prescription?.originalName || '',
    l.channel || '',
    l.utmSource || '',
    l.utmMedium || '',
    l.utmCampaign || '',
    l.utmTerm || '',
    l.utmContent || '',
    l.gclid || '',
    l.fbclid || '',
    l.pageUrl || l.source || '',
    l.notes || '',
    l.internalNotes || '',
  ]);

  return [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((r) => r.map(escapeCsvCell).join(',')),
  ].join('\n');
}

/** PostgreSQL-first async analytics loader with JSONL fallback. */
export async function computeLeadAnalyticsAsync(
  filters: LeadMetricsFilter = {},
): Promise<LeadAnalyticsResult> {
  const leads = await getAllMergedLeadsAsync();
  return computeLeadAnalytics(filters, leads);
}
