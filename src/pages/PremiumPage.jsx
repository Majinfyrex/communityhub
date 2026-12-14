import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Form } from 'react-bootstrap'
import { apiPost } from '../services/api'
import { fetchMe } from '../features/auth/authSlice'

const PREMIUM_PRICE = 19.99

function PremiumPage() {
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({ defaultValues: { payment_method: 'stripe' } })

  async function onSubmit(values) {
    setError('')
    try {
      await apiPost('/payments/premium.php', {
        payment_method: values.payment_method,
        amount: PREMIUM_PRICE,
      })
      // on recharge le profil pour que is_premium soit à jour
      await dispatch(fetchMe())
      navigate('/dashboard', { state: { message: 'Bienvenue chez les membres premium !' } })
    } catch (err) {
      setError(err.message)
    }
  }

  if (user.is_premium) {
    return (
      <Alert variant="info">
        Tu es déjà membre premium. <Link to="/dashboard">Retour au dashboard</Link>
      </Alert>
    )
  }

  return (
    <Card className="mx-auto" style={{ maxWidth: 500 }}>
      <Card.Body>
        <h1 className="h3 mb-3">Devenir premium</h1>

        <p>Avec le compte premium tu peux :</p>
        <ul>
          <li>créer des événements</li>
          <li>proposer tes compétences</li>
          <li>ajouter des contacts et leur envoyer des messages</li>
        </ul>

        <p className="fs-4 fw-bold">{PREMIUM_PRICE.toString().replace('.', ',')} €</p>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Form.Group className="mb-3">
            <Form.Label>Moyen de paiement</Form.Label>
            <Form.Check
              type="radio"
              id="payment-stripe"
              label="Carte bancaire (Stripe)"
              value="stripe"
              {...register('payment_method')}
            />
            <Form.Check
              type="radio"
              id="payment-cheque"
              label="Chèque"
              value="cheque"
              {...register('payment_method')}
            />
            <Form.Text>Le paiement est simulé, aucune carte n'est débitée.</Form.Text>
          </Form.Group>

          <Button type="submit" variant="warning" className="w-100" disabled={isSubmitting}>
            {isSubmitting ? 'Paiement...' : 'Payer'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  )
}

export default PremiumPage
