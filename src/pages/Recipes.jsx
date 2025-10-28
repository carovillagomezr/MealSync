import { useState } from 'react'
import { Search, Clock, Flame, DollarSign, Filter, Heart, ChefHat } from 'lucide-react'

const Recipes = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Pre-Workout', 'Post-Workout']

  const recipes = [
    {
      id: 1,
      name: 'Overnight Oats',
      category: 'Breakfast',
      image: '🥣',
      prepTime: '5 min',
      cookTime: '0 min',
      calories: 320,
      cost: '$',
      difficulty: 'Easy',
      protein: 12,
      tags: ['Quick', 'Make-Ahead', 'Budget-Friendly'],
      description: 'Creamy overnight oats with chia seeds, berries, and honey',
      ingredients: ['Rolled oats', 'Milk', 'Chia seeds', 'Berries', 'Honey'],
      isFavorite: true
    },
    {
      id: 2,
      name: 'Protein Smoothie Bowl',
      category: 'Breakfast',
      image: '🥤',
      prepTime: '5 min',
      cookTime: '0 min',
      calories: 380,
      cost: '$$',
      difficulty: 'Easy',
      protein: 25,
      tags: ['High Protein', 'Quick', 'Post-Workout'],
      description: 'Thick smoothie bowl topped with granola and fresh fruit',
      ingredients: ['Protein powder', 'Banana', 'Berries', 'Granola', 'Almond milk'],
      isFavorite: false
    },
    {
      id: 3,
      name: 'Chicken Burrito Bowl',
      category: 'Lunch',
      image: '🌯',
      prepTime: '10 min',
      cookTime: '15 min',
      calories: 520,
      cost: '$$',
      difficulty: 'Medium',
      protein: 42,
      tags: ['High Protein', 'Meal Prep', 'Balanced'],
      description: 'Mexican-inspired bowl with chicken, rice, beans, and veggies',
      ingredients: ['Chicken breast', 'Rice', 'Black beans', 'Peppers', 'Salsa'],
      isFavorite: true
    },
    {
      id: 4,
      name: 'Tuna Pasta Salad',
      category: 'Lunch',
      image: '🥗',
      prepTime: '10 min',
      cookTime: '10 min',
      calories: 450,
      cost: '$',
      difficulty: 'Easy',
      protein: 28,
      tags: ['Budget-Friendly', 'Quick', 'Make-Ahead'],
      description: 'Light pasta salad with tuna, vegetables, and Italian dressing',
      ingredients: ['Pasta', 'Canned tuna', 'Cherry tomatoes', 'Cucumber', 'Italian dressing'],
      isFavorite: false
    },
    {
      id: 5,
      name: 'Banana Protein Pancakes',
      category: 'Pre-Workout',
      image: '🥞',
      prepTime: '5 min',
      cookTime: '10 min',
      calories: 280,
      cost: '$',
      difficulty: 'Easy',
      protein: 18,
      tags: ['High Protein', 'Energy Boost', 'Quick'],
      description: 'Fluffy pancakes made with banana and protein powder',
      ingredients: ['Banana', 'Eggs', 'Protein powder', 'Oats'],
      isFavorite: false
    },
    {
      id: 6,
      name: 'Salmon & Veggies',
      category: 'Dinner',
      image: '🐟',
      prepTime: '10 min',
      cookTime: '20 min',
      calories: 580,
      cost: '$$$',
      difficulty: 'Medium',
      protein: 38,
      tags: ['Omega-3', 'Balanced', 'Healthy Fats'],
      description: 'Baked salmon with roasted vegetables and quinoa',
      ingredients: ['Salmon fillet', 'Broccoli', 'Sweet potato', 'Quinoa', 'Olive oil'],
      isFavorite: true
    },
    {
      id: 7,
      name: 'Energy Balls',
      category: 'Snacks',
      image: '⚽',
      prepTime: '10 min',
      cookTime: '0 min',
      calories: 150,
      cost: '$',
      difficulty: 'Easy',
      protein: 6,
      tags: ['No-Cook', 'Make-Ahead', 'Study Snack'],
      description: 'No-bake energy balls with oats, peanut butter, and chocolate chips',
      ingredients: ['Oats', 'Peanut butter', 'Honey', 'Chocolate chips'],
      isFavorite: false
    },
    {
      id: 8,
      name: 'Greek Yogurt Parfait',
      category: 'Snacks',
      image: '🍨',
      prepTime: '3 min',
      cookTime: '0 min',
      calories: 220,
      cost: '$',
      difficulty: 'Easy',
      protein: 15,
      tags: ['Quick', 'High Protein', 'No-Cook'],
      description: 'Layered parfait with Greek yogurt, granola, and berries',
      ingredients: ['Greek yogurt', 'Granola', 'Mixed berries', 'Honey'],
      isFavorite: false
    }
  ]

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Recipe Library</h1>
        <p className="text-gray-600">Quick, affordable, and student-friendly recipes</p>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <button className="btn-secondary flex items-center space-x-2">
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        {/* Categories */}
        <div className="flex items-center space-x-2 mt-4 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <div key={recipe.id} className="card hover:shadow-lg transition-all group">
            {/* Recipe Image/Icon */}
            <div className="relative mb-4">
              <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-green-100 rounded-lg flex items-center justify-center text-6xl">
                {recipe.image}
              </div>
              <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all">
                <Heart className={`w-5 h-5 ${recipe.isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
              </button>
              <div className="absolute bottom-3 left-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  recipe.difficulty === 'Easy' 
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {recipe.difficulty}
                </span>
              </div>
            </div>

            {/* Recipe Info */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-primary-600">{recipe.category}</span>
                <span className="text-sm text-gray-600">{recipe.cost}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{recipe.name}</h3>
              <p className="text-sm text-gray-600 line-clamp-2">{recipe.description}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="flex items-center space-x-1 text-xs text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{recipe.prepTime}</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-gray-600">
                <Flame className="w-4 h-4" />
                <span>{recipe.calories}</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-gray-600">
                <ChefHat className="w-4 h-4" />
                <span>{recipe.protein}g</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1 mb-4">
              {recipe.tags.slice(0, 2).map((tag, i) => (
                <span
                  key={i}
                  className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex space-x-2">
              <button className="flex-1 btn-secondary text-sm">View Recipe</button>
              <button className="flex-1 btn-primary text-sm">Add to Plan</button>
            </div>
          </div>
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="card text-center py-12">
          <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">No recipes found. Try a different search or category.</p>
        </div>
      )}
    </div>
  )
}

export default Recipes
