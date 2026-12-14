import { Link } from 'react-router-dom'
import { Button } from 'react-bootstrap'

function HomePage() {
  return (
    <div className="text-center py-5">
      <h1>CommunityHub</h1>
      <p className="lead">
        Crée des événements, propose tes compétences, échange avec les autres membres et développe ton réseau.
      </p>
      <Button as={Link} to="/register" className="me-2">S'inscrire</Button>
      <Button as={Link} to="/login" variant="outline-primary">Se connecter</Button>
    </div>
  )
}

export default HomePage
