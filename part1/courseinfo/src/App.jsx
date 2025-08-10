import { useState } from 'react'
import Feedback from './Feedback'
const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <>
    <div>
      <h1>Give FeedBack</h1>
      <Feedback name={"good"} value={good} setValue={setGood}/>
      <Feedback name={"neutral"} value={neutral} setValue={setNeutral}/>
      <Feedback name={"bad"} value={bad} setValue={setBad}/>
   </div>
   <div>
    <h1>Statistics</h1>
    <p>good {good}</p>
    <p>neutral {neutral}</p>
    <p>bad {bad}</p>
   </div>
  </>
  )
}

export default App