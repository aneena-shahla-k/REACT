import React, { Component } from 'react'

export default class Uncontrolledcomponents extends Component {
    constructor(props){
        super(props);
        this.inputRef = React.createRef(); //Create  a Ref for input element
    }

    handleSubmit = (event) => {
        event.preventDefault();
        //Access the input value using the ref
        alert(`Input value: ${this.inputRef.current.value}`);
    };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <label>
            Name:
            <input type="text" ref={this.inputRef} />
        </label>
        <button type="submit">Submit</button>
      </form>
    );
  }
}
