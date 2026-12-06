import PropTypes from 'prop-types'
import { Button, Col, Form, Row } from 'react-bootstrap'
import { formSetShape } from '../../propTypes'

export default function SetRow({ setNumber, set, onChange, onRemove }) {
  return (
    <Row className="g-2 align-items-center">
      <Col xs={2} className="small text-secondary">Set {setNumber}</Col>
      <Col>
        <Form.Control
          size="sm"
          type="number"
          min="0"
          placeholder="reps"
          aria-label={`Reps for set ${setNumber}`}
          value={set.reps}
          onChange={(event) => onChange('reps', event.target.value)}
        />
      </Col>
      <Col>
        <Form.Control
          size="sm"
          type="number"
          min="0"
          step="0.5"
          placeholder="kg"
          aria-label={`Weight in kg for set ${setNumber}`}
          value={set.weightKg}
          onChange={(event) => onChange('weightKg', event.target.value)}
        />
      </Col>
      <Col xs="auto">
        <Button variant="outline-secondary" size="sm" aria-label={`Remove set ${setNumber}`} onClick={onRemove}>−</Button>
      </Col>
    </Row>
  )
}

SetRow.propTypes = {
  setNumber: PropTypes.number.isRequired,
  set: formSetShape.isRequired,
  onChange: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
}
