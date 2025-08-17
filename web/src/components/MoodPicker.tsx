type Props = { value: number; onChange: (v: number) => void }

export default function MoodPicker({ value, onChange }: Props) {
  const options = [1,2,3,4,5]
  return (
    <div className="flex gap-2">
      {options.map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => onChange(m)}
          className={`px-3 py-2 rounded border ${value === m ? 'bg-gray-900 text-white' : 'bg-white'}`}
          aria-label={`Mood ${m}`}
        >
          {m}
        </button>
      ))}
    </div>
  )
}
