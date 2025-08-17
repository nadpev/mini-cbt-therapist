type Entry = {
  id: number
  created_at: string
  mood: number
  note: string
  tags: string[]
}

export default function EntryCard({ e, onDelete }: { e: Entry, onDelete: (id: number) => void }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="font-medium">Mood: {e.mood} / 5</div>
        <div className="text-xs text-gray-500">{new Date(e.created_at).toLocaleString()}</div>
      </div>
      <p className="mt-2 whitespace-pre-wrap">{e.note}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {e.tags?.map((t, i) => (
          <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 border">{t}</span>
        ))}
      </div>
      <div className="mt-3 flex justify-end">
        <button onClick={() => onDelete(e.id)} className="text-xs text-red-600">Delete</button>
      </div>
    </div>
  )
}
