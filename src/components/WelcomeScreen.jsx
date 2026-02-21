import React from 'react';
import welcomeImage from '../assets/image.svg';

const WelcomeScreen = ({ onBegin }) => {
  return (
    <div className="welcome-screen">
      <div className="welcome-card">
       
        <div className="welcome-image-container">
          <img 
            src={welcomeImage} 
            alt="Trivia App Logo" 
            className="welcome-image" 
          />
        </div>
        
        
        <div className="welcome-divider"></div>
        <h2 className="welcome-subtitle">Welcome to the Trivia Challenge</h2>
        <p className="welcome-text">
          You will be presented with 10 True or False questions
        </p>
        <p className="welcome-question">Can you score 100%?</p>
        <button className="welcome-button" onClick={onBegin}>
          BEGIN
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;