import PropTypes from 'prop-types'
import { Button, Card, Form, InputGroup } from 'react-bootstrap'
import { formExerciseShape } from '../../propTypes'
import SetRow from './SetRow'

export default function ExerciseCard({ exercise, onRename, onRemove, onAddSet, onUpdateSet, onRemoveSet }) {
  return (
    <Card>
      <Card.Body className="d-grid gap-2">
        <InputGroup>
          <Form.Control
            list="exercise-suggestions"
            placeholder="Exercise"
            aria-label="Exercise name"
            value={exercise.name}
            onChange={(event) => onRename(event.target.value)}
          />
          <Button variant="outline-secondary" aria-label="Remove exercise" onClick={onRemove}>✕</Button>
        </InputGroup>

        {exercise.sets.map((set, index) => (
          <SetRow
            key={set.clientId}
            setNumber={index + 1}
            set={set}
            onChange={(field, value) => onUpdateSet(set.clientId, field, value)}
            onRemove={() => onRemoveSet(set.clientId)}
          />
        ))}

        <Button variant="outline-secondary" size="sm" className="align-self-start" onClick={onAddSet}>Add set</Button>
      </Card.Body>
    </Card>
  )
}

ExerciseCard.propTypes = {
  exercise: formExerciseShape.isRequired,
  onRename: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
  onAddSet: PropTypes.func.isRequired,
  onUpdateSet: PropTypes.func.isRequired,
  onRemoveSet: PropTypes.func.isRequired,
}
