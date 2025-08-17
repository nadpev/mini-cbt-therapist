import { useEffect, useState } from 'react'
import api from '../lib/api'
import MoodPicker from '../components/MoodPicker'
import EntryCard from '../components/EntryCard'
import Loading from '../components/Loading'

type Entry = {
  id: number
  created_at: string
  mood: number
  note: string
  tags: string[]
}

export default function Journal() {
  const [loading, setLoading] = useState(true)
  const [mood, setMood] = useState(3)
  const [note, setNote] = useState('')
  const [tagsStr, setTagsStr] = useState('')
  const [entries, setEntries] = useState<Entry[]>([])

  async function fetchEntries() {
    setLoading(true)
    try {
      const res = await api.get('/entries')
      setEntries(res.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEntries()
  }, [])

  async function addEntry(e: React.FormEvent) {
    e.preventDefault()
    const tags = tagsStr.split(',').map(t => t.trim()).filter(Boolean)
    await api.post('/entries', { mood, note, tags })
    setNote(''); setTagsStr('')
    fetchEntries()
  }

  async function delEntry(id: number) {
    await api.delete(`/entries/${id}`)
    fetchEntries()
  }

  return (
    <div className="mt-6 space-y-6">
      <form onSubmit={addEntry} className="rounded-xl border bg-white p-4 space-y-3">
        <div className="flex items-center justify-between">
          <label className="font-medium">How are you feeling?</label>
          <MoodPicker value={mood} onChange={setMood} />
        </div>
        <textarea
          className="w-full border rounded p-2"
          rows={4}
          placeholder="Write a short note (what happened, thoughts, actions)…"
          value={note}
          onChange={e => setNote(e.target.value)}
        />
        <input
          className="w-full border rounded p-2"
          placeholder="Tags (comma-separated, e.g. work, sleep, exercise)"
          value={tagsStr}
          onChange={e => setTagsStr(e.target.value)}
        />
        <div className="flex justify-end">
          <button className="px-4 py-2 rounded bg-gray-900 text-white">Save</button>
        </div>
      </form>

      {loading ? <Loading /> : (
        <div className="space-y-3">
          {entries.map(e => <EntryCard key={e.id} e={e} onDelete={delEntry} />)}
          {!entries.length && <div className="text-sm text-gray-500">No entries yet.</div>}
        </div>
      )}
    </div>
  )
}
