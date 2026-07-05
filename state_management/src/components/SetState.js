import React, { Component } from 'react'

export default class SetState extends Component {
    constructor(props){
        super(props);

        this.state = {
            count: 0
        };
    }

    incrementCount = () => {
        this.setState({ count: this.state.count + 1 });
        // setState Always trigger re-render
    };

  render() {
    return (
      <div>
        <h2>Count: {this.state.count}</h2>
        <button onClick={this.incrementCount}>Increment</button>
      </div>
    )
  }
}
