import { NextResponse } from 'next/server'
import { getItem } from '@/lib/content'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string; slug: string }> },
) {
  const { name, slug } = await params
  const item = await getItem(name, slug)
  if (!item) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 })
  }
  return NextResponse.json({ item })
}
