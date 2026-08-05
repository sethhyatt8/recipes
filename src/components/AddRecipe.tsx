import { useState, type FormEvent } from 'react'
import type { Recipe } from '../types'

type Props = {
  onSave: (recipe: Omit<Recipe, 'id' | 'createdAt'>) => void
}

function splitLines(value: string): string[] {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

export function AddRecipe({ onSave }: Props) {
  const [title, setTitle] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [instructions, setInstructions] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const cleanTitle = title.trim()
    const ingredientLines = splitLines(ingredients)
    const instructionLines = splitLines(instructions)

    if (!cleanTitle || ingredientLines.length === 0 || instructionLines.length === 0) {
      return
    }

    onSave({
      title: cleanTitle,
      ingredients: ingredientLines,
      instructions: instructionLines,
    })

    setTitle('')
    setIngredients('')
    setInstructions('')
  }

  return (
    <section className="panel">
      <h1 className="page-title">Add a recipe</h1>
      <p className="lede">One line per ingredient or step.</p>

      <form className="form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Title</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Grandma’s chili"
            required
            autoComplete="off"
          />
        </label>

        <label className="field">
          <span>Ingredients</span>
          <textarea
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder={'2 cups flour\n1 tsp salt\n1 egg'}
            rows={7}
            required
          />
        </label>

        <label className="field">
          <span>Instructions</span>
          <textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder={'Mix dry ingredients.\nAdd egg and stir.\nBake at 350°F for 25 minutes.'}
            rows={7}
            required
          />
        </label>

        <button type="submit" className="primary-btn">
          Save recipe
        </button>
      </form>
    </section>
  )
}
