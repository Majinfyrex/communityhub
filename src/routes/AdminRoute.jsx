import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

function AdminRoute() {
  const user = useSelector((state) => state.auth.user)

  // 3 = admin, les autres sont renvoyés sur le dashboard
  if (user.user_status_id !== 3) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}

export default AdminRoute
