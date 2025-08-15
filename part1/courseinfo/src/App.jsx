import { useState } from "react";
const App = () => {
  const anecdotes = [
    "If it hurts, do it more often.",
    "Adding manpower to a late software project makes it later!",
    "The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "Premature optimization is the root of all evil.",
    "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
    "Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.",
    "The only way to go fast, is to go well.",
  ];
  // `const votes = {
  //   0:0,
  //   1:0,
  //   2:0,
  //   3:0,
  //   4:0,
  //   5:0,
  //   6:0,
  //   7:0,
  // }`
  const [selected, setSelected] = useState(0);
  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0));
  const random = () => {
    let x = Math.floor(Math.random() * anecdotes.length);
    return x;
  };
  const updateVotes = (selected) => {
    const newVotes = [...votes];
    newVotes[selected] += 1;
    setVotes(newVotes);
  };
  const highestVote = () => {
    let highestvote = 0 
    let topAnecdote = ""

    votes.forEach((vote,index)=>{
      if(vote > highestvote){
        highestvote = vote 
        topAnecdote = anecdotes[index]
      }
    })
    return({highestvote,topAnecdote})
  };
  const top = highestVote()
  return (
    <div>
      <div>
        <h1>Annecdote of the day</h1>

        <div>{anecdotes[selected]}</div>
        <div>
          <button onClick={() => updateVotes(selected)}>vote</button>
          <button onClick={() => setSelected(random())}>next anecdote</button>
        </div>
        <div>
          <p>has {votes[selected]} votes</p>
        </div>
      </div>
      <div>
        <h1>Annecdote with most votes</h1>
        <p>{top.topAnecdote}</p>
        <p>has {top.highestvote} votes</p>
      </div>
    </div>
  );
};

export default App;
