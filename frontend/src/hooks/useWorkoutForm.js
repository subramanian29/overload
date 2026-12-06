import { useState } from 'react'
import { createEmptyExercise, createEmptySet, createEmptyWorkoutForm, workoutToFormValues } from '../utils/workoutForm'

/** Owns the editor's form state and every immutable update on it. */
export function useWorkoutForm(initialWorkout) {
  const [form, setForm] = useState(() => (initialWorkout ? workoutToFormValues(initialWorkout) : createEmptyWorkoutForm()))

  const updateExercise = (exerciseId, update) =>
    setForm((current) => ({
      ...current,
      exercises: current.exercises.map((exercise) => (exercise.clientId === exerciseId ? update(exercise) : exercise)),
    }))

  return {
    form,
    setField: (field, value) => setForm((current) => ({ ...current, [field]: value })),

    addExercise: () => setForm((current) => ({ ...current, exercises: [...current.exercises, createEmptyExercise()] })),
    removeExercise: (exerciseId) =>
      setForm((current) => ({ ...current, exercises: current.exercises.filter((exercise) => exercise.clientId !== exerciseId) })),
    renameExercise: (exerciseId, name) => updateExercise(exerciseId, (exercise) => ({ ...exercise, name })),

    /** New sets copy the previous one, since lifters usually repeat weight and reps. */
    addSet: (exerciseId) =>
      updateExercise(exerciseId, (exercise) => {
        const lastSet = exercise.sets.at(-1)
        return { ...exercise, sets: [...exercise.sets, createEmptySet(lastSet?.reps, lastSet?.weightKg)] }
      }),
    removeSet: (exerciseId, setId) =>
      updateExercise(exerciseId, (exercise) => ({ ...exercise, sets: exercise.sets.filter((set) => set.clientId !== setId) })),
    updateSet: (exerciseId, setId, field, value) =>
      updateExercise(exerciseId, (exercise) => ({
        ...exercise,
        sets: exercise.sets.map((set) => (set.clientId === setId ? { ...set, [field]: value } : set)),
      })),
  }
}
