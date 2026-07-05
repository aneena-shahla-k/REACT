import React, { Component } from 'react'

export default class Onsubmit_event extends Component {
    constructor(props){
        super(props);
        this.state = {
            name: "",
        };
    }

    handleChange = (event) => {
        this.setState({name: event.target.value});
    };

    handleSubmit = (event) => {
        event.preventDefault(); //Prevent the default forn submission behavior . prevent from reload
        alert(`Form submitted with name: ${this.state.name}`);
    };

  render() {
    return (
      
      <form onSubmit={this.handleSubmit}>
        <label>
            Name:
            <input
                type='text'
                value={this.state.name}
                onChange={this.handleChange}
            />
        </label>
        <button type='submit'>Submit</button>
      </form>
    );
  }
}
