import { Athlete, Exercise, Workout, Coach, WorkoutProgram } from '../types';

export const mockCoaches: Coach[] = [
  {
    id: 'coach-1',
    name: 'Sarah Johnson',
    email: 'sarah@fitnesshub.com',
    specialization: 'Strength Training',
    athleteCount: 15
  }
];

export const mockAthletes: Athlete[] = [
  {
    id: 'athlete-1',
    name: 'Mike Thompson',
    email: 'mike.t@email.com',
    age: 28,
    weight: 185,
    height: 72,
    goals: 'Build muscle, increase strength',
    status: 'active',
    joinDate: '2024-01-15',
    lastWorkout: '2024-01-20',
    completedWorkouts: 24,
    totalWorkouts: 30
  },
  {
    id: 'athlete-2',
    name: 'Emma Davis',
    email: 'emma.d@email.com',
    age: 25,
    weight: 135,
    height: 65,
    goals: 'Weight loss, endurance',
    status: 'active',
    joinDate: '2024-01-10',
    lastWorkout: '2024-01-19',
    completedWorkouts: 18,
    totalWorkouts: 25
  },
  {
    id: 'athlete-3',
    name: 'James Wilson',
    email: 'james.w@email.com',
    age: 32,
    weight: 200,
    height: 74,
    goals: 'General fitness, flexibility',
    status: 'active',
    joinDate: '2024-01-05',
    lastWorkout: '2024-01-18',
    completedWorkouts: 32,
    totalWorkouts: 40
  },
  {
    id: 'athlete-4',
    name: 'Lisa Chen',
    email: 'lisa.c@email.com',
    age: 29,
    weight: 125,
    height: 63,
    goals: 'Strength training, toning',
    status: 'inactive',
    joinDate: '2023-12-20',
    lastWorkout: '2024-01-12',
    completedWorkouts: 15,
    totalWorkouts: 20
  }
];

export const mockExercises: Exercise[] = [
  {
    id: 'ex-1',
    name: 'Bench Press',
    category: 'Strength',
    muscleGroups: ['Chest', 'Triceps', 'Shoulders'],
    instructions: 'Lie on bench, lower bar to chest, press up to full extension'
  },
  {
    id: 'ex-2',
    name: 'Squat',
    category: 'Strength',
    muscleGroups: ['Quadriceps', 'Glutes', 'Hamstrings'],
    instructions: 'Stand with feet shoulder-width apart, lower hips back and down, return to standing'
  },
  {
    id: 'ex-3',
    name: 'Deadlift',
    category: 'Strength',
    muscleGroups: ['Hamstrings', 'Glutes', 'Back'],
    instructions: 'Bend at hips and knees, grip bar, lift to full standing position'
  },
  {
    id: 'ex-4',
    name: 'Pull-ups',
    category: 'Strength',
    muscleGroups: ['Back', 'Biceps'],
    instructions: 'Hang from bar, pull body up until chin clears bar'
  },
  {
    id: 'ex-5',
    name: 'Running',
    category: 'Cardio',
    muscleGroups: ['Legs', 'Core'],
    instructions: 'Maintain steady pace, focus on breathing and form'
  }
];

export const mockWorkouts: Workout[] = [
  {
    id: 'workout-1',
    name: 'Upper Body Strength',
    description: 'Focus on chest, shoulders, and arms',
    athleteId: 'athlete-1',
    coachId: 'coach-1',
    scheduledDate: '2024-01-21',
    duration: 60,
    status: 'pending',
    sets: [
      {
        id: 'set-1',
        exerciseId: 'ex-1',
        reps: 8,
        weight: 185,
        restTime: 120,
        completed: false
      },
      {
        id: 'set-2',
        exerciseId: 'ex-1',
        reps: 8,
        weight: 185,
        restTime: 120,
        completed: false
      },
      {
        id: 'set-3',
        exerciseId: 'ex-4',
        reps: 10,
        weight: 0,
        restTime: 90,
        completed: false
      }
    ],
    createdAt: '2024-01-18'
  },
  {
    id: 'workout-2',
    name: 'Lower Body Power',
    description: 'Squat and deadlift focused session',
    athleteId: 'athlete-1',
    coachId: 'coach-1',
    scheduledDate: '2024-01-19',
    duration: 75,
    status: 'completed',
    sets: [
      {
        id: 'set-4',
        exerciseId: 'ex-2',
        reps: 5,
        weight: 225,
        restTime: 180,
        completed: true
      },
      {
        id: 'set-5',
        exerciseId: 'ex-3',
        reps: 5,
        weight: 275,
        restTime: 180,
        completed: true
      }
    ],
    createdAt: '2024-01-16',
    completedAt: '2024-01-19'
  },
  {
    id: 'workout-3',
    name: 'Cardio & Core',
    description: 'Endurance and core strengthening',
    athleteId: 'athlete-2',
    coachId: 'coach-1',
    scheduledDate: '2024-01-21',
    duration: 45,
    status: 'pending',
    sets: [
      {
        id: 'set-6',
        exerciseId: 'ex-5',
        reps: 1,
        weight: 0,
        restTime: 0,
        completed: false,
        notes: '30 minutes steady state'
      }
    ],
    createdAt: '2024-01-18'
  }
];