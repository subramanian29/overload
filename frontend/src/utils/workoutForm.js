import { DEFAULT_WORKOUT_TYPE } from '../constants/workoutTypes'
import { toIsoDate } from './dateUtils'

/*
 * Form state keeps reps/weight as strings (what inputs produce) and gives every
 * exercise and set a clientId so React keys stay stable while rows are added/removed.
 * clientIds are stripped again in formValuesToPayload.
 */
export const createEmptySet = (reps = '', weightKg = '') => ({
  clientId: crypto.randomUUID(),
  reps,
  weightKg,
})

export const createEmptyExercise = () => ({
  clientId: crypto.randomUUID(),
  name: '',
  sets: [createEmptySet()],
})

export const createEmptyWorkoutForm = () => ({
  date: toIsoDate(new Date()),
  type: DEFAULT_WORKOUT_TYPE,
  title: '',
  notes: '',
  exercises: [createEmptyExercise()],
})

export const workoutToFormValues = (workout) => ({
  id: workout.id,
  date: workout.date,
  type: workout.type,
  title: workout.title ?? '',
  notes: workout.notes ?? '',
  exercises: (workout.exercises ?? []).map((exercise) => ({
    clientId: crypto.randomUUID(),
    name: exercise.name,
    sets: (exercise.sets ?? []).map((set) => createEmptySet(String(set.reps), String(set.weightKg))),
  })),
})

export function formValuesToPayload(form) {
  const exercises = form.exercises
    .filter((exercise) => exercise.name.trim())
    .map((exercise) => ({
      name: exercise.name.trim(),
      sets: exercise.sets
        .filter((set) => set.reps !== '')
        .map((set) => ({ reps: Number(set.reps), weightKg: Number(set.weightKg) || 0 })),
    }))

  return {
    date: form.date,
    type: form.type,
    title: form.title.trim() || form.type,
    notes: form.notes,
    exercises,
  }
}
