import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Alert, Button, Card, Col, Row } from 'react-bootstrap'

// le site garde 10% sur les inscriptions payantes
const COMMISSION = 0.1

function formatPrice(price) {
  return price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })
}

function MyStats() {
  const user = useSelector((state) => state.auth.user)
  const myEvents = useSelector((state) => state.events.myEvents)
  const [requested, setRequested] = useState(false)

  // les événements sont chargés par le composant MyEvents
  if (!myEvents) {
    return null
  }

  const events = [...myEvents.createdUpcoming, ...myEvents.createdPast]
  let participants = 0
  let total = 0

  events.forEach((event) => {
    participants += event.participants_count
    if (event.price_type === 'payant') {
      total += Number(event.price) * event.participants_count
    }
  })

  const commission = total * COMMISSION
  const earned = total - commission

  return (
    <Card className="mb-4">
      <Card.Body>
        <Row>
          <Col md={6} className="mb-3 mb-md-0">
            <Card.Title>Mon argent</Card.Title>
            <p className="mb-1">Inscriptions payantes : {formatPrice(total)}</p>
            <p className="mb-1">Commission du site (10 %) : {formatPrice(commission)}</p>
            <p><strong>Argent généré : {formatPrice(earned)}</strong></p>

            {/* pas de route dans l'api pour l'instant, la demande est simulée */}
            {requested ? (
              <Alert variant="success" className="mb-0">Ta demande a bien été envoyée.</Alert>
            ) : (
              <Button onClick={() => setRequested(true)} disabled={earned === 0}>
                Demander le paiement
              </Button>
            )}
          </Col>

          <Col md={6}>
            <Card.Title>Mes statistiques</Card.Title>
            <p className="mb-1">Événements créés : {events.length}</p>
            <p className="mb-1">Participants : {participants}</p>
            <p className="mb-0">J'aime reçus : {user.likes_count}</p>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  )
}

export default MyStats
