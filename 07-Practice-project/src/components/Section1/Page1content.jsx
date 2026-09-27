import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1content = (props) => {
  return (
    <div className='flex bg-gray-900 h-screen text-white px-10 py-10 justify-center'>
        <LeftContent />
        <RightContent userdata={props.userdata} />
    </div>
  )
}

export default Page1content