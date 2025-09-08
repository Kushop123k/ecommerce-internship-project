import React, { useContext } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import AuthContext from './context/AuthContext.jsx';

// Import Pages and Components
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SingupPage.jsx';
import CartPage from './pages/CartPage.jsx';
import Navbar from './components/Navbar.jsx';

// Import CSS for styling
import './App.css'; 

// A wrapper for protected routes
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useContext(AuthContext);
  if (loading) return <div>Loading...</div>; // Or a spinner component
  return isAuthenticated ? children : <Navigate to="/login" />;
};


function App() {
  return (
    <Router>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route 
            path="/cart" 
            element={
              <PrivateRoute>
                <CartPage />
              </PrivateRoute>
            } 
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;