import { Card } from 'react-bootstrap'

function SkillCard({ skill }) {
  return (
    <Card className="h-100">
      <Card.Body>
        <Card.Title>{skill.title}</Card.Title>
        <Card.Text>{skill.description}</Card.Text>
      </Card.Body>
      <Card.Footer className="fw-bold">{Number(skill.daily_price)} € / jour</Card.Footer>
    </Card>
  )
}

export default SkillCard
