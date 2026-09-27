import React from 'react'

const RightCard = (props) => {
  return (
    <div className=' px-6 text-black py-5 bg-blue-200 rounded-3xl w-50'>
          <div className='text-4xl font-medium'>{props.money}</div>
          <p className='mt-5 font-semibold'>{props.intro}</p>
        </div>
  )
}

export default RightCard