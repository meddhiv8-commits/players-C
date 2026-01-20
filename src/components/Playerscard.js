import React from 'react'
import { Button, Card } from 'react-bootstrap'

const Playerscard = ({player}) => {
  return (
   <div className='container d-flex '>
     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={player.imageUrl} />
      <Card.Body>
        <Card.Title>{player.name} </Card.Title>
        <Card.Text> team : {player.team} </Card.Text>
        <Card.Text> nationality : {player.nationality} </Card.Text>
        <Card.Text> jerseyNumber : {player.jerseyNumber} </Card.Text>
        <Card.Text> age : {player.age} </Card.Text>
        
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
   </div>
  )
}

export default Playerscard