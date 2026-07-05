import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import PassState from './components/PassState';
import Display from './components/Display';
import SetState from './components/SetState';
import Child from './components/Child';
import PassFunction from './components/PassFunction';
import FormExample from './components/FormExample';
import Counter from './components/Counter';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    < PassState />
    {/* < Display /> */}
    {/* < SetState /> */}
    {/* < PassFunction /> */}
    {/* < Child /> */}
    {/* <FormExample/> */}
    {/* < Counter/> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
