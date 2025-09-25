import React from 'react';
import { Users, TrendingUp, Calendar, Award } from 'lucide-react';

interface DashboardStats {
  totalAthletes: number;
  activeAthletes: number;
  totalWorkouts: number;
  completionRate: number;
}

interface CoachDashboardProps {
  stats: DashboardStats;
}

export default function CoachDashboard({ stats }: CoachDashboardProps) {
  const statCards = [
    {
      title: 'Total Athletes',
      value: stats.totalAthletes,
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%'
    },
    {
      title: 'Active Athletes',
      value: stats.activeAthletes,
      icon: TrendingUp,
      color: 'bg-emerald-500',
      change: '+5%'
    },
    {
      title: 'Total Workouts',
      value: stats.totalWorkouts,
      icon: Calendar,
      color: 'bg-orange-500',
      change: '+23%'
    },
    {
      title: 'Completion Rate',
      value: `${stats.completionRate}%`,
      icon: Award,
      color: 'bg-purple-500',
      change: '+2%'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className={`${stat.color} rounded-lg p-3 mr-4`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <div className="flex items-center">
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                  <span className="ml-2 text-sm font-medium text-emerald-600">{stat.change}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">Mike Thompson completed Upper Body Strength</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">New workout assigned to Emma Davis</p>
                <p className="text-xs text-gray-500">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">James Wilson updated his goals</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Workouts</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900">Lower Body Power</p>
                <p className="text-xs text-gray-500">Mike Thompson</p>
              </div>
              <p className="text-xs text-gray-500">Today, 3:00 PM</p>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900">Cardio & Core</p>
                <p className="text-xs text-gray-500">Emma Davis</p>
              </div>
              <p className="text-xs text-gray-500">Tomorrow, 10:00 AM</p>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900">Strength Training</p>
                <p className="text-xs text-gray-500">James Wilson</p>
              </div>
              <p className="text-xs text-gray-500">Tomorrow, 2:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}