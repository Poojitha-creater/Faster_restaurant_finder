
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [mobile, setMobile] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mobile.length === 10 && /^\d+$/.test(mobile)) {
      navigate('/otp', { state: { mobile } });
    } else {
      alert('Please enter a valid 10-digit mobile number.');
    }
  };

  return (
    <div className="auth-card">
      <h2>👋 Welcome to Fastor</h2>
      <form onSubmit={handleSubmit}>
        <label>Mobile Number</label>
        <input
          type="tel"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="e.g., 9876543210"
          maxLength="10"
          required
        />
        <button type="submit">Get OTP</button>
      </form>
    </div>
  );
};

export default Login;