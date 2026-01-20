import React from 'react'
import players from '../players'
import Playerscard from './Playerscard'

const Playerslist = () => {
  return (
 <div>
    {
        players.map((player) => (
            <Playerscard player={player} key={player.id} />
        ))
    }
 </div>

  )
}

export default Playerslist