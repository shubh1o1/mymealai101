import { Lightbulb } from 'lucide-react'

interface AIInsightCardProps {
  insight: string
}

export const AIInsightCard = ({ insight }: AIInsightCardProps) => {
  return (
    <section className="rounded-xl border border-violet-100 bg-gradient-to-br from-violet-50/85 to-pink-50/85 p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <h3 className="flex items-center gap-2 text-base font-semibold tracking-tight text-violet-900">
        <Lightbulb size={18} />
        AI Insight
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-violet-900">{insight}</p>
    </section>
  )
}
