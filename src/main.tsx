import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // Tailwind or global CSS

// Create React root
const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

const root = ReactDOM.createRoot(rootElement);

// Render App
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Optional: Google Analytics or other scripts can be loaded here
