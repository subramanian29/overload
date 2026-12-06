import PropTypes from 'prop-types'

export const setShape = PropTypes.shape({
  reps: PropTypes.number.isRequired,
  weightKg: PropTypes.number.isRequired,
})

export const workoutShape = PropTypes.shape({
  id: PropTypes.string,
  date: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  title: PropTypes.string,
  notes: PropTypes.string,
  exercises: PropTypes.arrayOf(
    PropTypes.shape({ name: PropTypes.string.isRequired, sets: PropTypes.arrayOf(setShape) }),
  ),
})

export const formSetShape = PropTypes.shape({
  clientId: PropTypes.string.isRequired,
  reps: PropTypes.string.isRequired,
  weightKg: PropTypes.string.isRequired,
})

export const formExerciseShape = PropTypes.shape({
  clientId: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  sets: PropTypes.arrayOf(formSetShape).isRequired,
})
