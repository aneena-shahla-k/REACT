import React, { Component } from 'react'
import Child from './Child';

export default class PassingProps extends Component {
  render() {
    return (
      <div>
        <h2>Parent Component</h2>
     

    {/* Passing Props  */}
    <Child username="abc" age={25}/>
     </div>
    );
  }
}
