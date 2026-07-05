import React, { Component } from 'react'

export default class Childd extends Component {
  render() {
    return (
      <div>
        <h3>Child: {this.props.msg}</h3>

        <button onClick={this.props.changeMsg}>
            Update Parent Message
        </button>
      </div>
    );
  }
}
