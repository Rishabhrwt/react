import React, { useEffect, useState } from 'react'

const App = () => {
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function aValue(){
    console.log('A Value is Changing');
  }
  function bValue(){
    console.log('B Value is Changing');
  }

  useEffect(function(){
    aValue();
  },[a])

  useEffect(function(){
    bValue();
  },[b])

  return (
    <div>
      <h1>Value Of A is {a}</h1>
      <h1>Value Of B is {b}</h1>
      <button onClick={()=>{
        setA(a+1)
      }}>Change Value Of A</button>
      <button onClick={()=>{
        setB(b-1)
      }}>Change Value Of B</button>
    </div>
  )
}

export default App