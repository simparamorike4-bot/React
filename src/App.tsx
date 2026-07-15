import React from "react"
import Greeting from "./Greeting";
import Counter from "./Counter";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>TypeScript Fundamentals Checkpoint</h1>

      <Greeting name="Morike" />

      <hr />

      <Counter />
    </div>
  );
}

export default App;