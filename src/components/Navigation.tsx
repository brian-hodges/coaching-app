import React from 'react';
import { Users, Activity, BarChart3 } from 'lucide-react';

interface NavigationProps {
  currentView: 'coach' | 'athlete';
  onViewChange: (view: 'coach' | 'athlete') => void;
  currentUser?: string;
}

export default function Navigation({ currentView, onViewChange, currentUser }: NavigationProps) {
  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Activity className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-xl font-bold text-gray-900">FitnessPro</h1>
          </div>
          
          <div className="flex space-x-1">
            <button
              onClick={() => onViewChange('coach')}
              className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
                currentView === 'coach'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BarChart3 className="h-4 w-4" />
              <span>Coach Portal</span>
            </button>
            <button
              onClick={() => onViewChange('athlete')}
              className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
                currentView === 'athlete'
                  ? 'bg-emerald-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Users className="h-4 w-4" />
              <span>Athlete App</span>
            </button>
          </div>
          
          {currentUser && (
            <div className="text-sm text-gray-600">
              Welcome, {currentUser}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}