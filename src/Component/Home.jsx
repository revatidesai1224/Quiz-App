import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const handleStartClick = () => {
    navigate('/quiz');
  };

  return (
    <div className="home-container">
      <div className="home-card">
        <h1>Welcome to the Quiz Dashboard 🎯</h1>
        <p>Test your knowledge across various topics!</p>

        <div className="home-info">
          <ul>
            <li>📚 Multiple-choice questions</li>
            <li>⏳ Timed questions (1 minute each)</li>
            <li>📈 Track your score live</li>
            <li>🔐 Lock after submission</li>
            <li>📊 Progress bar and navigation buttons</li>
          </ul>
        </div>

        <button className="start-btn" onClick={handleStartClick}>
          Start Quiz
        </button>

        <p className="home-note">Or click “Quiz” in the navbar to get started.</p>
      </div>
    </div>
  );
};

export default Home;
