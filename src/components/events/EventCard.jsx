import { Link } from 'react-router-dom'
import { Badge, Card } from 'react-bootstrap'

function EventCard({ event }) {
  const placesLeft = event.max_participants - event.participants_count

  return (
    <Card className="h-100">
      {event.image ? (
        <Card.Img variant="top" src={event.image} alt={event.name} style={{ height: 180, objectFit: 'cover' }} />
      ) : (
        <div className="bg-light text-muted d-flex align-items-center justify-content-center" style={{ height: 180 }}>
          Pas d'image
        </div>
      )}
      <Card.Body>
        <div className="mb-2">
          <Badge bg="primary" className="me-2">{event.category_name}</Badge>
          <Badge bg="secondary">{event.event_type === 'distanciel' ? 'Distanciel' : 'Présentiel'}</Badge>
        </div>
        {/* stretched-link rend toute la carte cliquable */}
        <Card.Title>
          <Link to={'/events/' + event.id} className="stretched-link text-reset text-decoration-none">
            {event.name}
          </Link>
        </Card.Title>
        <p className="mb-1">Le {new Date(event.start_date).toLocaleDateString('fr-FR')}</p>
        <p className="mb-0 text-muted">Par {event.organizer_pseudo}</p>
      </Card.Body>
      <Card.Footer className="d-flex justify-content-between">
        <span className="fw-bold">{event.price_type === 'payant' ? Number(event.price) + ' €' : 'Gratuit'}</span>
        <span>{placesLeft > 0 ? 'Places restantes : ' + placesLeft : 'Complet'}</span>
      </Card.Footer>
    </Card>
  )
}

export default EventCard
