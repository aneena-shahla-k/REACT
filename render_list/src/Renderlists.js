import React, { Component } from 'react'

export default class Renderlists extends Component {
    constructor(props){
        super(props);
        this.state={
            items:["apple", "orange", "pineapple", "grapes"],

            // create array like object
            users:[
                {name: "John", age:29},
                {name: "Sam", age:24},
                {name: "Peter", age:23}
            ]

        };
    }
  render() {
        // let lis=this.state.items.map(function(itm,k){
        //     return <li>{itm}</li>
        // })
    return (
      <div>
        <ul>
            {this.state.items.map((itm,k)=><li key={k}>{itm}</li>)}
        </ul>

        <table>
            <tr>
                <td>Name</td>
                <td>Age</td>
            </tr>
            {
                this.state.users.map((itm,k)=>{
                    return(
                        <tr>
                            <td>{itm.name}</td>
                            <td>{itm.age}</td>
                        </tr>
                    )
                })
            }
        </table>
      </div>
    )
  }
}
