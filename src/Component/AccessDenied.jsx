import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AccessDenied.css';

const AccessDenied = () => {
  const navigate = useNavigate();

  return (
    <div className="access-container">
      <div className="access-card">
        <h1>Access Denied</h1>
        <p>You cannot access this page directly without completing the quiz or accepting the rules.</p>
        <button className="home-button" onClick={() => navigate('/')}>
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default AccessDenied;
