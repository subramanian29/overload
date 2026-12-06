import { formatMonthAndYear } from './dateUtils'

/** Returns [[monthLabel, workouts[]], ...] preserving the incoming (newest-first) order. */
export function groupWorkoutsByMonth(workouts) {
  const groups = new Map()
  workouts.forEach((workout) => {
    const monthLabel = formatMonthAndYear(workout.date)
    groups.set(monthLabel, [...(groups.get(monthLabel) ?? []), workout])
  })
  return [...groups]
}
