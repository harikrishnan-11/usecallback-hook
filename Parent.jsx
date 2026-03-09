import React, { useState, useCallback } from "react";
import Child from "./Child";

export default function App() {
  const [count, setCount] = useState(0);

  const handleChildClick = useCallback(() => {
    console.log("Child button clicked");
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2>Counter: {count}</h2>

        <button
          className="btn"
          onClick={() => setCount(count + 1)}
        >
          Increase Counter
        </button>

        <Child onClick={handleChildClick} />
      </div>
    </div>
  );
}