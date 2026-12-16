import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Alert, Card, Col, Row, Spinner } from 'react-bootstrap'
import { apiPost } from '../../services/api'
import { fetchMyEvents } from '../../features/events/eventsSlice'
import EventList from './EventList'

function MyEvents() {
  const user = useSelector((state) => state.auth.user)
  const { myEvents, error } = useSelector((state) => state.events)
  const dispatch = useDispatch()
  const [likeError, setLikeError] = useState('')
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    dispatch(fetchMyEvents(user.id))
  }, [dispatch, user.id])

  async function handleLike(organizerId) {
    setLikeError('')
    setLiked(false)
    try {
      await apiPost('/users/like.php', { liked_user_id: organizerId })
      setLiked(true)
      // on recharge pour mettre à jour le nombre de j'aime
      dispatch(fetchMyEvents(user.id))
    } catch (err) {
      setLikeError(err.message)
    }
  }

  if (error) {
    return <Alert variant="danger" className="mt-4">{error}</Alert>
  }

  if (!myEvents) {
    return <Spinner animation="border" className="mt-4" />
  }

  return (
    <Row className="mt-4">
      <Col lg={6} className="mb-4">
        <Card>
          <Card.Body>
            <Card.Title className="mb-3">Mes inscriptions</Card.Title>

            {liked && <Alert variant="success">Merci, ton j'aime a bien été pris en compte.</Alert>}
            {likeError && <Alert variant="danger">{likeError}</Alert>}

            <EventList title="En cours" events={myEvents.registeredUpcoming} />
            <EventList title="Passées" events={myEvents.registeredPast} onLike={handleLike} />
          </Card.Body>
        </Card>
      </Col>

      <Col lg={6} className="mb-4">
        <Card>
          <Card.Body>
            <Card.Title className="mb-3">Mes événements</Card.Title>
            <EventList title="En cours" events={myEvents.createdUpcoming} />
            <EventList title="Passés" events={myEvents.createdPast} />
          </Card.Body>
        </Card>
      </Col>
    </Row>
  )
}

export default MyEvents
