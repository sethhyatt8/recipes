import type { Recipe } from './types'
import { seedRecipes } from './seed'

const STORAGE_KEY = 'kitchen-notes-recipes-v3'

export function loadRecipes(): Recipe[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seedRecipes))
      return seedRecipes
    }
    const parsed = JSON.parse(raw) as Recipe[]
    if (!Array.isArray(parsed)) return seedRecipes

    const existingIds = new Set(parsed.map((recipe) => recipe.id))
    const missing = seedRecipes.filter((recipe) => !existingIds.has(recipe.id))
    if (missing.length === 0) return parsed

    const merged = [...parsed, ...missing]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
    return merged
  } catch {
    return seedRecipes
  }
}

export function saveRecipes(recipes: Recipe[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes))
}
