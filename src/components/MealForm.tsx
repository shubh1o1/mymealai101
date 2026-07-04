import { Controller, useForm } from 'react-hook-form'
import { ChefHat, IndianRupee, Leaf, PackageOpen } from 'lucide-react'

import type { DietPreference, MealFormValues } from '../types/meal'
import { PantryTagInput } from './PantryTagInput'

interface MealFormProps {
  isLoading: boolean
  onSubmit: (values: MealFormValues) => Promise<void>
}

const dietOptions: DietPreference[] = ['Vegetarian', 'Non-Vegetarian', 'Vegan']
const quickIngredients = ['Rice', 'Onion', 'Tomatoes', 'Eggs', 'Potato', 'Garlic', 'Milk']

export const MealForm = ({ isLoading, onSubmit }: MealFormProps) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<MealFormValues>({
    defaultValues: {
      budget: 300,
      dietPreference: 'Vegetarian',
      pantryIngredients: '',
    },
  })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl border border-violet-100 bg-white/90 p-8 shadow-sm backdrop-blur-sm transition-shadow duration-200 hover:shadow-md"
    >
      <h2 className="text-xl font-semibold tracking-tight text-slate-900">Plan today&apos;s meals</h2>
      <p className="mt-2 text-sm text-slate-600">
        Share your pantry and budget. AI will return a cooking to-do for today.
      </p>

      <div className="mt-8 space-y-6">
        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-700">
            <IndianRupee size={16} />
            Budget
          </span>
          <input
            type="number"
            min={1}
            step={1}
            placeholder="300"
            className="w-full rounded-lg border border-violet-100 bg-violet-50/40 px-4 py-3 text-slate-900 outline-none transition focus:border-violet-300 focus:ring-2 focus:ring-violet-100"
            {...register('budget', {
              valueAsNumber: true,
              required: 'Budget is required.',
              min: { value: 1, message: 'Budget must be at least 1.' },
            })}
          />
          {errors.budget && <p className="mt-2 text-xs text-rose-600">{errors.budget.message}</p>}
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-teal-700">
            <Leaf size={16} />
            Diet Preference
          </span>
          <select
            className="w-full rounded-lg border border-teal-100 bg-teal-50/40 px-4 py-3 text-slate-900 outline-none transition focus:border-teal-300 focus:ring-2 focus:ring-teal-100"
            {...register('dietPreference', { required: true })}
          >
            {dietOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-amber-700">
            <PackageOpen size={16} />
            Pantry Ingredients
          </span>
          <Controller
            control={control}
            name="pantryIngredients"
            rules={{
              required: 'Please list what you already have.',
              validate: (value) =>
                value.trim().length > 0 || 'Please list what you already have.',
            }}
            render={({ field }) => (
              <PantryTagInput
                value={field.value}
                onChange={field.onChange}
                placeholder="Rice, Onion, Tomatoes, Eggs"
                suggestedTags={quickIngredients}
              />
            )}
          />
          {errors.pantryIngredients && (
            <p className="mt-2 text-xs text-rose-600">{errors.pantryIngredients.message}</p>
          )}
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3.5 text-sm font-medium text-white transition hover:from-violet-500 hover:to-fuchsia-500 disabled:cursor-not-allowed disabled:from-slate-400 disabled:to-slate-400"
      >
        <ChefHat size={18} />
        Generate Cooking Plan
      </button>
    </form>
  )
}
