import React from 'react'

const App = () => {

  const submithandler = (val)=>{
    val.preventDefault()
    console.log("Form Submitted");
  }

  return (
    <div>
      <form onSubmit={(val)=>{
        submithandler(val)
      }}>
        <input type="text" placeholder='Enter Your Name' />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App