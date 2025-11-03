// src/OTPVerification.jsx
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const OTPVerification = ({ setIsLoggedIn }) => {
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const mobile = location.state?.mobile;
  
  // REQUIRED STATIC OTP (123456)
  const STATIC_OTP = '123456'; 

  if (!mobile) {
      navigate('/', { replace: true });
      return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp === STATIC_OTP) {
      
      setIsLoggedIn(true); 
      navigate('/restaurants', { replace: true }); 
    } else {
      alert('❌ Invalid OTP. Please use: 123456');
    }
  };

  return (
    <div className="auth-card">
      <h2>Verify Code</h2>
      <p>Enter the code sent to *{mobile}*</p>
      <form onSubmit={handleSubmit}>
        <label>OTP (Static: 123456)</label>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 123456"
          maxLength="6"
          required
        />
        <button type="submit">Verify & Login</button>
      </form>
    </div>
  );
};

export default OTPVerification;