import React, { Component } from 'react'

export default class FormExample extends Component {
    constructor(props){
        super(props);
        this.state = {
            username: "",
            password: ""
        };

    }

    handleChange = (event) => {
        this.setState({
            [event.target.name]: event.target.value
        });
    };
  render() {
    return (
      <div>
        <input
            type='text'
            name="username"
            onChange={this.handleChange}
            placeholder='Username'
        />
        <input
            type="password"
            name="password"
            onChange={this.handleChange}
            placeholder="Password"
        />

        <h3>Username: {this.state.username}</h3>
         <h3>Password: {this.state.password}</h3>
      </div>
    );
  }
}
