import React, { Component } from 'react'

export default class Child extends Component {
  render() {
    return (
      <div>
        <button onClick={this.props.onChangeName}>Change Parent Name</button>
      </div>
    );
  }
}
