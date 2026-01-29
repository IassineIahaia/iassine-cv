import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // opcional, você pode criar depois
import CVEditor from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <CVEditor />
  </React.StrictMode>
);
