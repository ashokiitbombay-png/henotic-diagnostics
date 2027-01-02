import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_ONLY_ROLES, requireStaffAsync } from '@/lib/auth/rbac';
import {
  evaluateSafeEnforcementGate,
  readPseoOpsSnapshot,
} from '@/lib/pseo/ops-summary';
import { getSreResilienceSnapshotAsync } from '@/lib/sre/resilience';
import { runQualityGate } from '@/workers/run-quality-gate';
import { runBuildCoverage } from '@/workers/build-coverage';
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
    allowDraftDemotions?: boolean;
    dryRun?: boolean;
  } | null;

  const action = body?.action || '';
  const source = process.env.PAYLOAD_CMS_URL ? 'auto' : 'static';

  if (action === 'run_quality_gate') {
    const enforce = Boolean(body?.enforce);
    const dryRun = Boolean(body?.dryRun);
    const allowDraftDemotions = Boolean(body?.allowDraftDemotions);

    if (enforce && !dryRun) {
      const current = readPseoOpsSnapshot();
      const gate = evaluateSafeEnforcementGate({
        enforce: true,
        draftCount: current.qualityGate.draftCount,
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
      allowDraftDemotions,
      source,
      writeSnapshot: false,
    });

    await recordStaffAuditLogAsync({
      request,
      actorRole: guard.role,
      action: 'run_pseo_quality_gate',
      targetCollection: 'pseo-page-status',
      targetId: `${enforce ? 'enforce' : 'report-only'}:${dryRun ? 'dry-run' : 'apply'}`,
    });

    return NextResponse.json(
      { success: true, result, snapshot: readPseoOpsSnapshot() },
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

  return NextResponse.json(
    { error: 'Unsupported pSEO ops action.' },
    { status: 400, headers: NO_STORE_HEADERS },
  );
}
