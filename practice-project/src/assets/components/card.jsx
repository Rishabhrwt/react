import React from 'react'
import {Bookmark} from 'lucide-react'

const card = (props) => {
    console.log(props.moneyEarned);


  return (
    <div className='card'>
        <div className='top'>
            <img src={props.bglogo} alt="profile-bg" className='profile-bg'/>
            <img src={props.profile} alt="profile" className='profile'/>
        </div>
        <div className="center">
            <div>
                <h2>{props.name}</h2>
                <p>{props.desg}</p>
            </div>
            <Bookmark />
        </div>
        <div className="bottom">
            <div className='expert'>
                <p>{props.expert}</p>
               <div>{props.skills}</div>
            </div>
            <div className='exp'>
                <div>
                    ⭐{props.rating} <span>rating</span>
                </div>
                <div>
                    {props.earned}
                    <span>earned</span>
                </div>
                <div>
                    {props.rate}
                    <span>rate</span>
                </div>
            </div>
            <button>Get in touch</button>
        </div>
    </div>
  )
}

export default card