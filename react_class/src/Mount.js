import React, { Component } from 'react';

export default class Mount extends Component {
    constructor() {
        super();
        console.log("constructor triggered");
        this.state = {
            count:0,
        };
    }

    componentWillMount() {
        console.log("component will mount");
    }

    componentWillUpdate() {
        console.log("component will update");
    }

    increment = () => {
        this.setState((prev,prop)=>({
            count:prev.count+1
        }));
    }

    render() {
        console.log("input render method");
      return (
        <div>
          <button onClick={this.increment}>Increment</button>
          <p>You have clicked{this.state.count}</p>
        </div>
      );
    }

    componentDidUpdate(){
        console.log("component did update");
    }

    componentDidMount(){
        console.log("component did mount");
    }

    shouldComponentUpdate(){
        return true;
    }

    componentWillUnmount(){

    }
}