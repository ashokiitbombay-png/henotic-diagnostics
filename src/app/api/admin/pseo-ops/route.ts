import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_ONLY_ROLES, requireStaffAsync } from '@/lib/auth/rbac';
import {
  evaluateSafeEnforcementGate,
  readPseoOpsSnapshot,
} from '@/lib/pseo/ops-summary';
import { getSreResilienceSnapshotAsync } from '@/lib/sre/resilience';
import { dispatchSreSloAlertIfNeededAsync } from '@/lib/sre/slo-alerts';
import { runQualityGate } from '@/workers/run-quality-gate';
import { runBuildCoverage } from '@/workers/build-coverage';
import {
  buildOverlayFromValidatedRows,
  validateVerifiedAuditCsvRows,
} from '@/workers/partner-coverage-cli';
import {
  applyPartnerCoverageOverlay,
  listPartners,
  resetPartnerCoverageOverlay,
} from '@/lib/pseo/partner-coverage';
import { evaluatePublishedPageQuality } from '@/lib/pseo/quality-gate';
import { listAllPages } from '@/lib/queries/published-pages';
import { recordStaffAuditLogAsync } from '@/lib/leads/audit-log';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

/**
 * GET /api/admin/pseo-ops — returns pSEO quality-gate/coverage snapshot and SRE resilience metrics.
 */
export async function GET(request: NextRequest) {
  const guard = await requireStaffAsync(request, ADMIN_ONLY_ROLES);
  if (!guard.ok) return guard.response;

  const snapshot = readPseoOpsSnapshot();
  const sre = await getSreResilienceSnapshotAsync();

  return NextResponse.json(
    { ok: true, snapshot, sre },
    { status: 200, headers: NO_STORE_HEADERS },
  );
}

/**
 * POST /api/admin/pseo-ops — triggers quality-gate or coverage audit safely under interlocks.
 *   - `{ action: 'run_quality_gate', enforce?: boolean, allowDraftDemotions?: boolean, dryRun?: boolean }`
 *   - `{ action: 'run_coverage_audit', dryRun?: boolean }`
 */
export async function POST(request: NextRequest) {
  const guard = await requireStaffAsync(request, ADMIN_ONLY_ROLES);
  if (!guard.ok) return guard.response;

  const body = (await request.json().catch(() => null)) as {
    action?: string;
    enforce?: boolean;
    enforceCategories?: string[];
    allowDraftDemotions?: boolean;
    dryRun?: boolean;
    csvText?: string;
    force?: boolean;
  } | null;

  const action = body?.action || '';
  const source = process.env.PAYLOAD_CMS_URL ? 'auto' : 'static';

  if (action === 'run_quality_gate') {
    const enforce = Boolean(body?.enforce);
    const enforceCategories = Array.isArray(body?.enforceCategories)
      ? [
          ...new Set(
            body.enforceCategories
              .map((c) => String(c || '').trim().toLowerCase())
              .filter(Boolean),
          ),
        ]
      : [];
    const dryRun = Boolean(body?.dryRun);
    const allowDraftDemotions = Boolean(body?.allowDraftDemotions);

    if ((enforce || enforceCategories.length > 0) && !dryRun) {
      const current = readPseoOpsSnapshot();
      const gate = evaluateSafeEnforcementGate({
        enforce,
        enforceCategories,
        draftCount: current.qualityGate.draftCount,
        byCategory: current.coverageGaps?.byCategory,
        allowDraftDemotions,
      });
      if (!gate.allowed) {
        return NextResponse.json(
          { success: false, error: gate.reason },
          { status: 409, headers: NO_STORE_HEADERS },
        );
      }
    }

    const result = await runQualityGate({
      dryRun,
      enforce,
      enforceCategories,
      allowDraftDemotions,
      source,
      writeSnapshot: false,
    });

    await recordStaffAuditLogAsync({
      request,
      actorRole: guard.role,
      action: 'run_pseo_quality_gate',
      targetCollection: 'pseo-page-status',
      targetId: `${enforce ? 'enforce' : enforceCategories.length > 0 ? `scoped:${enforceCategories.join(',')}` : 'report-only'}:${dryRun ? 'dry-run' : 'apply'}`,
    });

    return NextResponse.json(
      { success: true, result, snapshot: readPseoOpsSnapshot() },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  }

  if (action === 'validate_partner_csv') {
    const csvText = typeof body?.csvText === 'string' ? body.csvText : '';
    if (!csvText.trim()) {
      return NextResponse.json(
        { success: false, error: 'csvText is required for partner CSV validation.' },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const validation = validateVerifiedAuditCsvRows(csvText, listPartners());
    let beforePassed = 0;
    let afterPassed = 0;

    if (validation.errors.length === 0 && validation.validChanges.length > 0) {
      const pages = listAllPages();
      beforePassed = pages.filter((r) => evaluatePublishedPageQuality(r).pass).length;
      const overlay = buildOverlayFromValidatedRows(validation.validChanges);
      try {
        applyPartnerCoverageOverlay(overlay);
        afterPassed = pages.filter((r) => evaluatePublishedPageQuality(r).pass).length;
      } finally {
        resetPartnerCoverageOverlay();
      }
    }

    return NextResponse.json(
      {
        success: true,
        validation,
        preview: {
          beforePassed,
          afterPassed,
          passDelta: afterPassed - beforePassed,
        },
      },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  }

  if (action === 'run_coverage_audit') {
    const dryRun = Boolean(body?.dryRun);
    const result = await runBuildCoverage({ dryRun, source });

    return NextResponse.json(
      { success: true, result, snapshot: readPseoOpsSnapshot() },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  }

  if (action === 'dispatch_slo_alert') {
    const sre = await getSreResilienceSnapshotAsync();
    const dispatch = await dispatchSreSloAlertIfNeededAsync(sre, {
      force: Boolean(body?.force),
    });

    await recordStaffAuditLogAsync({
      request,
      actorRole: guard.role,
      action: 'dispatch_sre_slo_alert',
      targetCollection: 'sre-slo',
      targetId: sre.slo.status,
    });

    return NextResponse.json(
      { success: true, sre, dispatch },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  }

  return NextResponse.json(
    { error: 'Unsupported pSEO ops action.' },
    { status: 400, headers: NO_STORE_HEADERS },
  );
}
