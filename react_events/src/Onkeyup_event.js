import React, { Component } from 'react'

export default class Onkeyup_event extends Component {
    handleKeyUp = (event) => {
        console.log(`Key released: ${event.key}`);
    }
  render() {
    return (
      <div>
        <input
            type='text'
            placeholder='Release a key...'
            onKeyUp={this.handleKeyUp}
        />
      </div>
    );
  }
}
