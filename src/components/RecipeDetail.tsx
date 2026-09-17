import { useState } from 'react'
import type { Recipe } from '../types'
import { scaleIngredient } from '../scale'

const BATCHES = [0.5, 1, 2, 3] as const

type Props = {
  recipe: Recipe
  onBack: () => void
  onDelete: () => void
}

export function RecipeDetail({ recipe, onBack, onDelete }: Props) {
  const [batch, setBatch] = useState<number>(1)

  return (
    <article className="panel detail">
      <div className="detail-top">
        <button type="button" className="text-btn back" onClick={onBack}>
          ← All recipes
        </button>

        <h1 className="recipe-title">{recipe.title}</h1>

        <div className="batch">
          <p className="batch-label">Batch</p>
          <div className="batch-toggles" role="group" aria-label="Batch size">
            {BATCHES.map((value) => (
              <button
                key={value}
                type="button"
                className={batch === value ? 'batch-btn active' : 'batch-btn'}
                onClick={() => setBatch(value)}
                aria-pressed={batch === value}
              >
                {value === 0.5 ? '½×' : `${value}×`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={recipe.instructions.length > 0 ? 'detail-body' : 'detail-body ingredients-only'}>
        <section className="block">
          <h2>Ingredients</h2>
          <ul className="ingredients">
            {recipe.ingredients.map((line) => (
              <li key={line}>{scaleIngredient(line, batch)}</li>
            ))}
          </ul>
        </section>

        {recipe.instructions.length > 0 && (
          <section className="block">
            <h2>Instructions</h2>
            <ol className="instructions">
              {recipe.instructions.map((step, index) => (
                <li key={`${index}-${step}`}>
                  <span className="step-num">{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>

      <button type="button" className="danger-btn" onClick={onDelete}>
        Delete recipe
      </button>
    </article>
  )
}
