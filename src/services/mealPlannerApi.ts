import type { MealFormValues, MealPlanResponse } from '../types/meal'

const API_URL = import.meta.env.VITE_AI_COOKING_API_URL ?? '/api/meal-plan'

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string')

const isMealPlanResponse = (value: unknown): value is MealPlanResponse => {
  if (!value || typeof value !== 'object') return false

  const payload = value as Partial<MealPlanResponse>

  return (
    typeof payload.breakfast === 'string' &&
    typeof payload.lunch === 'string' &&
    typeof payload.dinner === 'string' &&
    isStringArray(payload.groceryList) &&
    isStringArray(payload.substitutions) &&
    typeof payload.budgetAssessment === 'string' &&
    typeof payload.explanation === 'string'
  )
}

export const generateMealPlan = async (
  payload: MealFormValues,
): Promise<MealPlanResponse> => {
  let response: Response
  try {
    response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error(
      'Cannot reach the meal API. Start both frontend and backend with `npm run dev`.',
    )
  }

  if (!response.ok) {
    let backendMessage = ''
    try {
      const errorPayload: unknown = await response.json()
      if (
        errorPayload &&
        typeof errorPayload === 'object' &&
        'error' in errorPayload &&
        typeof errorPayload.error === 'string'
      ) {
        backendMessage = errorPayload.error
      }
    } catch {
      backendMessage = ''
    }

    const statusMessage = `Meal API request failed (${response.status}).`
    throw new Error(
      backendMessage ? `${statusMessage} ${backendMessage}` : `${statusMessage} Please try again.`,
    )
  }

  const data: unknown = await response.json()

  if (!isMealPlanResponse(data)) {
    throw new Error('The AI response format was invalid. Please try again.')
  }

  return data
}
