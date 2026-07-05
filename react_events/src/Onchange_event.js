import React, { Component } from 'react'

export default class Onchange_event extends Component {
    constructor(props){
        super(props);
        this.state = {
            inputValue: "",
        };
    }

    handleChange = (event) => {
        this.setState ({inputValue: event.target.value});
    };

  render() {
    return (
      <div>
        <input
            type='text'
            value={this.state.inputValue}
            onChange={this.handleChange}
        />
        <p>Input Value: {this.state.inputValue} </p>
      </div>
    );
  }
}
