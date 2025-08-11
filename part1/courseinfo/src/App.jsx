import { useState } from "react";
const StatisticsLine = ({ value, text }) => {
  return (
    <>
      <table>
        <tbody>
          <tr>
            <td>{text}</td>
            <td>{value}</td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

const Statistics = (props) => {
  return (
    <>
      {props.good ? (
        <div>
          <StatisticsLine text="good" value={props.good} />
          <StatisticsLine text="neutral" value={props.neutral} />
          <StatisticsLine text="bad" value={props.bad} />
          <StatisticsLine text="average" value={props.average} />
          <StatisticsLine text="percentage" value={props.percentage} />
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

const Button = (props) => {
  return (
    <div>
      <button
        onClick={() => {
          props.setValue(props.value + 1);
        }}
      >
        {props.name}
      </button>
    </div>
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
        <div style={{ display: "flex" }}>
          <Button name={"good"} value={good} setValue={setGood} />
          <Button name={"neutral"} value={neutral} setValue={setNeutral} />
          <Button name={"bad"} value={bad} setValue={setBad} />
        </div>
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
