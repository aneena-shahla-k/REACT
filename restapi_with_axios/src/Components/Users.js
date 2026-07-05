import React, { useState } from 'react'
import axios from 'axios';

export default function Users() {
    const [data,setData]=useState([]);

    const fetchusers= async () =>{
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
        setData(response.data);
    }
  return (
    <>
        <div className='users'>Users List</div>
            <div className=''>
                <button onClick={fetchusers} >GetUsers</button>

                {
                    data.map(users=>(
                        <div key={users.id}>
                            {users.name}
                            <p>{users.email}</p>
                            <p style={{color:"red"}}>{users.address.street}</p>
                        </div>
                    ))
                }
            </div>
    </>
  )
}
