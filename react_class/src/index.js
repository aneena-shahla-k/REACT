import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Class_component from './Class_component';
import Controlledcomponent from './Controlledcomponent';
import Uncontrolledcomponents from './Uncontrolledcomponent';
import Higher_order_component from './Higher_order_component';
import Functionalcomponent from './Functional_component';
import Mount from './Mount';
import Category from './Category';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* < Class_component /> */}
    {/* < Controlledcomponent /> */}
    < Uncontrolledcomponents />
    {/* < Higher_order_component /> */}
    {/* < Functionalcomponent /> */}
    {/* < Mount /> */}
    {/* < Category /> */}
  </React.StrictMode>
);

reportWebVitals();
