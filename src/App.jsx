import React, { useReducer } from "react";
import FormReducer from './UseReducer/FormReducer'


function reducer(state, action) {
  switch (action.type) {
    case "inc":
      return state + 1;

    case "dec":
      return state - 1;

    case "reset":
      return 0;

    default:
      return state;
  }
}

export default function App() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => dispatch({ type: "inc"})}>Increase</button>

      <button onClick={() => dispatch({ type: "dec" })}>
        Decrease
      </button>

      <button onClick={() => dispatch({ type: "reset" })}>
        Reset
      </button>

      <>
      <FormReducer />
      </>
    </div>

    
  );
}
