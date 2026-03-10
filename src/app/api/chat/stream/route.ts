import { NextRequest, NextResponse } from 'next/server'; import { chatSchema } from '@/lib/schemas';
export async function GET(){ return NextResponse.json({mode:'sse-ready'}); }
export async function POST(req:NextRequest){ const body=chatSchema.parse(await req.json()); return NextResponse.json({reply:`Echo: ${body.message}`}); }
