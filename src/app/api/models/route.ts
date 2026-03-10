import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';
import { maskObject } from '@/lib/security';
import type { Model } from '@/lib/types';
export async function GET(){ return NextResponse.json({items:store.models.map((m)=>maskObject<Model>(m))}); }
export async function POST(req:NextRequest){ const body=(await req.json()) as Model; store.models.push(body); return NextResponse.json({ok:true}); }
