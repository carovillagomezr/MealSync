import { useState } from 'react'
import { Calendar, Clock, Flame, TrendingUp, Sparkles, RefreshCw } from 'lucide-react'

const MealPlan = () => {
  const [selectedDay, setSelectedDay] = useState('Monday')
  
  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  
  const mealPlans = {
    Monday: [
      {
        type: 'Breakfast',
        time: '8:00 AM',
        name: 'Greek Yogurt Parfait',
        description: 'Greek yogurt with granola, berries, and honey',
        calories: 350,
        protein: 20,
        carbs: 45,
        fat: 8,
        prepTime: '5 min',
        tags: ['Quick', 'High Protein']
      },
      {
        type: 'Pre-Workout',
        time: '11:30 AM',
        name: 'Banana & Almond Butter',
        description: 'Banana slices with almond butter',
        calories: 200,
        protein: 6,
        carbs: 30,
        fat: 8,
        prepTime: '2 min',
        tags: ['Quick', 'Energy Boost']
      },
      {
        type: 'Lunch',
        time: '1:30 PM',
        name: 'Chicken & Quinoa Bowl',
        description: 'Grilled chicken with quinoa, roasted vegetables, and tahini dressing',
        calories: 520,
        protein: 42,
        carbs: 48,
        fat: 16,
        prepTime: '15 min',
        tags: ['High Protein', 'Post-Workout']
      },
      {
        type: 'Snack',
        time: '4:00 PM',
        name: 'Apple & Cheese',
        description: 'Apple slices with string cheese',
        calories: 180,
        protein: 8,
        carbs: 22,
        fat: 7,
        prepTime: '2 min',
        tags: ['Quick', 'Study Snack']
      },
      {
        type: 'Dinner',
        time: '7:00 PM',
        name: 'Salmon with Sweet Potato',
        description: 'Baked salmon with roasted sweet potato and broccoli',
        calories: 580,
        protein: 38,
        carbs: 52,
        fat: 22,
        prepTime: '25 min',
        tags: ['Omega-3', 'Balanced']
      }
    ]
  }

  const currentPlan = mealPlans[selectedDay] || mealPlans.Monday
  const totalCalories = currentPlan.reduce((sum, meal) => sum + meal.calories, 0)
  const totalProtein = currentPlan.reduce((sum, meal) => sum + meal.protein, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card bg-gradient-to-r from-primary-600 to-green-600 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Your Meal Plan</h1>
            <p className="text-primary-100">
              Personalized meals synced with your schedule and fitness goals
            </p>
          </div>
          <button className="btn-secondary bg-white text-primary-700 hover:bg-primary-50 flex items-center space-x-2">
            <RefreshCw className="w-4 h-4" />
            <span>Regenerate</span>
          </button>
        </div>
      </div>

      {/* Daily Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Flame className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Calories</p>
              <p className="text-2xl font-bold text-gray-900">{totalCalories}</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Protein</p>
              <p className="text-2xl font-bold text-gray-900">{totalProtein}g</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Meals Today</p>
              <p className="text-2xl font-bold text-gray-900">{currentPlan.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Week Selector */}
      <div className="card">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {weekDays.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedDay === day
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Meal Cards */}
      <div className="space-y-4">
        {currentPlan.map((meal, index) => (
          <div key={index} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm font-semibold text-primary-600">{meal.type}</span>
                  <span className="text-sm text-gray-500">•</span>
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{meal.time}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{meal.name}</h3>
                <p className="text-gray-600 mb-3">{meal.description}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {meal.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Nutrition Info */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Calories</p>
                    <p className="font-semibold text-gray-900">{meal.calories}</p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Protein</p>
                    <p className="font-semibold text-gray-900">{meal.protein}g</p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Carbs</p>
                    <p className="font-semibold text-gray-900">{meal.carbs}g</p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Fat</p>
                    <p className="font-semibold text-gray-900">{meal.fat}g</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Prep: {meal.prepTime}</span>
              </div>
              <div className="flex space-x-2">
                <button className="btn-secondary text-sm">View Recipe</button>
                <button className="btn-primary text-sm">Mark as Eaten</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Suggestion */}
      <div className="card bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-2">Smart Suggestion</h3>
            <p className="text-sm text-gray-700 mb-3">
              Since you have a gym session scheduled at 12:00 PM, we've optimized your pre-workout meal timing and added extra protein to your post-workout lunch. This will help maximize your workout performance and recovery.
            </p>
            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
              Learn more about meal timing →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MealPlan
