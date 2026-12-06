import PropTypes from 'prop-types'
import { Button } from 'react-bootstrap'
import { WORKOUT_TYPE_NAMES, getWorkoutTypeColors } from '../../constants/workoutTypes'

export default function WorkoutTypePicker({ selectedType, onSelect }) {
  return (
    <div className="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Workout type">
      {WORKOUT_TYPE_NAMES.map((type) => {
        const isSelected = type === selectedType
        const { primaryColor } = getWorkoutTypeColors(type)
        return (
          <Button
            key={type}
            size="sm"
            role="radio"
            aria-checked={isSelected}
            variant={isSelected ? 'light' : 'outline-secondary'}
            style={isSelected ? { backgroundColor: primaryColor, borderColor: primaryColor, color: '#101418' } : undefined}
            onClick={() => onSelect(type)}
          >
            {type}
          </Button>
        )
      })}
    </div>
  )
}

WorkoutTypePicker.propTypes = {
  selectedType: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
}
