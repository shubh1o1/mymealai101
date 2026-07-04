import { MealCard } from './MealCard'
import { GroceryList } from './GroceryList'
import { SubstitutionCard } from './SubstitutionCard'
import { BudgetCard } from './BudgetCard'
import { AIInsightCard } from './AIInsightCard'
import type { MealPlanResponse } from '../types/meal'

interface ResultViewProps {
  result: MealPlanResponse
}

export const ResultView = ({ result }: ResultViewProps) => {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-fuchsia-100 bg-gradient-to-br from-fuchsia-50/80 to-violet-50/80 p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
        <h2 className="text-base font-semibold tracking-tight text-slate-900">Today&apos;s Meals</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <MealCard icon="🍳" title="Breakfast" meal={result.breakfast} />
          <MealCard icon="🥗" title="Lunch" meal={result.lunch} />
          <MealCard icon="🍛" title="Dinner" meal={result.dinner} />
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <GroceryList items={result.groceryList} />
        <SubstitutionCard substitutions={result.substitutions} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <BudgetCard assessment={result.budgetAssessment} />
        <AIInsightCard insight={result.explanation} />
      </div>
    </div>
  )
}
