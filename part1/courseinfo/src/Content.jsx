import React from 'react'
import Part from './Part'
const Content = ({course}) => {

  return (
    <>      
    <h1>hello</h1>
    <Part parts={course.parts}/>
    </> )
}

export default Content