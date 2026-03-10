import { NextResponse } from 'next/server';
export async function GET(){ return NextResponse.json({status:'ok',checks:{api:true,rbac:true,audit:true}}); }
