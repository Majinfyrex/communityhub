import { Outlet } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import MainNavbar from './MainNavbar'

function AppLayout() {
  return (
    <>
      <MainNavbar />
      <Container className="py-4">
        <Outlet />
      </Container>
    </>
  )
}

export default AppLayout
