export interface Athlete {
  id: string;
  name: string;
  email: string;
  age: number;
  weight: number;
  height: number;
  goals: string;
  status: 'active' | 'inactive';
  joinDate: string;
  lastWorkout?: string;
  completedWorkouts: number;
  totalWorkouts: number;
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  muscleGroups: string[];
  instructions: string;
}

export interface WorkoutSet {
  id: string;
  exerciseId: string;
  reps: number;
  weight: number;
  restTime: number;
  completed: boolean;
  notes?: string;
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  athleteId: string;
  coachId: string;
  scheduledDate: string;
  duration: number;
  status: 'pending' | 'in-progress' | 'completed' | 'skipped';
  sets: WorkoutSet[];
  createdAt: string;
  completedAt?: string;
}

export interface Coach {
  id: string;
  name: string;
  email: string;
  specialization: string;
  athleteCount: number;
}

export interface WorkoutProgram {
  id: string;
  name: string;
  description: string;
  coachId: string;
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  workouts: Workout[];
}