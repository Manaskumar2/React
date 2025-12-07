import React from 'react'

const Card = (data) => {
    console.log(data.name);
  return (
    <div className='card'>
          <h2>This is Name {data.name} age { data.age}</h2>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos, omnis.</p>
    </div>
  )
}

export default Card
