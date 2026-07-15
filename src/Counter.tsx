import React, { Component } from "react";

// Step 1: Create an interface for the component state.
interface CounterState {
  count: number;
}

// Step 2: Since there are no props, use {} for props.
class Counter extends Component<{}, CounterState> {
  // Step 3: Type the state.
  state: CounterState = {
    count: 0,
  };

  // Step 4: Specify the return type.
  increment = (): void => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div>
        <h2>Counter Component</h2>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Step 5: Export the component.
export default Counter;