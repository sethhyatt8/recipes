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
    createdAt: 1,
  },
  {
    id: 'blueberry-muffins',
    title: 'Blueberry Muffins',
    ingredients: [
      '2 cups white flour',
      '2 tsp baking powder',
      '1/2 tsp salt',
      '1/2 cup soft butter',
      '1 cup sugar',
      '2 eggs',
      '1/2 cup milk',
      '1 tsp vanilla',
      '2 1/2 cups blueberries',
      'Sugar for topping',
    ],
    instructions: [
      'On mixer low speed: cream butter and sugar, then add eggs one at a time.',
      'Sift dry ingredients and add alternately with milk and vanilla.',
      'Mash 1/2 cup blueberries and add. Fold in the remaining berries.',
      'Fill 12–15 lined muffin tins pretty full and sprinkle the tops with sugar.',
      'Bake for 30 minutes at 375°F.',
    ],
    createdAt: 2,
  },
]
