import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { Alert, Button, Card, Col, Form, Row, Spinner } from 'react-bootstrap'
import { addSkill, fetchMySkills } from '../features/skills/skillsSlice'
import SkillCard from '../components/skills/SkillCard'

function MySkillPage() {
  const user = useSelector((state) => state.auth.user)
  const { mySkills, loading, error } = useSelector((state) => state.skills)
  const dispatch = useDispatch()
  const [formError, setFormError] = useState('')
  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  useEffect(() => {
    dispatch(fetchMySkills(user.id))
  }, [dispatch, user.id])

  async function onSubmit(values) {
    setFormError('')
    setSuccess(false)
    try {
      await dispatch(addSkill(values)).unwrap()
      reset()
      setSuccess(true)
      // on recharge la liste pour afficher la nouvelle compétence
      dispatch(fetchMySkills(user.id))
    } catch (err) {
      setFormError(err.message)
    }
  }

  return (
    <>
      <h1 className="h3 mb-4">Mes compétences</h1>

      <Row>
        <Col lg={4} className="mb-4">
          <Card>
            <Card.Body>
              <Card.Title className="mb-3">Ajouter une compétence</Card.Title>

              {success && <Alert variant="success">La compétence a bien été ajoutée.</Alert>}
              {formError && <Alert variant="danger">{formError}</Alert>}

              <Form onSubmit={handleSubmit(onSubmit)} noValidate>
                <Form.Group className="mb-3">
                  <Form.Label>Titre</Form.Label>
                  <Form.Control
                    {...register('title', { required: 'Le titre est obligatoire' })}
                    isInvalid={!!errors.title}
                  />
                  <Form.Control.Feedback type="invalid">{errors.title?.message}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    {...register('description', { required: 'La description est obligatoire' })}
                    isInvalid={!!errors.description}
                  />
                  <Form.Control.Feedback type="invalid">{errors.description?.message}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Prix journalier (€)</Form.Label>
                  <Form.Control
                    type="number"
                    {...register('daily_price', {
                      required: 'Le prix journalier est obligatoire',
                      valueAsNumber: true,
                      min: { value: 1, message: 'Le prix doit être supérieur à 0' },
                    })}
                    isInvalid={!!errors.daily_price}
                  />
                  <Form.Control.Feedback type="invalid">{errors.daily_price?.message}</Form.Control.Feedback>
                </Form.Group>

                <Button type="submit" className="w-100" disabled={isSubmitting}>
                  {isSubmitting ? 'Ajout...' : 'Ajouter'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={8}>
          {loading && <Spinner animation="border" />}
          {error && <Alert variant="danger">{error}</Alert>}

          {!loading && !error && mySkills.length === 0 && (
            <p>Tu n'as pas encore ajouté de compétence.</p>
          )}

          <Row xs={1} md={2} className="g-3">
            {mySkills.map((skill) => (
              <Col key={skill.id}>
                <SkillCard skill={skill} />
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </>
  )
}

export default MySkillPage
