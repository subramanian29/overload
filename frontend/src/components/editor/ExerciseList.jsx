import PropTypes from 'prop-types'
import { Button } from 'react-bootstrap'
import { EXERCISE_SUGGESTIONS } from '../../constants/exerciseSuggestions'
import { formExerciseShape } from '../../propTypes'
import ExerciseCard from './ExerciseCard'

export default function ExerciseList({ exercises, actions }) {
  return (
    <div className="d-grid gap-2">
      <datalist id="exercise-suggestions">
        {EXERCISE_SUGGESTIONS.map((name) => <option key={name} value={name} />)}
      </datalist>

      {exercises.map((exercise) => (
        <ExerciseCard
          key={exercise.clientId}
          exercise={exercise}
          onRename={(name) => actions.renameExercise(exercise.clientId, name)}
          onRemove={() => actions.removeExercise(exercise.clientId)}
          onAddSet={() => actions.addSet(exercise.clientId)}
          onUpdateSet={(setId, field, value) => actions.updateSet(exercise.clientId, setId, field, value)}
          onRemoveSet={(setId) => actions.removeSet(exercise.clientId, setId)}
        />
      ))}

      <Button variant="outline-secondary" onClick={actions.addExercise}>Add exercise</Button>
    </div>
  )
}

ExerciseList.propTypes = {
  exercises: PropTypes.arrayOf(formExerciseShape).isRequired,
  actions: PropTypes.shape({
    addExercise: PropTypes.func.isRequired,
    removeExercise: PropTypes.func.isRequired,
    renameExercise: PropTypes.func.isRequired,
    addSet: PropTypes.func.isRequired,
    removeSet: PropTypes.func.isRequired,
    updateSet: PropTypes.func.isRequired,
  }).isRequired,
}
