import { NextRequest, NextResponse } from 'next/server'; import { store } from '@/lib/store';
export async function POST(req:NextRequest){ const {query=''}=await req.json(); const q=String(query).toLowerCase(); const results=store.memory.filter(m=>m.text.toLowerCase().includes(q)); return NextResponse.json({results}); }
