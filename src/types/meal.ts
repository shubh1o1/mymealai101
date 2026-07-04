export type DietPreference = 'Vegetarian' | 'Non-Vegetarian' | 'Vegan'

export interface MealFormValues {
  budget: number
  dietPreference: DietPreference
  pantryIngredients: string
}

export interface MealPlanResponse {
  breakfast: string
  lunch: string
  dinner: string
  groceryList: string[]
  substitutions: string[]
  budgetAssessment: string
  explanation: string
}
