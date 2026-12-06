import { useMemo } from 'react'
import PropTypes from 'prop-types'
import { Card } from 'react-bootstrap'
import { getWorkoutTypeColors } from '../../constants/workoutTypes'
import { addDays, getWeekStart, toIsoDate } from '../../utils/dateUtils'
import { workoutShape } from '../../propTypes'
import HeatmapLegend from './HeatmapLegend'
import './ActivityHeatmap.css'

const WEEKS_SHOWN = 53

function buildVisibleDays(today) {
  const firstDay = addDays(getWeekStart(today), -(WEEKS_SHOWN - 1) * 7)
  return Array.from({ length: WEEKS_SHOWN * 7 }, (_, index) => addDays(firstDay, index))
}

/** A year of gym days, one square per day, colored by workout type. */
export default function ActivityHeatmap({ workouts, onSelectWorkout }) {
  const workoutsByDate = useMemo(
    () => Object.fromEntries(workouts.map((workout) => [workout.date, workout])),
    [workouts],
  )
  const todayIso = toIsoDate(new Date())
  const days = useMemo(() => buildVisibleDays(new Date()), [])

  return (
    <Card body className="bg-body-tertiary overflow-x-auto mb-2">
      <div className="activity-heatmap__grid">
        {days.map((day) => {
          const isoDate = toIsoDate(day)
          const workout = workoutsByDate[isoDate]

          if (isoDate > todayIso) return <span key={isoDate} className="activity-heatmap__cell activity-heatmap__cell--future" />
          if (!workout) return <span key={isoDate} className="activity-heatmap__cell" title={isoDate} />

          return (
            <button
              key={isoDate}
              className="activity-heatmap__cell activity-heatmap__cell--active"
              style={{ background: getWorkoutTypeColors(workout.type).primaryColor }}
              title={`${isoDate}: ${workout.title || workout.type}`}
              aria-label={`Open ${workout.type} workout from ${isoDate}`}
              onClick={() => onSelectWorkout(workout)}
            />
          )
        })}
      </div>
      <HeatmapLegend />
    </Card>
  )
}

ActivityHeatmap.propTypes = {
  workouts: PropTypes.arrayOf(workoutShape).isRequired,
  onSelectWorkout: PropTypes.func.isRequired,
}
