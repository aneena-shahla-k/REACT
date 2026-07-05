import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Example1 from './Example1';
import Example2 from './Example2.tsx';
import Example3 from './Example3.tsx';
import Card from './Card.tsx';
import Pagination from '@mui/material/Pagination';
import SpeedDial from '@mui/material/SpeedDial';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* < Example1 /> */}
    < Example2 />
    {/* < Example3 /> */}
    {/* < Card /> */}
    {/* < Pagination /> */}
    {/* < SpeedDial /> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
