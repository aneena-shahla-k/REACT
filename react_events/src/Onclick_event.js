import React, { Component } from 'react'

 class Onclick_event extends Component {
    // Define a state to track the no.of clicks
    constructor(props){
        super(props);
        this.state = {
            clickCount: 0,
        };
    }

    // Dedfine the event handler method
    handleClick = () => {
        this.setState((prevState) => ({
            clickCount: prevState.clickCount + 1,
        }));
    };

  render() {
    return (
      <div>
        <button onClick={this.handleClick}>Click me</button>
        <p>Button clicked {this.state.clickCount} times </p>
      </div>
    );
  }
}

export default Onclick_event
