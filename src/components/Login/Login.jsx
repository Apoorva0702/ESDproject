import React from 'react';
import './Login.css';
import { startLogin } from '../../api/api';

export default function Login() {
  return (
    <div className="login-wrap">
      <div className="left-panel">
        <h1>Placement Portal</h1>
        <p className="muted">Sign in with your official Google account</p>

        <div className="roles-list">
          <button className="role-btn" onClick={() => window.location.href = 'http://localhost:8080/login'}>
            <div className="role-text">Sign in with Google</div>
            <div className="role-arrow">→</div>
          </button>
        </div>
      </div>

      <div className="right-panel">
        <div className="welcome">
          <img src="/logo.png" alt="IIITB Logo" className="logo" />
          <h2>Welcome to the IIIT Bangalore Placement Offer Portal</h2>
        </div>
      </div>
    </div>
  );
}
