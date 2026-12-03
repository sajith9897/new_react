import React, { useState } from 'react';

function App() {
  const [num, setNum] = useState(0);
  const [locked, setLocked] = useState(false);

  const increment = () => {
    setNum(num + 1);
  }
  const decrement = () => {
    setNum(num>0? num-1:0);
  }
  const reset = () => {
    setNum(0);
  }
  const lock = () => {
    setLocked(!locked)
  }

  return (
    <div>
      <p>Count: {num}</p>
      <button onClick={increment} disabled={locked}>Increment</button>
      <button onClick={decrement} disabled={locked}>Decrement</button>
      <button onClick={reset} disabled={locked}>Reset</button>
      <button onClick={lock}>{locked? "unlock" : "lock"}</button>
    </div>
  );
}

export default App;