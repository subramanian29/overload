import { useMemo, useState } from 'react'
import { Container } from 'react-bootstrap'
import { useWorkouts } from './hooks/useWorkouts'
import { groupWorkoutsByMonth } from './utils/workoutGrouping'
import StatusMessage from './components/common/StatusMessage'
import DiaryMonth from './components/diary/DiaryMonth'
import WorkoutEditor from './components/editor/WorkoutEditor'
import ActivityHeatmap from './components/heatmap/ActivityHeatmap'
import Header from './components/layout/Header'

export default function App() {
  const { workouts, errorMessage, saveWorkout, deleteWorkout } = useWorkouts()
  const workoutsByMonth = useMemo(() => groupWorkoutsByMonth(workouts), [workouts])

  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [workoutBeingEdited, setWorkoutBeingEdited] = useState(null)

  const openEditor = (workout = null) => {
    setWorkoutBeingEdited(workout)
    setIsEditorOpen(true)
  }
  const closeEditor = () => {
    setIsEditorOpen(false)
    setWorkoutBeingEdited(null)
  }

  const handleSave = async (workout) => {
    await saveWorkout(workout, workoutBeingEdited?.id)
    closeEditor()
  }
  const handleDelete = async () => {
    await deleteWorkout(workoutBeingEdited.id)
    closeEditor()
  }

  return (
    <>
      <Header onLogWorkout={() => openEditor()} />
      <Container as="main" className="py-4 pb-5">
        {errorMessage && <StatusMessage variant="error">{errorMessage}</StatusMessage>}
        <ActivityHeatmap workouts={workouts} onSelectWorkout={openEditor} />

        {!errorMessage && workouts.length === 0 && (
          <StatusMessage variant="empty">
            Nothing logged yet. Log today’s session and your first poster goes on the wall.
          </StatusMessage>
        )}

        {workoutsByMonth.map(([monthLabel, monthWorkouts]) => (
          <DiaryMonth key={monthLabel} monthLabel={monthLabel} workouts={monthWorkouts} onSelectWorkout={openEditor} />
        ))}
      </Container>

      {isEditorOpen && (
        <WorkoutEditor
          initialWorkout={workoutBeingEdited}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={closeEditor}
        />
      )}
    </>
  )
}
