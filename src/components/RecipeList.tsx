import type { Recipe } from '../types'

type Props = {
  recipes: Recipe[]
  onOpen: (id: string) => void
}

export function RecipeList({ recipes, onOpen }: Props) {
  if (recipes.length === 0) {
    return (
      <section className="panel">
        <h1 className="page-title">Your recipes</h1>
        <p className="lede">Nothing here yet. Add one from the Add tab.</p>
      </section>
    )
  }

  return (
    <section className="panel">
      <h1 className="page-title">Your recipes</h1>
      <p className="lede">Tap one to cook from it.</p>
      <ul className="recipe-list">
        {recipes.map((recipe) => (
          <li key={recipe.id}>
            <button type="button" className="recipe-row" onClick={() => onOpen(recipe.id)}>
              <span className="recipe-row-title">{recipe.title}</span>
              <span className="recipe-row-meta">
                {recipe.ingredients.length} ingredients
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
