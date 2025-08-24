import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const data = await req.json()
  // In production, send an email or store in CRM here.
  console.log('Contact form submission:', data)
  return NextResponse.json({ ok: true })
}
