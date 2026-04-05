import { NextResponse } from 'next/server';
import { getDbRuntimeInfo } from '@/db/index';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    ok: true,
    generatedAt: new Date().toISOString(),
    db: getDbRuntimeInfo(),
    items: [
      {
        slug: 'landing-page',
        title: 'Landing Page',
        status: 'draft',
      },
      {
        slug: 'pricing-page',
        title: 'Pricing Page',
        status: 'todo',
      },
      {
        slug: 'dashboard-shell',
        title: 'Dashboard Shell',
        status: 'in-progress',
      },
    ],
  });
}
