import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

function PremiumRoute() {
  const user = useSelector((state) => state.auth.user)

  // pas premium : on renvoie vers la page pour le devenir
  if (!user.is_premium) {
    return <Navigate to="/premium" replace />
  }

  return <Outlet />
}

export default PremiumRoute
