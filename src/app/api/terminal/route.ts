import { NextRequest, NextResponse } from 'next/server'; import { isTerminalCommandAllowed } from '@/lib/security';
export async function POST(req:NextRequest){ const {command=''}=await req.json(); if(!isTerminalCommandAllowed(command)) return NextResponse.json({error:'blocked'}, {status:403}); return NextResponse.json({ok:true,output:'guardrail pass'}); }
