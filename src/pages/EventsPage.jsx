import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Alert, Col, Form, Row, Spinner } from 'react-bootstrap'
import { fetchCategories } from '../features/categories/categoriesSlice'
import { fetchEvents } from '../features/events/eventsSlice'
import EventCard from '../components/events/EventCard'

function EventsPage() {
  const { list, loading, error } = useSelector((state) => state.events)
  const categories = useSelector((state) => state.categories.list)
  const dispatch = useDispatch()
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({ category_id: '', type: '', price_type: '', date_filter: '' })

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  // on recharge la liste à chaque changement de filtre
  useEffect(() => {
    dispatch(fetchEvents(filters))
  }, [dispatch, filters])

  function handleFilter(e) {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  // la recherche par nom se fait ici car le filtre q de l'api renvoie une erreur
  const events = list.filter((event) => event.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
      <h1 className="h3 mb-4">Événements</h1>

      <Row className="g-2 mb-4">
        <Col md={4}>
          <Form.Control
            placeholder="Rechercher par nom"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
        <Col xs={6} md={2}>
          <Form.Select name="category_id" aria-label="Catégorie" value={filters.category_id} onChange={handleFilter}>
            <option value="">Catégorie</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </Form.Select>
        </Col>
        <Col xs={6} md={2}>
          <Form.Select name="type" aria-label="Type" value={filters.type} onChange={handleFilter}>
            <option value="">Type</option>
            <option value="presentiel">Présentiel</option>
            <option value="distanciel">Distanciel</option>
          </Form.Select>
        </Col>
        <Col xs={6} md={2}>
          <Form.Select name="price_type" aria-label="Tarif" value={filters.price_type} onChange={handleFilter}>
            <option value="">Tarif</option>
            <option value="gratuit">Gratuit</option>
            <option value="payant">Payant</option>
          </Form.Select>
        </Col>
        <Col xs={6} md={2}>
          <Form.Select name="date_filter" aria-label="Date" value={filters.date_filter} onChange={handleFilter}>
            <option value="">Date</option>
            <option value="upcoming">À venir</option>
            <option value="past">Passés</option>
          </Form.Select>
        </Col>
      </Row>

      {loading && <Spinner animation="border" />}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && events.length === 0 && <p>Aucun événement trouvé.</p>}

      <Row xs={1} sm={2} lg={3} className="g-3">
        {events.map((event) => (
          <Col key={event.id}>
            <EventCard event={event} />
          </Col>
        ))}
      </Row>
    </>
  )
}

export default EventsPage
