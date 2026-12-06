import PropTypes from 'prop-types'
import { Modal as BootstrapModal } from 'react-bootstrap'

/** Thin wrapper over the Bootstrap modal (handles Escape, backdrop click and focus trapping). */
export default function Modal({ label, onClose, children }) {
  return (
    <BootstrapModal show onHide={onClose} size="lg" centered scrollable aria-label={label}>
      <BootstrapModal.Body>{children}</BootstrapModal.Body>
    </BootstrapModal>
  )
}

Modal.propTypes = {
  label: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
}
