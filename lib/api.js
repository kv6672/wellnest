export async function fetchLogs(date) {
  const params = date ? `?date=${encodeURIComponent(date)}` : ''
  const res = await fetch(`/api/logs${params}`)
  if (!res.ok) throw new Error('Failed to fetch logs')
  return res.json()
}

export async function createLog(entry) {
  const res = await fetch('/api/logs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  })
  if (!res.ok) throw new Error('Failed to create log')
  return res.json()
}

export async function deleteLog(id) {
  const res = await fetch(`/api/logs?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('Failed to delete log')
}

export async function updateLog(entry) {
  const res = await fetch('/api/logs', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  })
  if (!res.ok) throw new Error('Failed to update log')
  return res.json()
}

export async function fetchStats(days = 7) {
  const res = await fetch(`/api/stats?days=${days}`)
  if (!res.ok) throw new Error('Failed to fetch stats')
  return res.json()
}

export async function fetchWeights() {
  const res = await fetch('/api/weight')
  if (!res.ok) throw new Error('Failed to fetch weights')
  return res.json()
}

export async function addWeight(entry) {
  const res = await fetch('/api/weight', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  })
  if (!res.ok) throw new Error('Failed to add weight')
  return res.json()
}

export async function fetchAchievements() {
  const res = await fetch('/api/achievements?type=achievements')
  if (!res.ok) throw new Error('Failed to fetch achievements')
  return res.json()
}

export async function fetchBadges() {
  const res = await fetch('/api/achievements?type=badges')
  if (!res.ok) throw new Error('Failed to fetch badges')
  return res.json()
}

export async function fetchGoalProgress(
  category,
  date
) {
  const params = `category=${encodeURIComponent(category)}${date ? `&date=${encodeURIComponent(date)}` : ''}`
  const res = await fetch(`/api/goal-progress?${params}`)
  if (!res.ok) throw new Error('Failed to fetch goal progress')
  return res.json()
}
