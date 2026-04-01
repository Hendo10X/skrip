import { NextResponse } from 'next/server'
import { getCollection } from '@/lib/content'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params
  const collection = await getCollection(name)
  if (!collection) {
    return NextResponse.json({ error: 'Collection not found' }, { status: 404 })
  }
  return NextResponse.json({ collection })
}
