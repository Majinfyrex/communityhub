import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Alert, Button, Form, Modal } from 'react-bootstrap'
import { apiPost } from '../../services/api'

function SendMessageModal({ receiver, onClose }) {
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  async function onSubmit(values) {
    setError('')
    setSent(false)
    try {
      await apiPost('/messages/send.php', { receiver_id: receiver.id, message: values.message })
      setSent(true)
      reset()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Modal show onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>Message à {receiver.pseudo}</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Modal.Body>
          {sent && <Alert variant="success">Ton message a bien été envoyé.</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}

          <Form.Group>
            <Form.Label>Message</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              {...register('message', { required: 'Le message est obligatoire' })}
              isInvalid={!!errors.message}
            />
            <Form.Control.Feedback type="invalid">{errors.message?.message}</Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>Fermer</Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Envoi...' : 'Envoyer'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default SendMessageModal
