import { NextRequest, NextResponse } from 'next/server'; import { taskSchema } from '@/lib/schemas'; import { store } from '@/lib/store';
export async function GET(){ return NextResponse.json({items:store.tasks}); }
export async function POST(req:NextRequest){ const item=taskSchema.parse(await req.json()); store.tasks.push({id:crypto.randomUUID(),...item}); return NextResponse.json({ok:true}); }
