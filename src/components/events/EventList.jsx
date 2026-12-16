import { Link } from 'react-router-dom'
import { Button, ListGroup } from 'react-bootstrap'

function EventList({ title, events, onLike }) {
  return (
    <>
      <h3 className="h6">{title}</h3>

      {events.length === 0 && <p className="text-muted">Aucun événement.</p>}

      <ListGroup className="mb-3">
        {events.map((event) => (
          <ListGroup.Item key={event.id} className="d-flex justify-content-between align-items-center">
            <div>
              <Link to={'/events/' + event.id}>{event.name}</Link>
              <div className="small text-muted">Le {new Date(event.start_date).toLocaleDateString('fr-FR')}</div>
            </div>

            {/* le bouton est affiché seulement si on peut noter l'organisateur */}
            {onLike && (
              <Button size="sm" variant="outline-success" onClick={() => onLike(event.user_id)}>
                J'aime {event.organizer_pseudo} ({event.organizer_likes_count})
              </Button>
            )}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  )
}

export default EventList
