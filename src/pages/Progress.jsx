import { TrendingUp, Calendar, Flame, Droplets, Target, Award, CheckCircle } from 'lucide-react'

const Progress = () => {
  const weeklyStats = [
    { day: 'Mon', calories: 1850, target: 2000, water: 8 },
    { day: 'Tue', calories: 2100, target: 2000, water: 7 },
    { day: 'Wed', calories: 1950, target: 2000, water: 8 },
    { day: 'Thu', calories: 2050, target: 2000, water: 6 },
    { day: 'Fri', calories: 1900, target: 2000, water: 7 },
    { day: 'Sat', calories: 2200, target: 2000, water: 5 },
    { day: 'Sun', calories: 1800, target: 2000, water: 8 },
  ]

  const achievements = [
    { 
      id: 1, 
      title: '7-Day Streak', 
      description: 'Logged meals for 7 days in a row',
      icon: '🔥',
      unlocked: true,
      date: 'Oct 21, 2024'
    },
    { 
      id: 2, 
      title: 'Hydration Hero', 
      description: 'Met water goal 5 days this week',
      icon: '💧',
      unlocked: true,
      date: 'Oct 25, 2024'
    },
    { 
      id: 3, 
      title: 'Protein Power', 
      description: 'Hit protein target 10 times',
      icon: '💪',
      unlocked: true,
      date: 'Oct 20, 2024'
    },
    { 
      id: 4, 
      title: 'Early Bird', 
      description: 'Ate breakfast before 9 AM for 5 days',
      icon: '🌅',
      unlocked: false,
      progress: '3/5'
    },
    { 
      id: 5, 
      title: 'Meal Prep Master', 
      description: 'Prepared meals in advance 3 times',
      icon: '🍱',
      unlocked: false,
      progress: '1/3'
    },
    { 
      id: 6, 
      title: 'Balanced Week', 
      description: 'Met all macro targets for 7 days',
      icon: '⚖️',
      unlocked: false,
      progress: '4/7'
    }
  ]

  const nutritionBreakdown = {
    protein: { current: 142, target: 150, percentage: 95 },
    carbs: { current: 210, target: 250, percentage: 84 },
    fats: { current: 58, target: 65, percentage: 89 },
  }

  const consistencyScore = 85

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Your Progress</h1>
            <p className="text-purple-100">
              Track your nutrition journey and celebrate your wins
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-1">{consistencyScore}%</div>
            <p className="text-sm text-purple-100">Consistency Score</p>
          </div>
        </div>
      </div>

      {/* Weekly Overview */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">This Week's Overview</h2>
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View Details
          </button>
        </div>

        {/* Calorie Chart */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Daily Calorie Intake</h3>
          <div className="flex items-end justify-between space-x-2 h-48">
            {weeklyStats.map((stat, index) => {
              const height = (stat.calories / stat.target) * 100
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex flex-col justify-end h-full">
                    <div 
                      className={`w-full rounded-t-lg transition-all ${
                        stat.calories > stat.target 
                          ? 'bg-orange-400' 
                          : stat.calories >= stat.target * 0.9 
                          ? 'bg-primary-500' 
                          : 'bg-gray-300'
                      }`}
                      style={{ height: `${Math.min(height, 100)}%` }}
                    />
                  </div>
                  <div className="mt-2 text-center">
                    <p className="text-xs font-medium text-gray-900">{stat.day}</p>
                    <p className="text-xs text-gray-500">{stat.calories}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex items-center justify-center space-x-4 mt-4 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-primary-500 rounded"></div>
              <span className="text-gray-600">On Target</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-orange-400 rounded"></div>
              <span className="text-gray-600">Over Target</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gray-300 rounded"></div>
              <span className="text-gray-600">Under Target</span>
            </div>
          </div>
        </div>

        {/* Water Intake */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Water Intake (Glasses)</h3>
          <div className="flex items-center justify-between space-x-2">
            {weeklyStats.map((stat, index) => (
              <div key={index} className="flex-1 text-center">
                <div className="flex flex-col space-y-1 mb-2">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 rounded-full ${
                        i < stat.water ? 'bg-blue-500' : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-600">{stat.day}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nutrition Breakdown */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Today's Nutrition</h2>
        <div className="space-y-4">
          {Object.entries(nutritionBreakdown).map(([key, data]) => (
            <div key={key}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 capitalize">{key}</span>
                <span className="text-sm text-gray-600">
                  {data.current}g / {data.target}g
                </span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    key === 'protein' ? 'bg-blue-500' :
                    key === 'carbs' ? 'bg-orange-500' :
                    'bg-purple-500'
                  }`}
                  style={{ width: `${Math.min(data.percentage, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-6">
          <Award className="w-6 h-6 text-yellow-500" />
          <h2 className="text-xl font-bold text-gray-900">Achievements</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-4 rounded-lg border-2 transition-all ${
                achievement.unlocked
                  ? 'border-yellow-300 bg-yellow-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`text-3xl ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{achievement.title}</h3>
                  <p className="text-xs text-gray-600 mb-2">{achievement.description}</p>
                  {achievement.unlocked ? (
                    <div className="flex items-center space-x-1 text-xs text-green-600">
                      <CheckCircle className="w-3 h-3" />
                      <span>Unlocked {achievement.date}</span>
                    </div>
                  ) : (
                    <div className="text-xs text-gray-500">
                      Progress: {achievement.progress}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Goals */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-6">
          <Target className="w-6 h-6 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-900">Current Goals</h2>
        </div>
        <div className="space-y-4">
          <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">Build Muscle</h3>
              <span className="text-sm text-primary-600 font-medium">Active</span>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              Increase protein intake and maintain consistent workout schedule
            </p>
            <div className="flex items-center space-x-2">
              <div className="flex-1 h-2 bg-primary-200 rounded-full overflow-hidden">
                <div className="h-full bg-primary-600 rounded-full" style={{ width: '65%' }} />
              </div>
              <span className="text-sm text-gray-600">65%</span>
            </div>
          </div>
          <button className="w-full btn-secondary flex items-center justify-center space-x-2">
            <Target className="w-5 h-5" />
            <span>Set New Goal</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Progress
