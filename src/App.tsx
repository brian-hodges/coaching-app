import React, { useState } from 'react';
import Navigation from './components/Navigation';
import CoachPortal from './components/CoachPortal';
import AthleteApp from './components/AthleteApp';
import { mockCoaches, mockAthletes, mockWorkouts, mockExercises } from './data/mockData';
import { Athlete, Workout } from './types';

function App() {
  const [currentView, setCurrentView] = useState<'coach' | 'athlete'>('coach');
  const [athletes, setAthletes] = useState(mockAthletes);
  const [workouts, setWorkouts] = useState(mockWorkouts);
  
  // For demo purposes, use first coach and athlete
  const currentCoach = mockCoaches[0];
  const currentAthlete = mockAthletes[0];

  const handleAthleteUpdate = (updatedAthlete: Athlete) => {
    setAthletes(prev => prev.map(athlete => 
      athlete.id === updatedAthlete.id ? updatedAthlete : athlete
    ));
  };

  const handleAthleteDelete = (athleteId: string) => {
    setAthletes(prev => prev.filter(athlete => athlete.id !== athleteId));
  };

  const handleWorkoutUpdate = (updatedWorkout: Workout) => {
    setWorkouts(prev => prev.map(workout => 
      workout.id === updatedWorkout.id ? updatedWorkout : workout
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        currentView={currentView}
        onViewChange={setCurrentView}
        currentUser={currentView === 'coach' ? currentCoach.name : currentAthlete.name}
      />
      
      {currentView === 'coach' ? (
        <CoachPortal
          coach={currentCoach}
          athletes={athletes}
          onAthleteUpdate={handleAthleteUpdate}
          onAthleteDelete={handleAthleteDelete}
        />
      ) : (
        <AthleteApp
          athlete={currentAthlete}
          workouts={workouts}
          exercises={mockExercises}
          onWorkoutUpdate={handleWorkoutUpdate}
        />
      )}
    </div>
  );
}

export default App;