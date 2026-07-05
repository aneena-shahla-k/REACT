import React, { Component } from 'react'

export default class Onkeydown_event extends Component {
    handleKeyDown = (event) => {
        console.log(`Key pressed: ${event.key}`);
    };
  render() {
    return (
      <div>
        <input
            type='text'
            placeholder='Type something...'
            onKeyDown={this.handleKeyDown}
        />
      </div>
    );
  }
}
