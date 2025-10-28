import { Calendar, Flame, Droplets, TrendingUp, Clock, Dumbbell, BookOpen } from 'lucide-react'

const Dashboard = () => {
  const todaysMeals = [
    { 
      time: '8:00 AM', 
      type: 'Breakfast', 
      meal: 'Oatmeal with Berries & Almonds',
      calories: 350,
      status: 'completed'
    },
    { 
      time: '12:30 PM', 
      type: 'Pre-Workout', 
      meal: 'Banana & Peanut Butter Toast',
      calories: 280,
      status: 'upcoming',
      note: 'Gym at 1:00 PM'
    },
    { 
      time: '2:00 PM', 
      type: 'Lunch', 
      meal: 'Grilled Chicken Salad Bowl',
      calories: 450,
      status: 'upcoming'
    },
    { 
      time: '6:30 PM', 
      type: 'Dinner', 
      meal: 'Salmon with Quinoa & Veggies',
      calories: 520,
      status: 'upcoming'
    },
  ]

  const nutritionStats = [
    { label: 'Calories', value: '350', target: '2000', unit: 'kcal', icon: Flame, color: 'orange' },
    { label: 'Protein', value: '15', target: '150', unit: 'g', icon: TrendingUp, color: 'blue' },
    { label: 'Water', value: '4', target: '8', unit: 'glasses', icon: Droplets, color: 'cyan' },
  ]

  const upcomingEvents = [
    { time: '10:00 AM', title: 'Chemistry Lab', type: 'class', duration: '2h' },
    { time: '1:00 PM', title: 'Gym Session', type: 'workout', duration: '1h' },
    { time: '3:00 PM', title: 'Study Group', type: 'class', duration: '1.5h' },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="card bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Alex! 👋</h1>
        <p className="text-primary-100">
          You have 3 meals planned today and 1 workout session. Let's make it a great day!
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {nutritionStats.map((stat) => {
          const Icon = stat.icon
          const percentage = (parseInt(stat.value) / parseInt(stat.target)) * 100
          
          return (
            <div key={stat.label} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}<span className="text-sm text-gray-500">/{stat.target}</span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-${stat.color}-600 rounded-full transition-all duration-500`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">{stat.unit} consumed today</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Meals */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Today's Meal Plan</h2>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {todaysMeals.map((meal, index) => (
              <div 
                key={index}
                className={`p-4 rounded-lg border-2 transition-all ${
                  meal.status === 'completed' 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-200 bg-white hover:border-primary-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-medium text-gray-600">{meal.time}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        meal.type.includes('Workout') 
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {meal.type}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{meal.meal}</h3>
                    <p className="text-sm text-gray-600">{meal.calories} calories</p>
                    {meal.note && (
                      <div className="mt-2 flex items-center space-x-1 text-sm text-purple-600">
                        <Dumbbell className="w-4 h-4" />
                        <span>{meal.note}</span>
                      </div>
                    )}
                  </div>
                  {meal.status === 'completed' ? (
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  ) : (
                    <button className="btn-secondary text-sm">Log</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Schedule */}
        <div className="card">
          <div className="flex items-center space-x-2 mb-6">
            <Calendar className="w-5 h-5 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-900">Today's Schedule</h2>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center space-x-2 mb-1">
                  {event.type === 'workout' ? (
                    <Dumbbell className="w-4 h-4 text-purple-600" />
                  ) : (
                    <BookOpen className="w-4 h-4 text-blue-600" />
                  )}
                  <span className="text-sm font-medium text-gray-900">{event.time}</span>
                </div>
                <h4 className="font-semibold text-gray-900">{event.title}</h4>
                <p className="text-xs text-gray-500">{event.duration}</p>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 btn-secondary">
            Sync Calendar
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button className="card hover:shadow-md transition-shadow text-center">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Droplets className="w-6 h-6 text-primary-600" />
          </div>
          <p className="font-medium text-gray-900">Log Water</p>
        </button>
        <button className="card hover:shadow-md transition-shadow text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Flame className="w-6 h-6 text-orange-600" />
          </div>
          <p className="font-medium text-gray-900">Log Meal</p>
        </button>
        <button className="card hover:shadow-md transition-shadow text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Dumbbell className="w-6 h-6 text-purple-600" />
          </div>
          <p className="font-medium text-gray-900">Log Workout</p>
        </button>
        <button className="card hover:shadow-md transition-shadow text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <BookOpen className="w-6 h-6 text-blue-600" />
          </div>
          <p className="font-medium text-gray-900">Find Recipe</p>
        </button>
      </div>
    </div>
  )
}

export default Dashboard
