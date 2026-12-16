import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation } from 'react-router-dom'
import { Alert, Badge, Button, Card, Col, Image, Row } from 'react-bootstrap'
import { fetchMe } from '../features/auth/authSlice'
import MyEvents from '../components/events/MyEvents'
import MyStats from '../components/events/MyStats'

const STATUS_LABELS = {
  1: 'Utilisateur',
  2: 'Organisateur',
  3: 'Admin',
}

function DashboardPage() {
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  const location = useLocation()

  // on recharge le profil à chaque arrivée sur le dashboard pour avoir les infos à jour
  useEffect(() => {
    dispatch(fetchMe())
  }, [dispatch])

  return (
    <>
      <h1 className="h3 mb-4">Dashboard</h1>

      {/* message envoyé par une autre page (premium, événement) */}
      {location.state?.message && <Alert variant="success">{location.state.message}</Alert>}

      <Card className="mb-4">
        <Card.Body>
          <Row className="align-items-center">
            <Col xs="auto">
              <Image src={user.avatar} alt={user.pseudo} roundedCircle width={100} height={100} />
            </Col>
            <Col>
              <h2 className="h4 mb-1">{user.pseudo}</h2>
              <p className="mb-2">{user.firstname} {user.lastname}</p>
              <Badge bg="secondary" className="me-2">{STATUS_LABELS[user.user_status_id]}</Badge>
              {user.is_premium && <Badge bg="warning" text="dark">Premium</Badge>}
            </Col>
          </Row>

          <hr />

          <p className="mb-1"><strong>Email :</strong> {user.email}</p>
          {user.phone && <p className="mb-1"><strong>Téléphone :</strong> {user.phone}</p>}
          <p className="mb-1">
            <strong>Date de naissance :</strong> {new Date(user.birthdate).toLocaleDateString('fr-FR')}
          </p>
          <p className="mb-0">
            <strong>Adresse :</strong> {user.address}, {user.postal_code} {user.city}
          </p>
        </Card.Body>
      </Card>

      {user.is_premium && <MyStats />}

      {user.is_premium && (
        <Card>
          <Card.Body>
            <Card.Title>Mon espace premium</Card.Title>
            <div className="d-flex flex-wrap gap-2">
              <Button as={Link} to="/my-skills" variant="outline-primary">Mes compétences</Button>
              <Button as={Link} to="/contacts" variant="outline-primary">Mes contacts</Button>
              <Button as={Link} to="/messages" variant="outline-primary">Mes messages</Button>
              <Button as={Link} to="/events/create" variant="outline-primary">Proposer un événement</Button>
            </div>
          </Card.Body>
        </Card>
      )}

      {!user.is_premium && (
        <Card border="warning">
          <Card.Body>
            <Card.Title>Passe premium</Card.Title>
            <Card.Text>
              Avec le compte premium tu peux créer des événements, proposer tes compétences et échanger avec tes contacts.
            </Card.Text>
            <Button as={Link} to="/premium" variant="warning">Devenir premium</Button>
          </Card.Body>
        </Card>
      )}

      {user.is_premium && <MyEvents />}

      {user.user_status_id === 3 && (
        <Card className="mt-4">
          <Card.Body>
            <Card.Title>Administration</Card.Title>
            <Button as={Link} to="/categories" variant="outline-primary">Catégories</Button>
          </Card.Body>
        </Card>
      )}
    </>
  )
}

export default DashboardPage
