import { NextRequest, NextResponse } from 'next/server'; import { getSessionFromHeaders, requireRole } from '@/lib/auth'; import { listAudit } from '@/lib/audit';
export async function GET(req:NextRequest){ const s=getSessionFromHeaders(req.headers); if(!requireRole(s,['admin'])) return NextResponse.json({error:'forbidden'},{status:403}); return NextResponse.json({items:listAudit()}); }
