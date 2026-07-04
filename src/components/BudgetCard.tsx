import { Wallet } from 'lucide-react'

interface BudgetCardProps {
  assessment: string
}

export const BudgetCard = ({ assessment }: BudgetCardProps) => {
  return (
    <section className="rounded-xl border border-amber-100 bg-gradient-to-br from-amber-50/85 to-orange-50/85 p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <h3 className="flex items-center gap-2 text-base font-semibold tracking-tight text-amber-900">
        <Wallet size={18} />
        Budget
      </h3>
      <p className="mt-3 rounded-lg border border-amber-200 bg-white/80 p-4 text-sm leading-relaxed text-amber-900">
        {assessment}
      </p>
    </section>
  )
}
