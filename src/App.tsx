import { useEffect, useState } from 'react'
import type { Recipe } from './types'
import { loadRecipes, saveRecipes } from './storage'
import { RecipeList } from './components/RecipeList'
import { RecipeDetail } from './components/RecipeDetail'
import { AddRecipe } from './components/AddRecipe'
import './App.css'

type Tab = 'recipes' | 'add'
type View = { kind: 'list' } | { kind: 'detail'; id: string }

export default function App() {
  const [recipes, setRecipes] = useState<Recipe[]>(() => loadRecipes())
  const [tab, setTab] = useState<Tab>('recipes')
  const [view, setView] = useState<View>({ kind: 'list' })

  useEffect(() => {
    saveRecipes(recipes)
  }, [recipes])

  const active = view.kind === 'detail'
    ? recipes.find((r) => r.id === view.id)
    : undefined

  function addRecipe(input: Omit<Recipe, 'id' | 'createdAt'>) {
    const recipe: Recipe = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    }
    setRecipes((prev) => [recipe, ...prev])
    setTab('recipes')
    setView({ kind: 'detail', id: recipe.id })
  }

  function deleteRecipe(id: string) {
    setRecipes((prev) => prev.filter((r) => r.id !== id))
    setView({ kind: 'list' })
  }

  return (
    <div className="app">
      <div className="atmosphere" aria-hidden="true" />

      <header className="topbar">
        <p className="brand">Kitchen Notes</p>
      </header>

      <main className="main">
        {tab === 'recipes' && view.kind === 'list' && (
          <RecipeList
            recipes={recipes}
            onOpen={(id) => setView({ kind: 'detail', id })}
          />
        )}

        {tab === 'recipes' && view.kind === 'detail' && active && (
          <RecipeDetail
            recipe={active}
            onBack={() => setView({ kind: 'list' })}
            onDelete={() => deleteRecipe(active.id)}
          />
        )}

        {tab === 'recipes' && view.kind === 'detail' && !active && (
          <div className="empty">
            <p>That recipe is gone.</p>
            <button type="button" className="text-btn" onClick={() => setView({ kind: 'list' })}>
              Back to recipes
            </button>
          </div>
        )}

        {tab === 'add' && <AddRecipe onSave={addRecipe} />}
      </main>

      <nav className="tabs" aria-label="Main">
        <button
          type="button"
          className={tab === 'recipes' ? 'tab active' : 'tab'}
          onClick={() => {
            setTab('recipes')
            setView({ kind: 'list' })
          }}
        >
          Recipes
        </button>
        <button
          type="button"
          className={tab === 'add' ? 'tab active' : 'tab'}
          onClick={() => setTab('add')}
        >
          Add
        </button>
      </nav>
    </div>
  )
}
