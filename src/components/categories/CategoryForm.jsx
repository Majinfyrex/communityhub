import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { Alert, Button, Card, Form } from 'react-bootstrap'
import { addCategory } from '../../features/categories/categoriesSlice'

function CategoryForm() {
  const dispatch = useDispatch()
  const [formError, setFormError] = useState('')
  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  async function onSubmit(values) {
    setFormError('')
    setSuccess(false)
    try {
      await dispatch(addCategory(values)).unwrap()
      reset()
      setSuccess(true)
    } catch (err) {
      setFormError(err.message)
    }
  }

  return (
    <Card>
      <Card.Body>
        <Card.Title className="mb-3">Ajouter une catégorie</Card.Title>

        {success && <Alert variant="success">La catégorie a bien été ajoutée.</Alert>}
        {formError && <Alert variant="danger">{formError}</Alert>}

        <Form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Form.Group className="mb-3">
            <Form.Label>Nom</Form.Label>
            <Form.Control
              {...register('name', { required: 'Le nom est obligatoire' })}
              isInvalid={!!errors.name}
            />
            <Form.Control.Feedback type="invalid">{errors.name?.message}</Form.Control.Feedback>
          </Form.Group>

          <Button type="submit" className="w-100" disabled={isSubmitting}>
            {isSubmitting ? 'Ajout...' : 'Ajouter'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  )
}

export default CategoryForm
