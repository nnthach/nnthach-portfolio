import { NextResponse } from 'next/server';
import { createContactDeps } from '@/lib/contact/deps';
import { handleContact } from '@/lib/contact/handler';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const { status, body: res } = await handleContact(body, createContactDeps(process.env));
  return NextResponse.json(res, { status });
}
