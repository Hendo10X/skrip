import { NextResponse } from 'next/server'
import { getCollections } from '@/lib/content'

export async function GET() {
  const collections = await getCollections()
  return NextResponse.json({ collections })
}
