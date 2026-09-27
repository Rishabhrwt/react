import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div className='flex flex-wrap w-1/3 bg-black text-white rounded-4xl h-3/4 gap-4 px-4 py-4 justify-center'>
        {props.userdata.map(function(elem){
          return <RightCard money = {elem.price} intro = {elem.intro} />
        })}
        
    </div>
  )
}

export default RightContent