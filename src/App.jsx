import React, { useState, useEffect, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuestionCard from './components/QuestionCard';
import ResultScreen from './components/ResultScreen';
import './index.css';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [initialLoad, setInitialLoad] = useState(true);
  useEffect(() => {
    const prefetchQuestions = async () => {
      try {
        const response = await fetch('https://opentdb.com/api.php?amount=10&difficulty=hard&type=boolean');
        const data = await response.json();
        if (data.response_code === 0) {
          sessionStorage.setItem('prefetchedQuestions', JSON.stringify(data.results));
        }
      // eslint-disable-next-line no-unused-vars
      } catch (err) {
        console.log('Prefetch failed, will fetch on begin');
      }
    };
    
    prefetchQuestions();
  }, []);

  useEffect(() => {
    const savedState = localStorage.getItem('triviaAppState');
    if (savedState) {
      try {
        const {
          currentScreen,
          questions,
          currentQuestionIndex,
          userAnswers,
          score,
          selectedAnswer
        } = JSON.parse(savedState);
        
        setCurrentScreen(currentScreen || 'welcome');
        setQuestions(questions || []);
        setCurrentQuestionIndex(currentQuestionIndex || 0);
        setUserAnswers(userAnswers || []);
        setScore(score || 0);
        setSelectedAnswer(selectedAnswer || null);
      } catch (err) {
        console.error('Error loading state:', err);
        localStorage.removeItem('triviaAppState');
      }
    }
    setInitialLoad(false);
  }, []);
  useEffect(() => {
    if (!initialLoad) {
      const state = {
        currentScreen,
        questions,
        currentQuestionIndex,
        userAnswers,
        score,
        selectedAnswer
      };
      
      if (questions.length > 0 || currentScreen !== 'welcome' || userAnswers.length > 0) {
        localStorage.setItem('triviaAppState', JSON.stringify(state));
      }
    }
  }, [currentScreen, questions, currentQuestionIndex, userAnswers, score, selectedAnswer, initialLoad]);
  useEffect(() => {
    const handlePopState = () => {
      if (currentScreen === 'quiz' && questions.length > 0) {
        if (window.confirm('Are you sure you want to leave? Your progress will be lost.')) {
          handleGoHome();
        } else {
          window.history.pushState(null, '', window.location.pathname);
        }
      } else if (currentScreen === 'result') {
        handlePlayAgain();
      }
    };

    window.addEventListener('popstate', handlePopState);
    if (!initialLoad) {
      window.history.pushState(null, '', window.location.pathname);
    }

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [currentScreen, questions, initialLoad]);

  const fetchQuestions = async () => {
    setLoading(true);
    setError(null);
    
    try {
      
      const prefetched = sessionStorage.getItem('prefetchedQuestions');
      
      if (prefetched) {
        const prefetchedQuestions = JSON.parse(prefetched);
        if (prefetchedQuestions && prefetchedQuestions.length > 0) {
          setQuestions(prefetchedQuestions);
          setCurrentScreen('quiz');
          setCurrentQuestionIndex(0);
          setSelectedAnswer(null);
          setUserAnswers([]);
          setScore(0);
          setLoading(false);
          
          sessionStorage.removeItem('prefetchedQuestions');
          window.history.pushState({ screen: 'quiz' }, '', window.location.pathname);
          return;
        }
      }
    
      const response = await fetch('https://opentdb.com/api.php?amount=10&difficulty=hard&type=boolean');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.response_code === 0 && data.results && data.results.length > 0) {
        setQuestions(data.results);
        setCurrentScreen('quiz');
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setUserAnswers([]);
        setScore(0);
        
        window.history.pushState({ screen: 'quiz' }, '', window.location.pathname);
      } else {
        setError('Failed to load questions. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBegin = () => {
    setLoading(true);
    setTimeout(fetchQuestions, 10);
  };

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleContinue = () => {
    if (!selectedAnswer || !questions[currentQuestionIndex]) return;
    
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correct_answer;
    
    const newUserAnswers = [...userAnswers, {
      question: currentQuestion.question,
      userAnswer: selectedAnswer,
      correctAnswer: currentQuestion.correct_answer,
      isCorrect
    }];
    
    setUserAnswers(newUserAnswers);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      
      setCurrentScreen('result');
      window.history.pushState({ screen: 'result' }, '', window.location.pathname);
    }
  };

  const handlePlayAgain = () => {
    localStorage.removeItem('triviaAppState');
    setCurrentScreen('welcome');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setUserAnswers([]);
    setScore(0);
    setError(null);
    
    window.history.pushState({ screen: 'welcome' }, '', window.location.pathname);
  };

  const handleGoHome = useCallback(() => {
    localStorage.removeItem('triviaAppState');
    setCurrentScreen('welcome');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setUserAnswers([]);
    setScore(0);
    setError(null);
  }, []);

 
  if (initialLoad) {
    return null;
  }

  return (
    <>
      <nav className="navbar">
        TrivialApp
      </nav>
      
      <main className="quiz-main">
        
        {currentScreen === 'welcome' && !loading && !error && (
          <WelcomeScreen onBegin={handleBegin} />
        )}
        
        
        {loading && (
          <div className="quiz-container">
            <div className="progress-indicator">Loading...</div>
            <div className="question-container">
              <h2 className="quiz-question">Please wait while we load your questions</h2>
            </div>
            <div className="answers-container">
              <button className="answer-btn true-btn" disabled>True</button>
              <button className="answer-btn false-btn" disabled>False</button>
            </div>
            <div className="continue-section">
              <button className="continue-btn" disabled>CONTINUE →</button>
            </div>
          </div>
        )}

       
        {error && (
          <div className="quiz-container">
            <div className="progress-indicator">Error</div>
            <div className="question-container">
              <h2 className="quiz-question">{error}</h2>
            </div>
            <div className="answers-container">
              <button className="answer-btn true-btn" onClick={fetchQuestions}>Try Again</button>
              <button className="answer-btn false-btn" onClick={handlePlayAgain}>Home</button>
            </div>
          </div>
        )}
        
        
        {currentScreen === 'quiz' && !loading && !error && questions.length > 0 && (
          <QuestionCard
            question={questions[currentQuestionIndex]?.question || ''}
            category={questions[currentQuestionIndex]?.category || ''}
            currentNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
            selectedAnswer={selectedAnswer}
            onContinue={handleContinue}
            isLastQuestion={currentQuestionIndex + 1 === questions.length} 
          />
        )}
        
       
        {currentScreen === 'result' && (
          <ResultScreen
            score={score}
            totalQuestions={questions.length}
            results={userAnswers}
            onPlayAgain={handlePlayAgain}
          />
        )}
      </main>
    </>
  );
};

export default App;