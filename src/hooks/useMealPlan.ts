import { useCallback, useState } from 'react'

import { generateMealPlan } from '../services/mealPlannerApi'
import type { MealFormValues, MealPlanResponse } from '../types/meal'

type MealPlanStatus = 'idle' | 'loading' | 'success' | 'error'

interface UseMealPlanResult {
  status: MealPlanStatus
  data: MealPlanResponse | null
  error: string | null
  generate: (values: MealFormValues) => Promise<void>
}

export const useMealPlan = (): UseMealPlanResult => {
  const [status, setStatus] = useState<MealPlanStatus>('idle')
  const [data, setData] = useState<MealPlanResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const generate = useCallback(async (values: MealFormValues) => {
    setStatus('loading')
    setError(null)

    try {
      const result = await generateMealPlan(values)
      setData(result)
      setStatus('success')
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Something went wrong while planning your meals.'

      setData(null)
      setError(message)
      setStatus('error')
    }
  }, [])

  return { status, data, error, generate }
}
