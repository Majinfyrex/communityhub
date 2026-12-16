import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Alert, Col, ListGroup, Row, Spinner } from 'react-bootstrap'
import { fetchCategories } from '../features/categories/categoriesSlice'
import CategoryForm from '../components/categories/CategoryForm'

function CategoriesPage() {
  const { list, loading, error } = useSelector((state) => state.categories)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  return (
    <>
      <h1 className="h3 mb-4">Catégories d'événements</h1>

      <Row>
        <Col lg={4} className="mb-4">
          <CategoryForm />
        </Col>

        <Col lg={8}>
          {loading && <Spinner animation="border" />}
          {error && <Alert variant="danger">{error}</Alert>}
          {!loading && !error && list.length === 0 && <p>Aucune catégorie pour le moment.</p>}

          <ListGroup>
            {list.map((category) => (
              <ListGroup.Item key={category.id}>{category.name}</ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </>
  )
}

export default CategoriesPage
