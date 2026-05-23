import { Component } from "react";

class ClassCounter extends Component {
  constructor() {
    super();
    this.state = {
      count: 0
    };
  }

  inc = () => {
    this.setState({ count: this.state.count + 1 });
  };

  dec = () => {
    this.setState({ count: this.state.count - 1 });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Counter (Class Component)</h1>

        <h2>Count: {this.state.count}</h2>

        <button onClick={this.inc} style={{ marginRight: "10px" }}>
          +
        </button>

        <button onClick={this.dec}>
          -
        </button>
      </div>
    );
  }
}

export default ClassCounter;