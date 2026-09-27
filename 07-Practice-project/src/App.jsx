import React from 'react'
import Page1content from './components/Section1/Page1content'

const App = () => {
  const userdata = [
      {
        price: '$2m',
        intro: 'Hii  demo'
      },
      {
        price: '$9m',
        intro: 'Hii im demo'
      },
      {
        price: '$4m',
        intro: 'Hii demo here'
      },
      {
        price: '$5m',
        intro: 'Hii this is a demo intro'
      }
    ]
  return (


    <div>
      <Page1content userdata={userdata} />
    </div>
  )
}

export default App