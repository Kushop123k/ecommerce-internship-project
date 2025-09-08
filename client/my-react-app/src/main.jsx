import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx'; // Make sure this path is correct
import './App.css'; // Assuming your CSS is here

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* This AuthProvider MUST wrap your App component */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);