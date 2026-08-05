import type { Recipe } from './types'

export const seedRecipes: Recipe[] = [
  {
    id: 'sourdough-beignets',
    title: 'Sourdough Beignets',
    ingredients: [
      '227 g ripe sourdough starter',
      '361 g all purpose flour',
      '65 g granulated sugar',
      '178 g buttermilk (or whole milk + 1 tsp lemon juice)',
      '30 g unsalted butter',
      '1 tsp kosher salt',
      'Oil for frying',
      'Sugar for dusting (or filling of choice)',
    ],
    instructions: [
      'In a stand mixer with the dough hook, combine all measured ingredients.',
      'Knead on low speed for 5 minutes.',
      'Cover the dough and rest 4–6 hours at room temperature.',
      'After that, you can ferment up to 48 hours (refrigerate if holding longer).',
      'Fry at 350°F, flipping once, until golden. Dust with sugar or fill as desired.',
    ],
    createdAt: Date.now(),
  },
]
