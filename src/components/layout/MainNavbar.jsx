import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import { logout } from '../../features/auth/authSlice'

function MainNavbar() {
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  async function handleLogout() {
    await dispatch(logout())
    navigate('/')
  }

  return (
    <Navbar bg="dark" data-bs-theme="dark" expand="md">
      <Container>
        <Navbar.Brand as={Link} to="/">CommunityHub</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>Accueil</Nav.Link>
            <Nav.Link as={NavLink} to="/events">Événements</Nav.Link>
            {user && <Nav.Link as={NavLink} to="/dashboard">Dashboard</Nav.Link>}
            <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
          </Nav>

          <Nav className="align-items-md-center">
            {user ? (
              <>
                <Navbar.Text className="me-3">{user.pseudo}</Navbar.Text>
                <Button variant="outline-light" size="sm" onClick={handleLogout}>
                  Déconnexion
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login">Connexion</Nav.Link>
                <Nav.Link as={NavLink} to="/register">Inscription</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MainNavbar
