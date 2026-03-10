import { NextRequest, NextResponse } from 'next/server'; import { store } from '@/lib/store';
export async function GET(){ return NextResponse.json({items:store.memory}); }
export async function POST(req:NextRequest){ const body=await req.json(); store.memory.push({id:crypto.randomUUID(),text:body.text||''}); return NextResponse.json({ok:true}); }
