import React, { Component } from 'react'
import Childd from './Childd';

export default class UpdateProps extends Component {
    constructor(props){
        super(props);

        this.state = {
            message: "Hello from Parent"
        };
    }

    updateMessage = () => {
        this.setState({message: "Message Updated from child"});
    };
  render() {
    return (
      <div>
        <h2>Parent: {this.state.message}</h2>

        {/* Passing props and function */}
        <Childd msg={this.state.message} changeMsg={this.updateMessage}/>
      </div>
    );
  }
}
