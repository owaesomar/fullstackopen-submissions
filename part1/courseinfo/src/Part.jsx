import React from 'react'

const Part = ({parts}) => {
  console.log(parts)
  
  return (
    <div>
      {parts.map(e=>(
        <p>{e.name} {e.exercises}</p>
      ))}
    </div>
  )
}

export default Part