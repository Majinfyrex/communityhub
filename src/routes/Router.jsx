import { Routes, Route } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import ProtectedRoute from './ProtectedRoute'
import PremiumRoute from './PremiumRoute'
import AdminRoute from './AdminRoute'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import ContactPage from '../pages/ContactPage'
import DashboardPage from '../pages/DashboardPage'
import PremiumPage from '../pages/PremiumPage'
import MySkillPage from '../pages/MySkillPage'
import ContactsPage from '../pages/ContactsPage'
import MessagesPage from '../pages/MessagesPage'
import CategoriesPage from '../pages/CategoriesPage'
import CreateEventPage from '../pages/CreateEventPage'
import EventsPage from '../pages/EventsPage'
import EventDetailsPage from '../pages/EventDetailsPage'
import NotFoundPage from '../pages/NotFoundPage'

function Router() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventDetailsPage />} />

        {/* pages accessibles seulement si on est connecté */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/premium" element={<PremiumPage />} />

          {/* pages réservées aux membres premium */}
          <Route element={<PremiumRoute />}>
            <Route path="/my-skills" element={<MySkillPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/events/create" element={<CreateEventPage />} />
          </Route>

          {/* pages réservées à l'admin */}
          <Route element={<AdminRoute />}>
            <Route path="/categories" element={<CategoriesPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default Router
