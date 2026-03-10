import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';
import { maskObject } from '@/lib/security';
import type { Channel } from '@/lib/types';
export async function GET(){ return NextResponse.json({items:store.channels.map((c)=>maskObject<Channel>(c))}); }
export async function POST(req:NextRequest){ const body=(await req.json()) as Channel; store.channels.push(body); return NextResponse.json({ok:true}); }
