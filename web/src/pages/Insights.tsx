import { useEffect, useState } from 'react'
import api from '../lib/api'
import Loading from '../components/Loading'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

type Summary = {
  avg_mood: number
  days_logged: number
  streak_days: number
  tag_counts: Record<string, number>
  mood_by_day: { date: string; avg_mood: number; count: number }[]
  suggestions: string[]
}

export default function Insights() {
  const [loading, setLoading] = useState(true)
  const [summary, setSummary] = useState<Summary | null>(null)

  useEffect(() => {
    async function go() {
      setLoading(true)
      try {
        const res = await api.get('/insights/summary')
        setSummary(res.data)
      } finally {
        setLoading(false)
      }
    }
    go()
  }, [])

  if (loading) return <Loading />
  if (!summary) return <div className="text-sm text-gray-500">No data.</div>

  return (
    <div className="mt-6 space-y-6">
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Avg Mood" value={summary.avg_mood.toFixed(2)} />
        <Stat label="Days Logged" value={summary.days_logged} />
        <Stat label="Streak" value={`${summary.streak_days} days`} />
      </div>

      <div className="rounded-xl border bg-white p-4 h-64">
        <div className="font-medium mb-3">Mood Trend</div>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={summary.mood_by_day}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[1, 5]} />
            <Tooltip />
            <Line type="monotone" dataKey="avg_mood" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="rounded-xl border bg-white p-4">
        <div className="font-medium mb-2">Top Tags</div>
        <div className="flex gap-2 flex-wrap">
          {Object.entries(summary.tag_counts).map(([k, v]) => (
            <span key={k} className="text-xs px-2 py-1 rounded-full bg-gray-100 border">{k} × {v}</span>
          ))}
          {!Object.keys(summary.tag_counts).length && <div className="text-sm text-gray-500">No tags yet.</div>}
        </div>
      </div>

      <div className="rounded-xl border bg-white p-4">
        <div className="font-medium mb-2">Suggestions</div>
        <ul className="list-disc pl-6">
          {summary.suggestions.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  )
}
