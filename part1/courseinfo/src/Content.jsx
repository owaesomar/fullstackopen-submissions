import React from 'react'
import Part from './Part'
const Content = ({parts}) => {
  
  return (
    <>      
    {parts.map((e)=>(  
      <Part name={e.name} exercises={e.exercises} />        
    ))
    }
    </> )
}

export default Content