import React, { useState } from 'react';
import { Athlete, Coach } from '../types';
import { BarChart3, Users, Calendar, Settings } from 'lucide-react';
import CoachDashboard from './coach/CoachDashboard';
import AthleteSpreadsheet from './coach/AthleteSpreadsheet';

interface CoachPortalProps {
  coach: Coach;
  athletes: Athlete[];
  onAthleteUpdate: (athlete: Athlete) => void;
  onAthleteDelete: (id: string) => void;
}

export default function CoachPortal({ coach, athletes, onAthleteUpdate, onAthleteDelete }: CoachPortalProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'athletes' | 'programs' | 'settings'>('dashboard');

  const stats = {
    totalAthletes: athletes.length,
    activeAthletes: athletes.filter(a => a.status === 'active').length,
    totalWorkouts: athletes.reduce((acc, athlete) => acc + athlete.totalWorkouts, 0),
    completionRate: Math.round(
      (athletes.reduce((acc, athlete) => acc + athlete.completedWorkouts, 0) /
       athletes.reduce((acc, athlete) => acc + athlete.totalWorkouts, 0)) * 100
    ) || 0
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'athletes', label: 'Athletes', icon: Users },
    { id: 'programs', label: 'Programs', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Coach Portal</h1>
          <p className="text-gray-600">Welcome back, {coach.name}</p>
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
                      ? 'border-blue-500 text-blue-600'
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
          {activeTab === 'dashboard' && <CoachDashboard stats={stats} />}
          
          {activeTab === 'athletes' && (
            <AthleteSpreadsheet
              athletes={athletes}
              onAthleteUpdate={onAthleteUpdate}
              onAthleteDelete={onAthleteDelete}
            />
          )}
          
          {activeTab === 'programs' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Workout Programs</h3>
              <p className="text-gray-500">Program management coming soon...</p>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Settings</h3>
              <p className="text-gray-500">Settings panel coming soon...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}