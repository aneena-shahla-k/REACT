import React, { Component } from 'react'

export default class Child extends Component {
  render() {
    return (
      <div>
        <h3>User: {this.props.username}</h3>
        <h3>Age: {this.props.age}</h3>
      </div>
    );
  }
}
