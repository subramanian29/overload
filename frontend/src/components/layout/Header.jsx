import PropTypes from 'prop-types'
import { Button, Container, Navbar } from 'react-bootstrap'

export default function Header({ onLogWorkout }) {
  return (
    <Navbar sticky="top" bg="body-tertiary" className="border-bottom">
      <Container>
        <Navbar.Brand className="font-display fs-3">OVERLOAD</Navbar.Brand>
        <Button variant="success" onClick={onLogWorkout}>Log workout</Button>
      </Container>
    </Navbar>
  )
}

Header.propTypes = { onLogWorkout: PropTypes.func.isRequired }
