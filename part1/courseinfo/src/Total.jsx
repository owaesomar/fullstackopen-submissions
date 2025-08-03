import React from 'react'

const Total = ({parts}) => {
  console.log(parts)
  let sum = 0
  parts.map(e=>(
  sum=sum+e.exercises))
  return (
   
   <>
   <p>Number of exercises {sum}
    </p>
   </>
  )

}

export default Total