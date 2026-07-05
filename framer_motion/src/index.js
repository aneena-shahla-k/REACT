import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Framer from './Framer';
import Example from './Example.tsx';
import Vegetables from './Vegetables.tsx';
import Example2 from './Example2.js';
import Example3 from './Example3.js';
import TransitionOptions from './Example2.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* < App />
    < Framer /> */}
    {/* < Example /> */}
    {/* < Example2 /> */}
    {/* < TransitionOptions /> */}
    {/* < Example3 /> */}
    < Vegetables />

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
