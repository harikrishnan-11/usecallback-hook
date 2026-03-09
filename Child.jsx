import React from "react";

function Child({ onClick }) {
  console.log("Child component rendered");

  return (
    <div className="child">
      <h3>Child Component</h3>

      <button className="btn" onClick={onClick}>
        Click Child Button
      </button>
    </div>
  );
}

export default React.memo(Child);