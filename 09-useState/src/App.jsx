import React, { useState } from 'react'

const App = () => {

  const [num, setnum] = useState(0)
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={()=>{
        setnum(num+1)
      }}>Increase Count</button>
      <button onClick={()=>{
        setnum(num-1)
      }}>Decrease Count</button>
      <button onClick={()=>{
        setnum(num+5);
      }}>Increase by 5</button>
      <button onClick={()=>{
        setnum(num-5);
      }}>Decrease by 5</button>
    </div>
  )
}

export default App