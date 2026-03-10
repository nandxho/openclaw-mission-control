import { NextRequest, NextResponse } from 'next/server'; import { cronSchema } from '@/lib/schemas'; import { store } from '@/lib/store';
export async function GET(){ return NextResponse.json({items:store.cron}); }
export async function POST(req:NextRequest){ const item=cronSchema.parse(await req.json()); store.cron.push({id:crypto.randomUUID(),...item}); return NextResponse.json({ok:true}); }
