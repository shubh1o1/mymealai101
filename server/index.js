import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

dotenv.config()

const app = express()
const port = Number(process.env.PORT ?? 8787)
const geminiApiKey = process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY ?? ''

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const mealPlansPath = path.join(__dirname, 'data', 'mealPlans.json')

app.use(cors())
app.use(express.json())

const readMealPlans = async () => {
  const raw = await fs.readFile(mealPlansPath, 'utf-8')
  return JSON.parse(raw)
}

const normalizeLines = (input) =>
  input
    .split('\n')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)

const generateGeminiInsight = async ({ formInput, plan }) => {
  if (!geminiApiKey) {
    return plan.explanation
  }

  const pantryList = normalizeLines(formInput.pantryIngredients).join(', ') || 'none provided'
  const groceries = plan.groceryList.join(', ')

  const prompt = [
    'You are an assistant for a cooking planner app.',
    'Write one concise insight sentence (max 28 words).',
    'Use only the given meal plan and user inputs.',
    'Do not invent prices, ingredients, or pantry items.',
    `Budget: ${formInput.budget}`,
    `Diet: ${formInput.dietPreference}`,
    `Pantry: ${pantryList}`,
    `Breakfast: ${plan.breakfast}`,
    `Lunch: ${plan.lunch}`,
    `Dinner: ${plan.dinner}`,
    `Additional grocery items: ${groceries}`,
  ].join('\n')

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiApiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 80,
        },
      }),
    },
  )

  if (!response.ok) {
    return plan.explanation
  }

  const data = await response.json()
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text

  if (typeof text !== 'string' || !text.trim()) {
    return plan.explanation
  }

  return text.trim()
}

app.post('/api/meal-plan', async (req, res) => {
  try {
    const { budget, dietPreference, pantryIngredients } = req.body ?? {}

    if (
      typeof budget !== 'number' ||
      typeof dietPreference !== 'string' ||
      typeof pantryIngredients !== 'string'
    ) {
      return res.status(400).json({ error: 'Invalid request body.' })
    }

    const allPlans = await readMealPlans()
    const selectedPlan = allPlans[dietPreference]

    if (!selectedPlan) {
      return res.status(400).json({ error: 'Unsupported diet preference.' })
    }

    const pantrySet = new Set(normalizeLines(pantryIngredients))
    const filteredGroceries = selectedPlan.groceryList.filter(
      (item) => !pantrySet.has(item.toLowerCase()),
    )

    const insight = await generateGeminiInsight({
      formInput: { budget, dietPreference, pantryIngredients },
      plan: {
        ...selectedPlan,
        groceryList: filteredGroceries,
      },
    })

    return res.json({
      breakfast: selectedPlan.breakfast,
      lunch: selectedPlan.lunch,
      dinner: selectedPlan.dinner,
      groceryList: filteredGroceries,
      substitutions: selectedPlan.substitutions,
      budgetAssessment: selectedPlan.budgetAssessment,
      explanation: insight,
    })
  } catch (error) {
    console.error('Meal plan generation failed:', error)
    return res.status(500).json({ error: 'Failed to generate meal plan.' })
  }
})

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, geminiConfigured: Boolean(geminiApiKey) })
})

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`)
})
