import { useState } from "react";
import Feedback from "./Feedback";
const Statistics = (props) => {
  return (
    <>
      {props.good ? (
        <div>
          <h1>Statistics</h1>
          <p>good {props.good}</p>
          <p>neutral {props.neutral}</p>
          <p>bad {props.bad}</p>
          <p>average {props.average}</p>
          <p>percentage {props.percentage} %</p>
        </div>
      ) : (
        <div>
          <h1>Statistics</h1>
          <p>No feedback given</p>
        </div>
      )}
    </>
  );
};

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  //const [avg, setAvg] = useState(0);
  //const [percentage, setPercentage] = useState(0);

  let total = good + neutral + bad;
  let average = total ? (good * 1 + bad * -1) / total : 0;
  let percentage = total ? (good / total) * 100 : 0;
  return (
    <>
      <div>
        <h1>Give FeedBack</h1>
        <Feedback name={"good"} value={good} setValue={setGood} />
        <Feedback name={"neutral"} value={neutral} setValue={setNeutral} />
        <Feedback name={"bad"} value={bad} setValue={setBad} />
      </div>
      <div>
        <Statistics
          good={good}
          neutral={neutral}
          bad={bad}
          average={average}
          percentage={percentage}
        />
      </div>
    </>
  );
};
export default App;
