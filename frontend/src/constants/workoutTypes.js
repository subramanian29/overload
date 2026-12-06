/** Poster gradient colors per workout type. Add a type here and in posterIcons.jsx. */
export const WORKOUT_TYPES = {
  Push: { primaryColor: '#ff6b3d', secondaryColor: '#6b1d3a' },
  Pull: { primaryColor: '#3dd6c6', secondaryColor: '#123a66' },
  Legs: { primaryColor: '#ffc542', secondaryColor: '#7d3410' },
  Cardio: { primaryColor: '#ff4d6d', secondaryColor: '#44115a' },
  Core: { primaryColor: '#8be04e', secondaryColor: '#124a2a' },
  'Full Body': { primaryColor: '#6aa8ff', secondaryColor: '#28276e' },
  Mobility: { primaryColor: '#c9a6ff', secondaryColor: '#2b2652' },
}

export const WORKOUT_TYPE_NAMES = Object.keys(WORKOUT_TYPES)
export const DEFAULT_WORKOUT_TYPE = 'Push'

export function getWorkoutTypeColors(type) {
  return WORKOUT_TYPES[type] ?? WORKOUT_TYPES[DEFAULT_WORKOUT_TYPE]
}
