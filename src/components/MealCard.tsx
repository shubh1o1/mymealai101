import type { ReactNode } from 'react'

interface MealCardProps {
  icon: ReactNode
  title: string
  meal: string
}

export const MealCard = ({ icon, title, meal }: MealCardProps) => {
  return (
    <article className="rounded-xl border border-violet-100 bg-white/85 p-5 shadow-sm backdrop-blur-sm transition-shadow duration-200 hover:shadow-md">
      <h3 className="flex items-center gap-2 text-sm font-medium text-violet-700">
        <span aria-hidden>{icon}</span>
        {title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">{meal}</p>
    </article>
  )
}
