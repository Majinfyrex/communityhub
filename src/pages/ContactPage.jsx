import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Alert, Button, Card, Form } from 'react-bootstrap'

function ContactPage() {
  const [sent, setSent] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  // il n'y a pas d'endpoint pour le contact dans l'api, on affiche juste un message
  function onSubmit() {
    setSent(true)
    reset()
  }

  return (
    <Card className="mx-auto" style={{ maxWidth: 600 }}>
      <Card.Body>
        <h1 className="h3 mb-4">Nous contacter</h1>

        {sent && (
          <Alert variant="success" onClose={() => setSent(false)} dismissible>
            Merci, ton message a bien été envoyé !
          </Alert>
        )}

        <Form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Form.Group className="mb-3">
            <Form.Label>Nom et prénom</Form.Label>
            <Form.Control
              {...register('name', { required: 'Le nom et le prénom sont obligatoires' })}
              isInvalid={!!errors.name}
            />
            <Form.Control.Feedback type="invalid">{errors.name?.message}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Sujet</Form.Label>
            <Form.Control
              {...register('subject', { required: 'Le sujet est obligatoire' })}
              isInvalid={!!errors.subject}
            />
            <Form.Control.Feedback type="invalid">{errors.subject?.message}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Message</Form.Label>
            <Form.Control
              as="textarea"
              rows={5}
              {...register('message', {
                required: 'Le message est obligatoire',
                minLength: { value: 10, message: '10 caractères minimum' },
              })}
              isInvalid={!!errors.message}
            />
            <Form.Control.Feedback type="invalid">{errors.message?.message}</Form.Control.Feedback>
          </Form.Group>

          <Button type="submit">Envoyer</Button>
        </Form>
      </Card.Body>
    </Card>
  )
}

export default ContactPage
