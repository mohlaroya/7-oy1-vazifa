import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import MainContext from './context/MainContext.jsx'; 
import './index.css';

const rootElement = document.getElementById('root');

createRoot(rootElement).render(
  <React.StrictMode>
    <MainContext>
      <App />
    </MainContext>
  </React.StrictMode>
);
