import { useMemo, useState } from 'react'

interface GroceryListProps {
  items: string[]
}

export const GroceryList = ({ items }: GroceryListProps) => {
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const uniqueItems = useMemo(() => Array.from(new Set(items)), [items])

  return (
    <section className="rounded-xl border border-cyan-100 bg-gradient-to-br from-cyan-50/85 to-sky-50/85 p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <h3 className="text-base font-semibold tracking-tight text-cyan-900">Shopping List</h3>
      <ul className="mt-4 space-y-3">
        {uniqueItems.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <input
              id={item}
              type="checkbox"
              checked={Boolean(checked[item])}
              onChange={() =>
                setChecked((prev) => ({
                  ...prev,
                  [item]: !prev[item],
                }))
              }
              className="h-4 w-4 rounded border-cyan-300 text-cyan-600 focus:ring-cyan-300"
            />
            <label htmlFor={item} className="text-sm text-slate-700">
              {item}
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}
