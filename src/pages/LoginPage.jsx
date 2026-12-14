import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Form } from 'react-bootstrap'
import { login } from '../features/auth/authSlice'

function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  async function onSubmit(values) {
    setError('')
    try {
      await dispatch(login(values)).unwrap()
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Card className="mx-auto" style={{ maxWidth: 450 }}>
      <Card.Body>
        <h1 className="h3 mb-4">Connexion</h1>

        {/* message envoyé par la page d'inscription */}
        {location.state?.message && <Alert variant="success">{location.state.message}</Alert>}
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Form.Group className="mb-3">
            <Form.Label>Pseudo ou email</Form.Label>
            <Form.Control
              {...register('login', { required: 'Le pseudo ou l\'email est obligatoire' })}
              isInvalid={!!errors.login}
            />
            <Form.Control.Feedback type="invalid">{errors.login?.message}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Mot de passe</Form.Label>
            <Form.Control
              type="password"
              {...register('password', { required: 'Le mot de passe est obligatoire' })}
              isInvalid={!!errors.password}
            />
            <Form.Control.Feedback type="invalid">{errors.password?.message}</Form.Control.Feedback>
          </Form.Group>

          <Button type="submit" className="w-100" disabled={isSubmitting}>
            {isSubmitting ? 'Connexion...' : 'Se connecter'}
          </Button>
        </Form>

        <p className="mt-3 mb-0 text-center">
          Pas encore de compte ? <Link to="/register">S'inscrire</Link>
        </p>
      </Card.Body>
    </Card>
  )
}

export default LoginPage
