import { useCallback, useState } from 'react'

const STORAGE_KEY = 'it-trivia-leaderboard-v1'
const MAX_ENTRIES = 10

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function save(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  } catch {
    // localStorage unavailable (private mode, quota, etc.) — fail silently
  }
}

function sortEntries(entries) {
  return [...entries].sort((a, b) => b.score - a.score || a.avgTime - b.avgTime || b.streak - a.streak)
}

export function useLeaderboard() {
  const [entries, setEntries] = useState(() => sortEntries(load()))

  const addEntry = useCallback((entry) => {
    const withId = { ...entry, id: Date.now() }
    const next = sortEntries([...load(), withId]).slice(0, MAX_ENTRIES)
    save(next)
    setEntries(next)
    // entry may fall outside the top MAX_ENTRIES — return the id either way
    return withId.id
  }, [])

  const clear = useCallback(() => {
    save([])
    setEntries([])
  }, [])

  return { entries, addEntry, clear }
}
