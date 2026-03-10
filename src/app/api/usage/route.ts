import { NextResponse } from 'next/server';
export async function GET(){ return NextResponse.json({totalUsd:0.12,byModel:[{id:'gpt-5.3-codex',usd:0.12}]}); }
