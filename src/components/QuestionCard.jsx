import React, { useState } from 'react';

const QuestionCard = ({ 
  question, 
  category, 
  currentNumber, 
  totalQuestions, 
  onAnswer, 
  selectedAnswer,
  onContinue,
  isLastQuestion
}) => {
  const [showValidation, setShowValidation] = useState(false);

  
  const decodeHtml = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  
  const cleanCategory = (cat) => {
    return cat.replace(/^(Entertainment:|Science:|History:|Mythology:|Celebrities:|General Knowledge:)/, '').trim();
  };

  const handleContinueClick = () => {
    if (!selectedAnswer) {
      setShowValidation(true);
    } else {
      setShowValidation(false);
      onContinue();
    }
  };

  const handleAnswerClick = (answer) => {
    onAnswer(answer);
    setShowValidation(false); 
  };

  return (
    <div className="quiz-container">
      
      <div className="progress-indicator">
        {currentNumber}/{totalQuestions} <span className="category-bracket">({cleanCategory(category)})</span>
      </div>
      
      <div className="question-container">
        <h2 className="quiz-question">
          {decodeHtml(question)}
        </h2>
      </div>
      
    
      <div className="answers-container">
        <button 
          className={`answer-btn true-btn ${selectedAnswer === 'True' ? 'selected' : ''}`}
          onClick={() => handleAnswerClick('True')}
        >
          <span className="btn-icon">✔</span> True
        </button>
        <button 
          className={`answer-btn false-btn ${selectedAnswer === 'False' ? 'selected' : ''}`}
          onClick={() => handleAnswerClick('False')}
        >
          <span className="btn-icon">✕</span> False
        </button>
      </div>
      
      
      {showValidation && (
        <div className="validation-message">
           Please, answer this question
        </div>
      )}
      
      <div className="continue-section">
        <button 
          className="continue-btn"
          onClick={handleContinueClick}
        >
          {isLastQuestion ? 'SUBMIT' : 'CONTINUE'}
          <span className="arrow-circle">
            <span className="arrow-icon">→</span>
          </span>
        </button>
      </div>
    </div>
  );
};
 
export default QuestionCard;