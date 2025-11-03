// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import OTPVerification from './OTPVerification';
import RestaurantList from './RestaurantList';
import RestaurantDetail from './RestaurantDetail';
import './index.css'; // Make sure your styles are imported here

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Component to handle protected routes
  const ProtectedRoute = ({ element: Element, ...rest }) => {
    return isLoggedIn ? (
      <Element {...rest} />
    ) : (
      <Navigate to="/" replace />
    );
  };

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/otp" element={<OTPVerification setIsLoggedIn={setIsLoggedIn} />} />
          
          {/* Protected Routes */}
          <Route 
            path="/restaurants" 
            element={<ProtectedRoute element={RestaurantList} />} 
          />
          <Route 
            path="/restaurant/:id" 
            element={<ProtectedRoute element={RestaurantDetail} />} 
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;