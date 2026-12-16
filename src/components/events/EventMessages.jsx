import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Alert, Button, Form, ListGroup } from 'react-bootstrap'
import { addEventMessage } from '../../features/events/eventsSlice'

function EventMessages({ eventId }) {
  const user = useSelector((state) => state.auth.user)
  const messages = useSelector((state) => state.events.messages)
  const dispatch = useDispatch()
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  async function onSubmit(values) {
    setError('')
    try {
      await dispatch(addEventMessage({ event_id: eventId, message: values.message })).unwrap()
      reset()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <h2 className="h5 mb-3">Messages</h2>

      {messages.length === 0 && <p>Aucun message pour le moment.</p>}

      <ListGroup className="mb-4">
        {messages.map((msg) => (
          <ListGroup.Item key={msg.id}>
            <div className="d-flex justify-content-between">
              <strong>{msg.pseudo}</strong>
              <small className="text-muted">{new Date(msg.created_at).toLocaleString('fr-FR')}</small>
            </div>
            <p className="mb-0 mt-1">{msg.message}</p>
          </ListGroup.Item>
        ))}
      </ListGroup>

      {error && <Alert variant="danger">{error}</Alert>}

      {user ? (
        <Form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Form.Group className="mb-3">
            <Form.Label>Laisser un message</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              {...register('message', { required: 'Le message est obligatoire' })}
              isInvalid={!!errors.message}
            />
            <Form.Control.Feedback type="invalid">{errors.message?.message}</Form.Control.Feedback>
          </Form.Group>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Envoi...' : 'Envoyer'}
          </Button>
        </Form>
      ) : (
        <p><Link to="/login">Connecte-toi</Link> pour laisser un message.</p>
      )}
    </>
  )
}

export default EventMessages
