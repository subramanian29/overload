import { useCallback, useEffect, useState } from 'react'
import { workoutApi } from '../api/workoutApi'

const LOAD_ERROR_MESSAGE = 'Cannot reach the API. Start the Spring Boot server on port 8080.'

/** Loads workouts and exposes save/delete. Save and delete throw so callers can show their own error. */
export function useWorkouts() {
  const [workouts, setWorkouts] = useState([])
  const [errorMessage, setErrorMessage] = useState('')

  const refresh = useCallback(async () => {
    try {
      setWorkouts(await workoutApi.fetchAll())
      setErrorMessage('')
    } catch {
      setErrorMessage(LOAD_ERROR_MESSAGE)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const saveWorkout = async (workout, existingId) => {
    if (existingId) {
      await workoutApi.update(existingId, workout)
    } else {
      await workoutApi.create(workout)
    }
    await refresh()
  }

  const deleteWorkout = async (id) => {
    await workoutApi.remove(id)
    await refresh()
  }

  return { workouts, errorMessage, saveWorkout, deleteWorkout }
}
