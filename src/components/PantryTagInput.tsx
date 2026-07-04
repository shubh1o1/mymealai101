import { useMemo, useState } from 'react'
import { X } from 'lucide-react'

interface PantryTagInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  suggestedTags?: string[]
}

const splitTags = (raw: string) =>
  raw
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)

export const PantryTagInput = ({
  value,
  onChange,
  placeholder,
  suggestedTags = [],
}: PantryTagInputProps) => {
  const [draft, setDraft] = useState('')
  const tags = useMemo(() => splitTags(value), [value])

  const commitTag = (ingredient: string) => {
    const normalized = ingredient.trim().replace(/\s+/g, ' ')
    if (!normalized) return
    if (tags.some((tag) => tag.toLowerCase() === normalized.toLowerCase())) {
      setDraft('')
      return
    }
    onChange([...tags, normalized].join('\n'))
    setDraft('')
  }

  const removeTag = (ingredient: string) => {
    onChange(tags.filter((tag) => tag !== ingredient).join('\n'))
  }

  const hasTag = (ingredient: string) =>
    tags.some((tag) => tag.toLowerCase() === ingredient.toLowerCase())

  return (
    <div className="rounded-lg border border-amber-100 bg-amber-50/40 p-3 transition focus-within:border-amber-300 focus-within:ring-2 focus-within:ring-amber-100">
      <div className="mb-2 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-white px-3 py-1 text-sm text-amber-900"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="rounded-full p-0.5 text-amber-700 transition hover:bg-amber-100 hover:text-amber-900"
              aria-label={`Remove ${tag}`}
            >
              <X size={12} />
            </button>
          </span>
        ))}
      </div>

      <input
        type="text"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder={placeholder}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ',') {
            event.preventDefault()
            commitTag(draft)
          }
          if (event.key === 'Backspace' && !draft && tags.length > 0) {
            removeTag(tags[tags.length - 1])
          }
        }}
        onBlur={() => commitTag(draft)}
        className="w-full bg-transparent px-1 py-1.5 text-sm text-slate-900 outline-none placeholder:text-amber-500/70"
      />

      <p className="mt-1 text-xs text-amber-700/80">Press Enter or comma to add each ingredient.</p>

      {suggestedTags.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-amber-800/80">Quick add:</span>
          {suggestedTags.map((ingredient) => {
            const selected = hasTag(ingredient)
            return (
              <button
                key={ingredient}
                type="button"
                onClick={() => (selected ? removeTag(ingredient) : commitTag(ingredient))}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  selected
                    ? 'border-amber-300 bg-amber-100 text-amber-900'
                    : 'border-amber-200 bg-white/80 text-amber-800 hover:bg-amber-50'
                }`}
              >
                {ingredient}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
