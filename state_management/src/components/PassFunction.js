import React, { Component } from 'react'
import Child from './Child';

export default class PassFunction extends Component {
    constructor(props){
        super(props);

        this.state = {
            name: "John"
        };
    }

    changeName = () => {
        this.setState({name: "Emma"});
    }
  render() {
    return (
      <div>
        <h2>Parent Name: {this.state.name}</h2>

        {/* Passing Function as a prop */}
        <Child onChangeName={this.changeName} />
      </div>
    )
  }
}
