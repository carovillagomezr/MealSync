import { useState } from 'react'
import { Calendar, Clock, Dumbbell, BookOpen, Plus, ChevronLeft, ChevronRight } from 'lucide-react'
import { format, addDays, startOfWeek } from 'date-fns'

const Schedule = () => {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [weekStart, setWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }))

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  const scheduleItems = {
    '2024-10-28': [
      { time: '8:00 AM', title: 'Breakfast', type: 'meal', duration: '30m' },
      { time: '9:00 AM', title: 'Calculus II', type: 'class', duration: '1h 30m' },
      { time: '11:00 AM', title: 'Pre-workout Snack', type: 'meal', duration: '15m' },
      { time: '12:00 PM', title: 'Gym - Upper Body', type: 'workout', duration: '1h' },
      { time: '1:30 PM', title: 'Post-workout Lunch', type: 'meal', duration: '45m' },
      { time: '3:00 PM', title: 'Computer Science Lab', type: 'class', duration: '2h' },
      { time: '6:00 PM', title: 'Dinner', type: 'meal', duration: '45m' },
    ],
  }

  const todaySchedule = scheduleItems[format(selectedDate, 'yyyy-MM-dd')] || []

  const getTypeColor = (type) => {
    switch (type) {
      case 'meal': return 'bg-green-100 text-green-700 border-green-300'
      case 'workout': return 'bg-purple-100 text-purple-700 border-purple-300'
      case 'class': return 'bg-blue-100 text-blue-700 border-blue-300'
      default: return 'bg-gray-100 text-gray-700 border-gray-300'
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'workout': return <Dumbbell className="w-4 h-4" />
      case 'class': return <BookOpen className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Schedule</h1>
            <p className="text-gray-600 mt-1">Sync your meals with your daily activities</p>
          </div>
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Add Event</span>
          </button>
        </div>

        {/* Calendar Integration */}
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <Calendar className="w-6 h-6 text-blue-600" />
              <div>
                <h3 className="font-semibold text-blue-900">Calendar Integration</h3>
                <p className="text-sm text-blue-700">Connect your Google Calendar or campus schedule</p>
              </div>
            </div>
            <button className="btn-primary text-sm">Connect</button>
          </div>
        </div>
      </div>

      {/* Week View */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Week View</h2>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setWeekStart(addDays(weekStart, -7))}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-sm font-medium text-gray-700 min-w-[120px] text-center">
              {format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}
            </span>
            <button 
              onClick={() => setWeekStart(addDays(weekStart, 7))}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((day) => {
            const isToday = format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
            const isSelected = format(day, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
            const dayEvents = scheduleItems[format(day, 'yyyy-MM-dd')] || []
            
            return (
              <button
                key={day.toString()}
                onClick={() => setSelectedDate(day)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  isSelected
                    ? 'border-primary-500 bg-primary-50'
                    : isToday
                    ? 'border-primary-300 bg-white'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="text-xs text-gray-600 mb-1">{format(day, 'EEE')}</div>
                <div className={`text-lg font-bold ${
                  isSelected ? 'text-primary-700' : isToday ? 'text-primary-600' : 'text-gray-900'
                }`}>
                  {format(day, 'd')}
                </div>
                {dayEvents.length > 0 && (
                  <div className="mt-2 flex justify-center space-x-1">
                    {dayEvents.slice(0, 3).map((_, i) => (
                      <div key={i} className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                    ))}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Daily Schedule */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {format(selectedDate, 'EEEE, MMMM d, yyyy')}
          </h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">{todaySchedule.length} events</span>
          </div>
        </div>

        {todaySchedule.length > 0 ? (
          <div className="space-y-3">
            {todaySchedule.map((item, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-2 ${getTypeColor(item.type)} transition-all hover:shadow-md`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="mt-1">
                      {getTypeIcon(item.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm font-semibold">{item.time}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-white bg-opacity-50">
                          {item.duration}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-xs mt-1 capitalize">{item.type}</p>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No events scheduled for this day</p>
            <button className="btn-primary mt-4">Add Event</button>
          </div>
        )}
      </div>

      {/* Smart Meal Suggestions */}
      <div className="card bg-gradient-to-br from-primary-50 to-green-50 border-primary-200">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-2">Smart Meal Timing</h3>
            <p className="text-sm text-gray-700 mb-3">
              Based on your gym session at 12:00 PM, we recommend having a pre-workout snack 30-60 minutes before and a protein-rich meal within 2 hours after your workout.
            </p>
            <button className="btn-primary text-sm">Apply Suggestions</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Schedule
