import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import PassingProps from './PropsData/PassingProps';
import Child from './PropsData/Child';
import UpdateProps from './PropsData/UpdateProps';
import Childd from './PropsData/Childd';
import ProppDefault from './PropsData/ProppDefault';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <PassingProps /> */}
    {/* <Child /> */}
    {/* <UpdateProps/> */}
    {/* <Childd /> */}
    < ProppDefault  name="Laptop" price={45000}/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
