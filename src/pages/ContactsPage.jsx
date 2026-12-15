import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { Alert, Button, Card, Col, Form, ListGroup, Row, Spinner } from 'react-bootstrap'
import { acceptContact, fetchContacts, fetchUsers, sendContactRequest } from '../features/contacts/contactsSlice'
import SendMessageModal from '../components/contacts/SendMessageModal'

function ContactsPage() {
  const user = useSelector((state) => state.auth.user)
  const { list, users, loading, error } = useSelector((state) => state.contacts)
  const dispatch = useDispatch()
  const [actionError, setActionError] = useState('')
  const [messageReceiver, setMessageReceiver] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  useEffect(() => {
    dispatch(fetchContacts())
    dispatch(fetchUsers())
  }, [dispatch])

  // dans un contact, l'autre personne c'est celle qui n'est pas moi
  function getOtherUserId(contact) {
    return contact.requester_id === user.id ? contact.receiver_id : contact.requester_id
  }

  function getOtherUser(contact) {
    const otherId = getOtherUserId(contact)
    return users.find((u) => u.id === otherId) || { id: otherId, pseudo: 'Utilisateur ' + otherId }
  }

  const accepted = list.filter((contact) => contact.status === 'accepted')
  const received = list.filter((contact) => contact.status !== 'accepted' && contact.receiver_id === user.id)

  // on ne se propose pas soi-même dans la liste
  const availableUsers = users.filter((u) => u.id !== user.id)

  async function onSubmit(values) {
    setActionError('')
    try {
      await dispatch(sendContactRequest(Number(values.receiver_id))).unwrap()
      reset()
    } catch (err) {
      setActionError(err.message)
    }
  }

  async function handleAccept(contactId) {
    setActionError('')
    try {
      await dispatch(acceptContact(contactId)).unwrap()
    } catch (err) {
      setActionError(err.message)
    }
  }

  return (
    <>
      <h1 className="h3 mb-4">Mes contacts</h1>

      {actionError && <Alert variant="danger">{actionError}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        <Col lg={4} className="mb-4">
          <Card className="mb-4">
            <Card.Body>
              <Card.Title className="mb-3">Ajouter un contact</Card.Title>
              {availableUsers.length === 0 ? (
                <p className="mb-0">Personne d'autre à ajouter pour le moment.</p>
              ) : (
                <Form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <Form.Group className="mb-3">
                    <Form.Select
                      {...register('receiver_id', { required: 'Choisis un membre' })}
                      isInvalid={!!errors.receiver_id}
                    >
                      <option value="">Choisir un membre</option>
                      {availableUsers.map((u) => (
                        <option key={u.id} value={u.id}>{u.pseudo}</option>
                      ))}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">{errors.receiver_id?.message}</Form.Control.Feedback>
                  </Form.Group>
                  <Button type="submit" className="w-100" disabled={isSubmitting}>
                    Envoyer une demande
                  </Button>
                </Form>
              )}
            </Card.Body>
          </Card>

          <Card>
            <Card.Body>
              <Card.Title>Demandes reçues</Card.Title>
              {received.length === 0 && <p className="mb-0">Aucune demande reçue.</p>}
            </Card.Body>
            <ListGroup variant="flush">
              {received.map((contact) => (
                <ListGroup.Item key={contact.id} className="d-flex justify-content-between align-items-center">
                  {getOtherUser(contact).pseudo}
                  <Button size="sm" variant="success" onClick={() => handleAccept(contact.id)}>
                    Accepter
                  </Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>

        <Col lg={8}>
          <h2 className="h5 mb-3">Mes contacts</h2>
          {loading && <Spinner animation="border" />}
          {!loading && accepted.length === 0 && <p>Tu n'as pas encore de contact.</p>}

          <ListGroup>
            {accepted.map((contact) => {
              const other = getOtherUser(contact)
              return (
                <ListGroup.Item
                  key={contact.id}
                  action
                  onClick={() => setMessageReceiver(other)}
                  className="d-flex justify-content-between"
                >
                  {other.pseudo}
                  <span className="text-primary">Envoyer un message</span>
                </ListGroup.Item>
              )
            })}
          </ListGroup>
        </Col>
      </Row>

      {/* au clic sur un contact on ouvre le formulaire de message */}
      {messageReceiver && (
        <SendMessageModal receiver={messageReceiver} onClose={() => setMessageReceiver(null)} />
      )}
    </>
  )
}

export default ContactsPage
