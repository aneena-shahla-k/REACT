import React from 'react'
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export default function Toast() {
    const notify = () => toast.success('This is a success toast!',{
        position: "top-right",
        autoClose: 3000, //milliseconds
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
    });

    const error = () => toast.error('This is an error toast!',{
        position: "top-right",
        autoClose: 3000, //milliseconds
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
    });

    const info = () => toast.info('This is an info toast!',{
        position: "top-right",
        autoClose: 3000, //milliseconds
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
    });

    const warning = () => toast.warning('This is a warning toast!',{
        position: "top-right",
        autoClose: 3000, //milliseconds
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
    });


  return (
    <div>
        <h1>React Toastify Example</h1>
        <button onClick={notify}>Show Toast</button>
        <button onClick={error}>Error Toast</button>
        <button onClick={info}>Info Toast</button>
        <button onClick={warning}>Warning Toast</button>

        {/* Place this once in your app (eg: root component) */}
        < ToastContainer />
    </div>
  )
}
