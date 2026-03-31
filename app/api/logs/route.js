import { NextResponse } from 'next/server'
import { getLogs, addLog, updateLog, deleteLog } from '@/lib/db'

// ensure these routes are always dynamic (no caching)
export const dynamic = 'force-dynamic'

export async function GET(req) {
  const url = new URL(req.url)
  const date = url.searchParams.get('date')
  const logs = await getLogs()
  const filtered = date ? logs.filter((l) => l.date === date) : logs
  return NextResponse.json(filtered)
}

export async function POST(req) {
  const body = await req.json()
  // validate minimal
  if (!body.type || !body.date || !body.title || !body.time) {
    return NextResponse.json({ error: 'missing fields' }, { status: 400 })
  }
  const newLog = {
    id: Date.now().toString(),
    type: body.type,
    date: body.date,
    title: body.title,
    value: body.value || '',
    calories: body.calories,
    duration: body.duration,
    time: body.time,
    completed: body.completed ?? true,
  }
  const saved = await addLog(newLog)
  return NextResponse.json(saved)
}

export async function PATCH(req) {
  const body = await req.json()
  if (!body.id) {
    return NextResponse.json({ error: 'id required' }, { status: 400 })
  }
  const updated = await updateLog(body)
  return NextResponse.json(updated)
}

export async function DELETE(req) {
  const url = new URL(req.url)
  const id = url.searchParams.get('id')
  if (!id) {
    return NextResponse.json({ error: 'id required' }, { status: 400 })
  }
  await deleteLog(id)
  return NextResponse.json({ ok: true })
}
