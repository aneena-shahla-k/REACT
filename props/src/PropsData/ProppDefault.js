import React, { Component } from 'react'

export default class ProppDefault extends Component {
    static defaultProps = {
        price: 0,
        name: "Unknown Product"
    };
  render() {
    return (
      <h3>{this.props.name} - ${this.props.price}</h3>
    )
  }
}
