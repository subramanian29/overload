import { useState } from 'react'
import PropTypes from 'prop-types'
import { Button, Col, Form, Row } from 'react-bootstrap'
import { useWorkoutForm } from '../../hooks/useWorkoutForm'
import { formValuesToPayload } from '../../utils/workoutForm'
import { workoutShape } from '../../propTypes'
import Modal from '../common/Modal'
import StatusMessage from '../common/StatusMessage'
import WorkoutPoster from '../poster/WorkoutPoster'
import ExerciseList from './ExerciseList'
import WorkoutTypePicker from './WorkoutTypePicker'
import { toIsoDate } from '../../utils/dateUtils'

/** Modal form to log a new workout, or edit/delete an existing one (when initialWorkout is given). */
export default function WorkoutEditor({ initialWorkout, onSave, onDelete, onClose }) {
  const { form, setField, ...exerciseActions } = useWorkoutForm(initialWorkout)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const isEditing = Boolean(initialWorkout)
  const todayIso = toIsoDate(new Date())

  const runAction = async (action, failureMessage) => {
    setIsSubmitting(true)
    setErrorMessage('')
    try {
      await action()
    } catch {
      setErrorMessage(failureMessage)
      setIsSubmitting(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.date || form.date > todayIso) {
      setErrorMessage('Pick today or an earlier date.')
      return
    }
    runAction(() => onSave(formValuesToPayload(form)), 'Could not save the workout. Check that the API is running.')
  }

  const handleDelete = () => {
    if (!window.confirm('Delete this workout?')) return
    runAction(onDelete, 'Could not delete the workout. Check that the API is running.')
  }

  return (
    <Modal label={isEditing ? 'Edit workout' : 'Log workout'} onClose={onClose}>
      <Row>
        <Col md={3} className="d-none d-md-block">
          <div className="sticky-top">
            <WorkoutPoster type={form.type} title={form.title || form.type} date={form.date} />
          </div>
        </Col>

        <Col md={9}>
          <Form onSubmit={handleSubmit} className="d-grid gap-3">
            <Row className="g-2">
              <Col sm="auto">
                <Form.Group controlId="workout-date">
                  <Form.Label className="small text-secondary mb-1">Date</Form.Label>
                 <Form.Control
                  type="date"
                  required
                  max={todayIso}
                  value={form.date}
                  onChange={(event) => setField('date', event.target.value)}
                />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group controlId="workout-title">
                  <Form.Label className="small text-secondary mb-1">Title</Form.Label>
                  <Form.Control placeholder={`${form.type} day`} value={form.title} onChange={(event) => setField('title', event.target.value)} />
                </Form.Group>
              </Col>
            </Row>

            <WorkoutTypePicker selectedType={form.type} onSelect={(type) => setField('type', type)} />
            <ExerciseList exercises={form.exercises} actions={exerciseActions} />

            <Form.Group controlId="workout-notes">
              <Form.Label className="small text-secondary mb-1">Notes</Form.Label>
              <Form.Control as="textarea" rows={2} placeholder="How did it feel?" value={form.notes} onChange={(event) => setField('notes', event.target.value)} />
            </Form.Group>

            {errorMessage && <StatusMessage variant="error">{errorMessage}</StatusMessage>}

            <div className="d-flex align-items-center gap-2">
              {isEditing && <Button variant="outline-danger" disabled={isSubmitting} onClick={handleDelete}>Delete</Button>}
              <div className="ms-auto d-flex gap-2">
                <Button variant="outline-secondary" onClick={onClose}>Cancel</Button>
                <Button type="submit" variant="success" disabled={isSubmitting}>{isEditing ? 'Save changes' : 'Log workout'}</Button>
              </div>
            </div>
          </Form>
        </Col>
      </Row>
    </Modal>
  )
}

WorkoutEditor.propTypes = {
  initialWorkout: workoutShape,
  onSave: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
}
