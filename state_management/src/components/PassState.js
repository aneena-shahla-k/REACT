import React, { Component } from 'react'
import Display from './Display';

 class PassState extends Component {
    constructor(props){
        super(props);

        this.state ={
            message: "Hello from Parent!!"
        };
    }
  render() {
    return (
      <div>
        <h2>Parent Component</h2>

        {/* Passing state to child */}
        <Display text={this.state.message} />
      </div>
    );
  }
}

export default PassState;