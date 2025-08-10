import React from 'react'

const Feedback = (props) => {
  return (
    <div>
        <button onClick={()=>{
            props.setValue(props.value + 1)
        }}>{props.name}</button>
    </div>
  )
}
export default Feedback
