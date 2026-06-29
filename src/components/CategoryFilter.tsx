'use client'

interface CategoryFilterProps {
  active: string
  onChange: (category: string) => void
}

const categories = ['all', 'pre-workout', 'protein', 'recovery', 'vitamins']

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-3 justify-center mb-10 flex-wrap">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-4 py-2 rounded-lg font-bold uppercase text-sm transition ${
            active === cat
              ? 'bg-yellow-400 text-black'
              : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}