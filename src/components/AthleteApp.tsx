import React, { useState } from 'react';
import { Athlete, Workout, Exercise } from '../types';
import { User, PlayCircle, Calendar, TrendingUp } from 'lucide-react';
import WorkoutTracker from './athlete/WorkoutTracker';
import AthleteProfile from './athlete/AthleteProfile';

interface AthleteAppProps {
  athlete: Athlete;
  workouts: Workout[];
  exercises: Exercise[];
  onWorkoutUpdate: (workout: Workout) => void;
}

export default function AthleteApp({ athlete, workouts, exercises, onWorkoutUpdate }: AthleteAppProps) {
  const [activeTab, setActiveTab] = useState<'workouts' | 'progress' | 'profile'>('workouts');
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);

  const athleteWorkouts = workouts.filter(w => w.athleteId === athlete.id);
  const upcomingWorkouts = athleteWorkouts.filter(w => 
    w.status === 'pending' || w.status === 'in-progress'
  ).sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime());
  
  const recentWorkouts = athleteWorkouts.filter(w => w.status === 'completed')
    .sort((a, b) => new Date(b.completedAt || b.scheduledDate).getTime() - new Date(a.completedAt || a.scheduledDate).getTime())
    .slice(0, 5);

  const tabs = [
    { id: 'workouts', label: 'Workouts', icon: PlayCircle },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  if (selectedWorkout) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <button
              onClick={() => setSelectedWorkout(null)}
              className="text-emerald-600 hover:text-emerald-700 font-medium"
            >
              ← Back to Workouts
            </button>
          </div>
          <WorkoutTracker
            workout={selectedWorkout}
            exercises={exercises}
            onWorkoutUpdate={(updatedWorkout) => {
              onWorkoutUpdate(updatedWorkout);
              setSelectedWorkout(updatedWorkout);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Athlete Dashboard</h1>
          <p className="text-gray-600">Welcome back, {athlete.name}</p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-emerald-500 text-emerald-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === 'workouts' && (
            <div className="space-y-6">
              {/* Today's Workout */}
              {upcomingWorkouts.length > 0 && (
                <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg shadow-sm p-6 text-white">
                  <h2 className="text-xl font-bold mb-2">Today's Workout</h2>
                  <div className="bg-white/10 rounded-lg p-4">
                    <h3 className="font-semibold mb-1">{upcomingWorkouts[0].name}</h3>
                    <p className="text-emerald-100 mb-3">{upcomingWorkouts[0].description}</p>
                    <button
                      onClick={() => setSelectedWorkout(upcomingWorkouts[0])}
                      className="bg-white text-emerald-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 flex items-center space-x-2"
                    >
                      <PlayCircle className="h-4 w-4" />
                      <span>Start Workout</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Upcoming Workouts */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Workouts</h2>
                <div className="space-y-3">
                  {upcomingWorkouts.slice(1).map((workout) => (
                    <div key={workout.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">{workout.name}</h3>
                        <p className="text-sm text-gray-500">{workout.description}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          Scheduled: {new Date(workout.scheduledDate).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => setSelectedWorkout(workout)}
                        className="text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        View
                      </button>
                    </div>
                  ))}
                  {upcomingWorkouts.length <= 1 && (
                    <p className="text-gray-500 text-center py-4">No upcoming workouts scheduled</p>
                  )}
                </div>
              </div>

              {/* Recent Workouts */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Workouts</h2>
                <div className="space-y-3">
                  {recentWorkouts.map((workout) => (
                    <div key={workout.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">{workout.name}</h3>
                        <p className="text-sm text-gray-500">{workout.description}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          Completed: {workout.completedAt ? new Date(workout.completedAt).toLocaleDateString() : 'N/A'}
                        </p>
                      </div>
                      <div className="text-emerald-600 font-medium">✓ Completed</div>
                    </div>
                  ))}
                  {recentWorkouts.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No completed workouts yet</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'progress' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Progress Tracking</h3>
              <p className="text-gray-500">Detailed progress analytics coming soon...</p>
            </div>
          )}

          {activeTab === 'profile' && (
            <AthleteProfile athlete={athlete} workouts={workouts} />
          )}
        </div>
      </div>
    </div>
  );
}