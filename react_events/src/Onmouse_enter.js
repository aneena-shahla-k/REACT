import React, { Component } from 'react'

export default class Onmouse_enter extends Component {
    handleMouseEnter = () => {
        console.log("Mouse entered the box!!");
    };
  render() {
    return (
      <div
            style={{
                width: "200px",
                height: "100px",
                backgroundColor: "lightblue",
                textAlign: "center",
                lineHeight: "100px",
            }}
            onMouseEnter={this.handleMouseEnter}
        >
            Hover over me!!
      </div>
    );
  }
}
