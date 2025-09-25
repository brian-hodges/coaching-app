import React from 'react';
import { Athlete, Workout } from '../../types';
import { User, Target, Calendar, TrendingUp, Award } from 'lucide-react';

interface AthleteProfileProps {
  athlete: Athlete;
  workouts: Workout[];
}

export default function AthleteProfile({ athlete, workouts }: AthleteProfileProps) {
  const athleteWorkouts = workouts.filter(w => w.athleteId === athlete.id);
  const completedWorkouts = athleteWorkouts.filter(w => w.status === 'completed');
  const completionRate = athleteWorkouts.length > 0 
    ? Math.round((completedWorkouts.length / athleteWorkouts.length) * 100)
    : 0;

  const recentWorkouts = athleteWorkouts
    .sort((a, b) => new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-6">
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center">
            <User className="h-12 w-12 text-emerald-600" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{athlete.name}</h1>
            <p className="text-gray-600">{athlete.email}</p>
            <div className="flex items-center space-x-4 mt-2">
              <span className="text-sm text-gray-500">Age: {athlete.age}</span>
              <span className="text-sm text-gray-500">Weight: {athlete.weight} lbs</span>
              <span className="text-sm text-gray-500">Height: {Math.floor(athlete.height / 12)}'{athlete.height % 12}"</span>
            </div>
          </div>
          <div className="text-right">
            <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
              athlete.status === 'active' 
                ? 'bg-emerald-100 text-emerald-800' 
                : 'bg-gray-100 text-gray-800'
            }`}>
              {athlete.status}
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Member since {new Date(athlete.joinDate).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Goals */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Target className="h-5 w-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Fitness Goals</h2>
        </div>
        <p className="text-gray-700">{athlete.goals}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Calendar className="h-6 w-6 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{athleteWorkouts.length}</div>
          <div className="text-sm text-gray-500">Total Workouts</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <TrendingUp className="h-6 w-6 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{completedWorkouts.length}</div>
          <div className="text-sm text-gray-500">Completed</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Award className="h-6 w-6 text-orange-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{completionRate}%</div>
          <div className="text-sm text-gray-500">Success Rate</div>
        </div>
      </div>

      {/* Recent Workouts */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Workouts</h2>
        <div className="space-y-3">
          {recentWorkouts.map((workout) => (
            <div key={workout.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <h3 className="font-medium text-gray-900">{workout.name}</h3>
                <p className="text-sm text-gray-500">{workout.description}</p>
              </div>
              <div className="text-right">
                <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                  workout.status === 'completed'
                    ? 'bg-emerald-100 text-emerald-800'
                    : workout.status === 'in-progress'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {workout.status}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(workout.scheduledDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}