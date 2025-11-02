import React from 'react';
import ReactDOM from 'react-dom/client'; //// <-- Note the '/client'
import './index.css';
import App from './App';

//// 1. Get the root element
const rootElement = document.getElementById('root');

//// 2. Create a root
const root = ReactDOM.createRoot(rootElement);

//// 3. Render your app
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
