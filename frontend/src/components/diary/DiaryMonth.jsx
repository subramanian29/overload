import PropTypes from 'prop-types'
import { Col, Row } from 'react-bootstrap'
import { workoutShape } from '../../propTypes'
import WorkoutPoster from '../poster/WorkoutPoster'
import './DiaryMonth.css'

/** One month of the diary: a heading and a wall of workout posters. */
export default function DiaryMonth({ monthLabel, workouts, onSelectWorkout }) {
  return (
    <section>
      <div className="d-flex justify-content-between align-items-baseline border-bottom pb-2 mt-4 mb-3">
        <h2 className="h6 mb-0">{monthLabel}</h2>
        <small className="text-secondary">{workouts.length} sessions</small>
      </div>

      <Row as="ul" xs={2} sm={3} md={4} lg={6} className="g-3 list-unstyled mb-0">
        {workouts.map((workout) => (
          <Col as="li" key={workout.id}>
            <button className="diary-month__poster-button w-100 p-0 border-0 bg-transparent" onClick={() => onSelectWorkout(workout)}>
              <WorkoutPoster type={workout.type} title={workout.title} date={workout.date} />
            </button>
            <p className="small text-secondary mt-1 mb-0">{(workout.exercises ?? []).length} exercises</p>
          </Col>
        ))}
      </Row>
    </section>
  )
}

DiaryMonth.propTypes = {
  monthLabel: PropTypes.string.isRequired,
  workouts: PropTypes.arrayOf(workoutShape).isRequired,
  onSelectWorkout: PropTypes.func.isRequired,
}
