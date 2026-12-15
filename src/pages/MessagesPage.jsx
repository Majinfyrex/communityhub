import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Alert, Form, ListGroup, Spinner } from 'react-bootstrap'
import { fetchMessages } from '../features/messages/messagesSlice'

function MessagesPage() {
  const { received, loading, error } = useSelector((state) => state.messages)
  const dispatch = useDispatch()
  const [senderFilter, setSenderFilter] = useState('')

  useEffect(() => {
    dispatch(fetchMessages())
  }, [dispatch])

  // la liste des expéditeurs, sans doublon, pour le filtre
  const senders = []
  received.forEach((msg) => {
    if (!senders.find((s) => s.id === msg.sender_id)) {
      senders.push({ id: msg.sender_id, pseudo: msg.sender_pseudo })
    }
  })

  const filteredMessages = senderFilter === ''
    ? received
    : received.filter((msg) => msg.sender_id === Number(senderFilter))

  return (
    <>
      <h1 className="h3 mb-4">Mes messages</h1>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form.Group className="mb-4" style={{ maxWidth: 300 }}>
        <Form.Label>Filtrer par expéditeur</Form.Label>
        <Form.Select value={senderFilter} onChange={(e) => setSenderFilter(e.target.value)}>
          <option value="">Tous</option>
          {senders.map((s) => (
            <option key={s.id} value={s.id}>{s.pseudo}</option>
          ))}
        </Form.Select>
      </Form.Group>

      {loading && <Spinner animation="border" />}
      {!loading && filteredMessages.length === 0 && <p>Aucun message reçu.</p>}

      <ListGroup>
        {filteredMessages.map((msg) => (
          <ListGroup.Item key={msg.id}>
            <div className="d-flex justify-content-between">
              <strong>{msg.sender_pseudo}</strong>
              <small className="text-muted">{new Date(msg.created_at).toLocaleString('fr-FR')}</small>
            </div>
            <p className="mb-0 mt-1">{msg.message}</p>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  )
}

export default MessagesPage
