import { useSelector } from 'react-redux'

function DashboardPage() {
  const user = useSelector((state) => state.auth.user)

  return (
    <>
      <h1 className="h3 mb-4">Dashboard</h1>
      <p>Bonjour {user.firstname} !</p>
    </>
  )
}

export default DashboardPage
