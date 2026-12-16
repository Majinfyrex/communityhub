import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { Alert, Badge, Button, Card, Col, Image, Row, Spinner } from 'react-bootstrap'
import { fetchEvent, registerToEvent } from '../features/events/eventsSlice'
import EventMessages from '../components/events/EventMessages'

function formatDate(date) {
  return new Date(date).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })
}

function EventDetailsPage() {
  const { id } = useParams()
  const user = useSelector((state) => state.auth.user)
  const { current: event, error } = useSelector((state) => state.events)
  const dispatch = useDispatch()
  const [registered, setRegistered] = useState(false)
  const [registerError, setRegisterError] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    dispatch(fetchEvent(id))
  }, [dispatch, id])

  async function handleRegister() {
    setRegisterError('')
    setSending(true)
    try {
      await dispatch(registerToEvent({ event_id: event.id, payment_method: 'stripe' })).unwrap()
      setRegistered(true)
    } catch (err) {
      setRegisterError(err.message)
    }
    setSending(false)
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>
  }

  if (!event) {
    return <Spinner animation="border" />
  }

  const isPaid = event.price_type === 'payant'
  const isFull = event.participants_count >= event.max_participants

  return (
    <>
      <Link to="/events">Retour aux événements</Link>
      <h1 className="h3 mt-2 mb-4">{event.name}</h1>

      <Row>
        <Col lg={8} className="mb-4">
          {event.image && <Image src={event.image} alt={event.name} fluid rounded className="mb-3" />}
          <h2 className="h5">Présentation</h2>
          <p>{event.introduction}</p>
        </Col>

        <Col lg={4} className="mb-4">
          <Card>
            <Card.Body>
              <div className="mb-3">
                <Badge bg="primary" className="me-2">{event.category_name}</Badge>
                <Badge bg="secondary">{event.event_type === 'distanciel' ? 'Distanciel' : 'Présentiel'}</Badge>
              </div>
              <p className="mb-1"><strong>Organisateur :</strong> {event.organizer_pseudo}</p>
              <p className="mb-1"><strong>Début :</strong> {formatDate(event.start_date)}</p>
              <p className="mb-1"><strong>Fin :</strong> {formatDate(event.end_date)}</p>
              <p className="mb-1"><strong>Participants :</strong> {event.participants_count} / {event.max_participants}</p>
              <p><strong>Prix :</strong> {isPaid ? Number(event.price) + ' €' : 'Gratuit'}</p>

              {registerError && <Alert variant="danger">{registerError}</Alert>}

              {registered && (
                <Alert variant="success" className="mb-0">
                  Tu es inscrit ! Un mail de confirmation t'a été envoyé.
                </Alert>
              )}

              {!registered && isFull && (
                <Alert variant="warning" className="mb-0">Cet événement est complet.</Alert>
              )}

              {/* seuls les membres premium peuvent s'inscrire */}
              {!registered && !isFull && user?.is_premium && (
                <>
                  <Button className="w-100" onClick={handleRegister} disabled={sending}>
                    {isPaid ? 'Payer et s\'inscrire' : 'S\'inscrire'}
                  </Button>
                  {isPaid && <small className="text-muted">Paiement par Stripe simulé, aucune carte n'est débitée.</small>}
                </>
              )}

              {!registered && !isFull && !user?.is_premium && (
                <p className="mb-0">
                  Il faut être <Link to="/premium">membre premium</Link> pour s'inscrire.
                </p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <EventMessages eventId={event.id} />
    </>
  )
}

export default EventDetailsPage
