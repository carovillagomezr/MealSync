import { User, Bell, Calendar, Target, Utensils, Shield, HelpCircle, LogOut } from 'lucide-react'

const Settings = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-6">
          <User className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-900">Profile</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input type="text" defaultValue="Alex Johnson" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input type="email" defaultValue="alex.johnson@university.edu" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">University</label>
            <input type="text" defaultValue="State University" className="input-field" />
          </div>
          <button className="btn-primary">Save Changes</button>
        </div>
      </div>

      {/* Nutrition Goals */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-6">
          <Target className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-900">Nutrition Goals</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Daily Calorie Target</label>
            <input type="number" defaultValue="2000" className="input-field" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Protein (g)</label>
              <input type="number" defaultValue="150" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Carbs (g)</label>
              <input type="number" defaultValue="250" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fats (g)</label>
              <input type="number" defaultValue="65" className="input-field" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Water Goal (glasses)</label>
            <input type="number" defaultValue="8" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fitness Goal</label>
            <select className="input-field">
              <option>Build Muscle</option>
              <option>Lose Weight</option>
              <option>Maintain Weight</option>
              <option>Improve Performance</option>
            </select>
          </div>
          <button className="btn-primary">Update Goals</button>
        </div>
      </div>

      {/* Meal Preferences */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-6">
          <Utensils className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-900">Meal Preferences</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Restrictions</label>
            <div className="space-y-2">
              {['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut Allergies'].map((option) => (
                <label key={option} className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                  <span className="text-sm text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Budget per Meal</label>
            <select className="input-field">
              <option>$ - Under $5</option>
              <option>$$ - $5-$10</option>
              <option>$$$ - $10-$15</option>
              <option>$$$$ - $15+</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cooking Time Preference</label>
            <select className="input-field">
              <option>Quick (Under 15 min)</option>
              <option>Moderate (15-30 min)</option>
              <option>Any</option>
            </select>
          </div>
        </div>
      </div>

      {/* Calendar Integration */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-6">
          <Calendar className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-900">Calendar Integration</h2>
        </div>
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Google Calendar</h3>
                  <p className="text-sm text-gray-600">Not connected</p>
                </div>
              </div>
              <button className="btn-primary text-sm">Connect</button>
            </div>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Campus Schedule</h3>
                  <p className="text-sm text-gray-600">Not connected</p>
                </div>
              </div>
              <button className="btn-secondary text-sm">Connect</button>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-6">
          <Bell className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
        </div>
        <div className="space-y-4">
          {[
            { label: 'Meal Reminders', description: 'Get notified before scheduled meals' },
            { label: 'Hydration Reminders', description: 'Regular reminders to drink water' },
            { label: 'Workout Meal Alerts', description: 'Pre and post-workout meal suggestions' },
            { label: 'Weekly Progress', description: 'Weekly summary of your nutrition' },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{item.label}</p>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Account Actions */}
      <div className="card">
        <div className="space-y-3">
          <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-900">Privacy & Security</span>
            </div>
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center space-x-3">
              <HelpCircle className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-900">Help & Support</span>
            </div>
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button className="w-full flex items-center justify-between p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
            <div className="flex items-center space-x-3">
              <LogOut className="w-5 h-5 text-red-600" />
              <span className="font-medium text-red-600">Log Out</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings
