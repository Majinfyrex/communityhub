import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Col, Form, Row } from 'react-bootstrap'
import { apiPost } from '../services/api'
import { fetchCategories } from '../features/categories/categoriesSlice'

// l'input donne 2026-07-01T18:00 et l'api attend 2026-07-01 18:00:00
function formatDate(value) {
  return value.replace('T', ' ') + ':00'
}

function CreateEventPage() {
  const categories = useSelector((state) => state.categories.list)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { event_type: 'presentiel', price_type: 'gratuit' } })

  const isPaid = watch('price_type') === 'payant'

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  async function onSubmit(values) {
    setError('')
    try {
      await apiPost('/events/store.php', {
        ...values,
        event_category_id: Number(values.event_category_id),
        price: isPaid ? values.price : 0,
        start_date: formatDate(values.start_date),
        end_date: formatDate(values.end_date),
      })
      navigate('/dashboard', { state: { message: 'Ton événement a bien été créé.' } })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Card className="mx-auto" style={{ maxWidth: 700 }}>
      <Card.Body>
        <h1 className="h3 mb-4">Proposer un événement</h1>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Row>
            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Nom</Form.Label>
              <Form.Control
                {...register('name', { required: 'Le nom est obligatoire' })}
                isInvalid={!!errors.name}
              />
              <Form.Control.Feedback type="invalid">{errors.name?.message}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Catégorie</Form.Label>
              <Form.Select
                {...register('event_category_id', { required: 'La catégorie est obligatoire' })}
                isInvalid={!!errors.event_category_id}
              >
                <option value="">Choisir une catégorie</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </Form.Select>
              <Form.Control.Feedback type="invalid">{errors.event_category_id?.message}</Form.Control.Feedback>
            </Form.Group>
          </Row>

          <Row>
            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Type d'événement</Form.Label>
              <Form.Select {...register('event_type')}>
                <option value="presentiel">Présentiel</option>
                <option value="distanciel">Distanciel</option>
              </Form.Select>
            </Form.Group>

            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Nombre maximum de participants</Form.Label>
              <Form.Control
                type="number"
                {...register('max_participants', {
                  required: 'Le nombre de participants est obligatoire',
                  valueAsNumber: true,
                  min: { value: 1, message: 'Il faut au moins 1 participant' },
                })}
                isInvalid={!!errors.max_participants}
              />
              <Form.Control.Feedback type="invalid">{errors.max_participants?.message}</Form.Control.Feedback>
            </Form.Group>
          </Row>

          <Row>
            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Tarif</Form.Label>
              <Form.Select {...register('price_type')}>
                <option value="gratuit">Gratuit</option>
                <option value="payant">Payant</option>
              </Form.Select>
            </Form.Group>

            {/* le prix est demandé seulement si l'événement est payant */}
            {isPaid && (
              <Form.Group as={Col} md={6} className="mb-3">
                <Form.Label>Prix (€)</Form.Label>
                <Form.Control
                  type="number"
                  {...register('price', {
                    required: 'Le prix est obligatoire',
                    valueAsNumber: true,
                    min: { value: 1, message: 'Le prix doit être d\'au moins 1 €' },
                  })}
                  isInvalid={!!errors.price}
                />
                <Form.Control.Feedback type="invalid">{errors.price?.message}</Form.Control.Feedback>
              </Form.Group>
            )}
          </Row>

          <Row>
            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Date de début</Form.Label>
              <Form.Control
                type="datetime-local"
                {...register('start_date', { required: 'La date de début est obligatoire' })}
                isInvalid={!!errors.start_date}
              />
              <Form.Control.Feedback type="invalid">{errors.start_date?.message}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Date de fin</Form.Label>
              <Form.Control
                type="datetime-local"
                {...register('end_date', {
                  required: 'La date de fin est obligatoire',
                  // on compare seulement les jours, sans l'heure
                  validate: (value, formValues) =>
                    value.slice(0, 10) > formValues.start_date.slice(0, 10) ||
                    'La date de fin doit être au moins le lendemain du début',
                })}
                isInvalid={!!errors.end_date}
              />
              <Form.Control.Feedback type="invalid">{errors.end_date?.message}</Form.Control.Feedback>
            </Form.Group>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Image (URL, optionnel)</Form.Label>
            <Form.Control {...register('image')} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Introduction</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              {...register('introduction', { required: 'L\'introduction est obligatoire' })}
              isInvalid={!!errors.introduction}
            />
            <Form.Control.Feedback type="invalid">{errors.introduction?.message}</Form.Control.Feedback>
          </Form.Group>

          <Button type="submit" className="w-100" disabled={isSubmitting}>
            {isSubmitting ? 'Création...' : 'Créer l\'événement'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  )
}

export default CreateEventPage
