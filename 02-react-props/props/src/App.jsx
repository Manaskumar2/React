import React from 'react'
import Card from './Components/Card'

const App = () => {
  return (
    <>
  
      <h1>Hello this is props</h1>
      <div className='cardItem'>
        <Card name="prakash" age={25}/>
      <Card name="manas" age={29} />
      </div>
      
    </>
  )
}

export default App
