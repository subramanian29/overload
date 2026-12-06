import { Badge } from 'react-bootstrap'
import { WORKOUT_TYPES } from '../../constants/workoutTypes'

export default function HeatmapLegend() {
  return (
    <div className="d-flex flex-wrap gap-2 mt-3">
      {Object.entries(WORKOUT_TYPES).map(([type, { primaryColor }]) => (
        <Badge key={type} bg={null} className="text-dark" style={{ backgroundColor: primaryColor }}>
          {type}
        </Badge>
      ))}
    </div>
  )
}
