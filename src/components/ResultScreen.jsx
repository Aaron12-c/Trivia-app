import React from 'react';

const ResultScreen = ({ score, totalQuestions, results, onPlayAgain }) => {
 
  const decodeHtml = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  const percentage = Math.round((score / totalQuestions) * 100);


  const getScoreFeedback = () => {
    if (percentage === 100) {
      return {
        emoji: '🏆🌟',
        message: 'Perfect Score! Genius!'
      };
    } else if (percentage >= 80) {
      return {
        emoji: '🎉👏',
        message: 'Great Job! Almost Perfect!'
      };
    } else if (percentage >= 60) {
      return {
        emoji: '👍😊',
        message: 'Good Effort! Well Done!'
      };
    } else if (percentage >= 40) {
      return {
        emoji: '📚💪',
        message: 'Keep Practicing! You\'ll Get Better!'
      };
    } else if (percentage >= 20) {
      return {
        emoji: '🤔📝',
        message: 'Nice Try! Keep Learning!'
      };
    } else {
      return {
        emoji: '💪🌱',
        message: 'Every Expert Was Once a Beginner!'
      };
    }
  };

  const feedback = getScoreFeedback();

  return (
    <div className="result-screen">
      <div className="result-container">
        <div className="result-header">
          <h1 className="result-title">You Scored</h1>
          <div className="result-divider"></div>
        </div>

        <div className="score-display">
          <div className="score-emoji">{feedback.emoji}</div>
          <div className="score-message">{feedback.message}</div>
          <div className="score-details">
            <span className="score-number">{score}</span>
            <span className="score-total">/{totalQuestions}</span>
            <span className="score-percentage">({percentage}%)</span>
          </div>
        </div>

        <div className="answers-list">
          {results.map((result, index) => (
            <div 
              key={index} 
              className={`answer-item ${result.isCorrect ? 'correct' : 'incorrect'}`}
            >
              <p className="answer-question">{decodeHtml(result.question)}</p>
              <div className="answer-footer">
                <span className={`answer-text ${result.isCorrect ? 'correct' : 'incorrect'}`}>
                  <span className="answer-emoji">
                    {result.isCorrect ? '✅' : '❌'}
                  </span>
                  Your Answer: {result.userAnswer}
                </span>
              </div>
            </div>
          ))}
        </div>

        <button className="play-again-btn" onClick={onPlayAgain}>
          <span className="restart-icon">↻</span> TRY AGAIN
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;