import React    from 'react';
import ReactDOM from 'react-dom/client';
import App      from './App';
import './index.css';
const saved = JSON.parse(localStorage.getItem('finance-os-store') || '{}');
if (saved?.state?.darkMode) document.documentElement.classList.add('dark');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
);
