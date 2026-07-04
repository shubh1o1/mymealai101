import { Sparkles } from 'lucide-react'

import { MealForm } from '../components/MealForm'
import { ResultView } from '../components/ResultView'
import { LoadingState } from '../components/LoadingState'
import { ErrorCard } from '../components/ErrorCard'
import { useMealPlan } from '../hooks/useMealPlan'

export const HomePage = () => {
  const { status, data, error, generate } = useMealPlan()

  return (
    <main className="kitchen-watermark relative mx-auto w-full max-w-[900px] overflow-hidden px-5 py-14 md:px-8 md:py-20">
      <div className="relative z-10">
        <header className="mb-10 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-violet-50/70 px-3 py-1 text-xs font-medium uppercase tracking-wide text-violet-700 shadow-sm">
            <Sparkles size={14} />
            AI Cooking To-Do
          </p>
          <h1 className="mt-4 bg-gradient-to-r from-fuchsia-700 via-violet-700 to-cyan-700 bg-clip-text text-4xl font-semibold tracking-tight text-transparent md:text-5xl">
            Today&apos;s cooking plan, crafted by AI
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 md:text-base">
            Tell us what you already have, and AI will build today&apos;s cooking plan.
          </p>
        </header>

        <div className="space-y-8">
          <MealForm isLoading={status === 'loading'} onSubmit={generate} />

          {status === 'idle' && (
            <section className="rounded-xl border border-violet-100 bg-gradient-to-br from-violet-50 to-cyan-50 p-8 text-center shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-sm text-slate-600">
                Tell us what you already have, and AI will build today&apos;s cooking plan.
              </p>
            </section>
          )}

          {status === 'loading' && <LoadingState />}

          {status === 'error' && error && <ErrorCard message={error} />}

          {status === 'success' && data && <ResultView result={data} />}
        </div>
      </div>
    </main>
  )
}
