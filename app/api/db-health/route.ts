import { NextResponse } from 'next/server';
import { sql } from 'drizzle-orm';
import { db, getDbRuntimeInfo } from '@/db/index';

export const dynamic = 'force-dynamic';

export async function GET() {
  const startedAt = Date.now();
  const runtimeInfo = getDbRuntimeInfo();

  try {
    if (!runtimeInfo.configured) {
      return NextResponse.json(
        {
          ok: true,
          latencyMs: Date.now() - startedAt,
          message: 'Database check skipped because TURSO_DATABASE_URL is not configured.',
          env: runtimeInfo,
          checks: {
            configured: false,
            selectOne: null,
          },
        },
        { status: 200 },
      );
    }

    const rows = await db.all<{ value: number }>(sql`SELECT 1 as value`);

    return NextResponse.json(
      {
        ok: Number(rows[0]?.value ?? 0) === 1,
        latencyMs: Date.now() - startedAt,
        env: runtimeInfo,
        checks: {
          selectOne: Number(rows[0]?.value ?? 0) === 1,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        latencyMs: Date.now() - startedAt,
        message: error instanceof Error ? error.message : 'Unknown database error',
        env: runtimeInfo,
      },
      { status: 503 },
    );
  }
}
