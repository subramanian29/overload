import PropTypes from 'prop-types'
import { DEFAULT_WORKOUT_TYPE } from '../../constants/workoutTypes'
import { formatDayAndMonth } from '../../utils/dateUtils'
import { POSTER_ICONS } from './posterIcons'
import './WorkoutPoster.css'

const MAX_TITLE_LENGTH = 22
const LONG_TITLE_LENGTH = 12

/** A film-poster style card for one workout: PNG artwork with the date, title and type on top. */
export default function WorkoutPoster({ type, title, date }) {
  const displayTitle = (title || type).slice(0, MAX_TITLE_LENGTH)
  const isLongTitle = displayTitle.length > LONG_TITLE_LENGTH
  const dayAndMonth = formatDayAndMonth(date)

  return (
    <div className="workout-poster" role="img" aria-label={`${type} workout, ${dayAndMonth}: ${displayTitle}`}>
      <img
        className="workout-poster__image"
        src={POSTER_ICONS[type] ?? POSTER_ICONS[DEFAULT_WORKOUT_TYPE]}
        alt=""
        draggable="false"
      />
      <span className="workout-poster__date">{dayAndMonth}</span>
      <div className="workout-poster__caption">
        <span className={`workout-poster__title${isLongTitle ? ' workout-poster__title--long' : ''}`}>{displayTitle}</span>
        <span className="workout-poster__type">{type}</span>
      </div>
    </div>
  )
}

WorkoutPoster.propTypes = {
  type: PropTypes.string.isRequired,
  title: PropTypes.string,
  date: PropTypes.string.isRequired,
}