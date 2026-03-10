import React from 'react';
import './AccessDenied.css';
import { clearLocalAuth } from '../../utils/auth';
import { doLogout } from '../../api/api';
import { useNavigate } from 'react-router-dom';

export default function AccessDenied(){
  const nav = useNavigate();
  function logout(){
    doLogout().finally(()=>{ clearLocalAuth(); nav('/login'); });
  }
  return (
    <div className="denied-wrap">
      <div className="denied-box">
        <h1>Access Denied</h1>
        <p>Your account doesn't have permission to access the outreach dashboard.</p>
        <div className="denied-actions">
          <button className="btn" onClick={logout}>Logout</button>
        </div>
      </div>
    </div>
  );
}
