import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Col, Form, Row } from 'react-bootstrap'
import { registerUser } from '../features/auth/authSlice'

function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { user_status_id: '1' } })

  async function onSubmit(values) {
    setError('')
    try {
      // le select renvoie une chaine, l'api attend un nombre
      await dispatch(registerUser({ ...values, user_status_id: Number(values.user_status_id) })).unwrap()
      navigate('/login', {
        state: { message: 'Ton compte a bien été créé, un mail de confirmation t\'a été envoyé. Tu peux te connecter.' },
      })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Card className="mx-auto" style={{ maxWidth: 700 }}>
      <Card.Body>
        <h1 className="h3 mb-4">Inscription</h1>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Row>
            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Pseudo</Form.Label>
              <Form.Control
                {...register('pseudo', { required: 'Le pseudo est obligatoire' })}
                isInvalid={!!errors.pseudo}
              />
              <Form.Control.Feedback type="invalid">{errors.pseudo?.message}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                {...register('email', {
                  required: 'L\'email est obligatoire',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'L\'email n\'est pas valide' },
                })}
                isInvalid={!!errors.email}
              />
              <Form.Control.Feedback type="invalid">{errors.email?.message}</Form.Control.Feedback>
            </Form.Group>
          </Row>

          <Row>
            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Mot de passe</Form.Label>
              <Form.Control
                type="password"
                {...register('password', {
                  required: 'Le mot de passe est obligatoire',
                  minLength: { value: 8, message: '8 caractères minimum' },
                })}
                isInvalid={!!errors.password}
              />
              <Form.Control.Feedback type="invalid">{errors.password?.message}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Avatar (url de l'image)</Form.Label>
              <Form.Control
                {...register('avatar', { required: 'L\'avatar est obligatoire' })}
                isInvalid={!!errors.avatar}
              />
              <Form.Control.Feedback type="invalid">{errors.avatar?.message}</Form.Control.Feedback>
            </Form.Group>
          </Row>

          <Row>
            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Nom</Form.Label>
              <Form.Control
                {...register('lastname', { required: 'Le nom est obligatoire' })}
                isInvalid={!!errors.lastname}
              />
              <Form.Control.Feedback type="invalid">{errors.lastname?.message}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Prénom</Form.Label>
              <Form.Control
                {...register('firstname', { required: 'Le prénom est obligatoire' })}
                isInvalid={!!errors.firstname}
              />
              <Form.Control.Feedback type="invalid">{errors.firstname?.message}</Form.Control.Feedback>
            </Form.Group>
          </Row>

          <Row>
            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Date de naissance</Form.Label>
              <Form.Control
                type="date"
                {...register('birthdate', { required: 'La date de naissance est obligatoire' })}
                isInvalid={!!errors.birthdate}
              />
              <Form.Control.Feedback type="invalid">{errors.birthdate?.message}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group as={Col} md={6} className="mb-3">
              <Form.Label>Téléphone (optionnel)</Form.Label>
              <Form.Control
                {...register('phone', {
                  pattern: { value: /^0\d{9}$/, message: 'Le numéro doit faire 10 chiffres' },
                })}
                isInvalid={!!errors.phone}
              />
              <Form.Control.Feedback type="invalid">{errors.phone?.message}</Form.Control.Feedback>
            </Form.Group>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Adresse</Form.Label>
            <Form.Control
              {...register('address', { required: 'L\'adresse est obligatoire' })}
              isInvalid={!!errors.address}
            />
            <Form.Control.Feedback type="invalid">{errors.address?.message}</Form.Control.Feedback>
          </Form.Group>

          <Row>
            <Form.Group as={Col} md={4} className="mb-3">
              <Form.Label>Code postal</Form.Label>
              <Form.Control
                {...register('postal_code', {
                  required: 'Le code postal est obligatoire',
                  pattern: { value: /^\d{5}$/, message: 'Le code postal doit faire 5 chiffres' },
                })}
                isInvalid={!!errors.postal_code}
              />
              <Form.Control.Feedback type="invalid">{errors.postal_code?.message}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group as={Col} md={8} className="mb-3">
              <Form.Label>Ville</Form.Label>
              <Form.Control
                {...register('city', { required: 'La ville est obligatoire' })}
                isInvalid={!!errors.city}
              />
              <Form.Control.Feedback type="invalid">{errors.city?.message}</Form.Control.Feedback>
            </Form.Group>
          </Row>

          <Form.Group className="mb-4">
            <Form.Label>Je suis</Form.Label>
            <Form.Select {...register('user_status_id')}>
              <option value="1">Utilisateur</option>
              <option value="2">Organisateur</option>
            </Form.Select>
          </Form.Group>

          <Button type="submit" className="w-100" disabled={isSubmitting}>
            {isSubmitting ? 'Inscription...' : 'S\'inscrire'}
          </Button>
        </Form>

        <p className="mt-3 mb-0 text-center">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </Card.Body>
    </Card>
  )
}

export default RegisterPage
