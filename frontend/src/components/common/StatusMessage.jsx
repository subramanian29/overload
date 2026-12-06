import PropTypes from 'prop-types'
import { Alert } from 'react-bootstrap'

const ALERT_VARIANTS = { error: 'danger', empty: 'secondary' }

export default function StatusMessage({ variant, children }) {
  return (
    <Alert variant={ALERT_VARIANTS[variant]} className="mt-3 text-center" role={variant === 'error' ? 'alert' : 'status'}>
      {children}
    </Alert>
  )
}

StatusMessage.propTypes = {
  variant: PropTypes.oneOf(['error', 'empty']).isRequired,
  children: PropTypes.node.isRequired,
}
