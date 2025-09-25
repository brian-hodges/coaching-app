import React, { useState } from 'react';
import { Workout, Exercise, WorkoutSet } from '../../types';
import { Play, Pause, Check, Clock, Weight, RotateCcw } from 'lucide-react';

interface WorkoutTrackerProps {
  workout: Workout;
  exercises: Exercise[];
  onWorkoutUpdate: (workout: Workout) => void;
}

export default function WorkoutTracker({ workout, exercises, onWorkoutUpdate }: WorkoutTrackerProps) {
  const [currentSetIndex, setCurrentSetIndex] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [restTimer, setRestTimer] = useState(0);
  const [workoutStarted, setWorkoutStarted] = useState(workout.status === 'in-progress');

  const currentSet = workout.sets[currentSetIndex];
  const currentExercise = exercises.find(ex => ex.id === currentSet?.exerciseId);
  const completedSets = workout.sets.filter(set => set.completed).length;
  const progressPercentage = (completedSets / workout.sets.length) * 100;

  const startWorkout = () => {
    setWorkoutStarted(true);
    const updatedWorkout = { ...workout, status: 'in-progress' as const };
    onWorkoutUpdate(updatedWorkout);
  };

  const completeSet = () => {
    const updatedSets = workout.sets.map((set, index) => 
      index === currentSetIndex ? { ...set, completed: true } : set
    );
    
    const updatedWorkout = { ...workout, sets: updatedSets };
    
    if (currentSetIndex < workout.sets.length - 1) {
      setCurrentSetIndex(currentSetIndex + 1);
      if (currentSet.restTime > 0) {
        setIsResting(true);
        setRestTimer(currentSet.restTime);
        const timer = setInterval(() => {
          setRestTimer(prev => {
            if (prev <= 1) {
              clearInterval(timer);
              setIsResting(false);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }
    } else {
      // Workout completed
      updatedWorkout.status = 'completed';
      updatedWorkout.completedAt = new Date().toISOString();
    }
    
    onWorkoutUpdate(updatedWorkout);
  };

  const updateSetValue = (field: 'reps' | 'weight', value: number) => {
    const updatedSets = workout.sets.map((set, index) => 
      index === currentSetIndex ? { ...set, [field]: value } : set
    );
    onWorkoutUpdate({ ...workout, sets: updatedSets });
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!workoutStarted) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{workout.name}</h2>
        <p className="text-gray-600 mb-6">{workout.description}</p>
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{workout.sets.length}</div>
            <div className="text-sm text-gray-500">Exercises</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-600">{workout.duration}</div>
            <div className="text-sm text-gray-500">Minutes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {workout.sets.reduce((acc, set) => acc + set.restTime, 0) / 60}
            </div>
            <div className="text-sm text-gray-500">Rest (min)</div>
          </div>
        </div>
        <button
          onClick={startWorkout}
          className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 flex items-center space-x-2 mx-auto"
        >
          <Play className="h-5 w-5" />
          <span>Start Workout</span>
        </button>
      </div>
    );
  }

  if (workout.status === 'completed') {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="h-8 w-8 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Workout Completed!</h2>
        <p className="text-gray-600 mb-6">Great job on completing {workout.name}</p>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">
            Completed on {workout.completedAt ? new Date(workout.completedAt).toLocaleDateString() : 'Today'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">{workout.name}</h2>
          <div className="text-sm text-gray-500">
            Set {currentSetIndex + 1} of {workout.sets.length}
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <div className="text-sm text-gray-600 mt-2">
          {completedSets} of {workout.sets.length} sets completed
        </div>
      </div>

      {/* Rest Timer */}
      {isResting && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 text-center">
          <Clock className="h-12 w-12 text-orange-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-orange-800 mb-2">Rest Time</h3>
          <div className="text-3xl font-bold text-orange-600 mb-4">
            {formatTime(restTimer)}
          </div>
          <button
            onClick={() => {
              setIsResting(false);
              setRestTimer(0);
            }}
            className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
          >
            Skip Rest
          </button>
        </div>
      )}

      {/* Current Exercise */}
      {currentSet && currentExercise && !isResting && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{currentExercise.name}</h3>
          <p className="text-gray-600 mb-4">{currentExercise.instructions}</p>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center">
              <label className="block text-sm font-medium text-gray-700 mb-2">Reps</label>
              <div className="flex items-center justify-center space-x-2">
                <button
                  onClick={() => updateSetValue('reps', Math.max(1, currentSet.reps - 1))}
                  className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                >
                  -
                </button>
                <input
                  type="number"
                  value={currentSet.reps}
                  onChange={(e) => updateSetValue('reps', parseInt(e.target.value) || 0)}
                  className="w-16 text-center text-2xl font-bold border-none bg-transparent"
                />
                <button
                  onClick={() => updateSetValue('reps', currentSet.reps + 1)}
                  className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                >
                  +
                </button>
              </div>
            </div>
            <div className="text-center">
              <label className="block text-sm font-medium text-gray-700 mb-2">Weight (lbs)</label>
              <div className="flex items-center justify-center space-x-2">
                <button
                  onClick={() => updateSetValue('weight', Math.max(0, currentSet.weight - 5))}
                  className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                >
                  -
                </button>
                <input
                  type="number"
                  value={currentSet.weight}
                  onChange={(e) => updateSetValue('weight', parseInt(e.target.value) || 0)}
                  className="w-16 text-center text-2xl font-bold border-none bg-transparent"
                />
                <button
                  onClick={() => updateSetValue('weight', currentSet.weight + 5)}
                  className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                >
                  +
                </button>
              </div>
            </div>
          </div>
          <button
            onClick={completeSet}
            className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 flex items-center justify-center space-x-2"
          >
            <Check className="h-5 w-5" />
            <span>Complete Set</span>
          </button>
        </div>
      )}

      {/* Exercise List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Workout Summary</h3>
        <div className="space-y-3">
          {workout.sets.map((set, index) => {
            const exercise = exercises.find(ex => ex.id === set.exerciseId);
            return (
              <div
                key={set.id}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  set.completed 
                    ? 'bg-emerald-50 border border-emerald-200' 
                    : index === currentSetIndex
                    ? 'bg-blue-50 border border-blue-200'
                    : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    set.completed
                      ? 'bg-emerald-600 text-white'
                      : index === currentSetIndex
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {set.completed ? <Check className="h-4 w-4" /> : index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{exercise?.name}</p>
                    <p className="text-sm text-gray-500">
                      {set.reps} reps {set.weight > 0 && `× ${set.weight} lbs`}
                    </p>
                  </div>
                </div>
                {index === currentSetIndex && !set.completed && (
                  <span className="text-blue-600 text-sm font-medium">Current</span>
                )}
                {set.completed && (
                  <Check className="h-5 w-5 text-emerald-600" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}