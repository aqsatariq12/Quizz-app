import React, { useState, useEffect } from 'react';
import './App.css';

const questions = [
  {
    question: 'What does HTML stand for?',
    option1: 'Hyperlinks and Text Markup Language',
    option2: 'Hypertext Markup Language',
    option3: 'Home Tool Markup Language',
    correctOption: "Hypertext Markup Language"
  },
  {
    question: 'Who is making the Web standards?',
    option1: 'Google',
    option2: 'The World Wide Web Consortium',
    option3: 'Microsoft',
    correctOption: "The World Wide Web Consortium"
  },
  {
    question: 'Choose the correct HTML element for the largest heading:',
    option1: '<heading>',
    option2: '<h6>',
    option3: '<h1>',
    correctOption: "<h1>"
  },
  {
    question: 'What is the correct HTML element for inserting a line break?',
    option1: '<linebreak>',
    option2: '<br>',
    option3: '<break>',
    correctOption: "<br>"
  },
  {
    question: 'What is the correct HTML for adding a background color?',
    option1: '<body bg="yellow">',
    option2: '<background>yellow</background>',
    option3: '<body style="background-color:yellow;">',
    correctOption: '<body style="background-color:yellow;">'
  },
  {
    question: 'Choose the correct HTML element to define important text:',
    option1: '<strong>',
    option2: '<b>',
    option3: '<i>',
    correctOption: '<strong>'
  },
  {
    question: 'Choose the correct HTML element to define emphasized text:',
    option1: '<italic>',
    option2: '<i>',
    option3: '<em>',
    correctOption: "<em>"
  },
  {
    question: 'What is the correct HTML for creating a hyperlink?',
    option1: '<a>http://www.w3schools.com</a>',
    option2: '<a href="http://www.w3schools.com">W3Schools</a>',
    option3: '<a url="http://www.w3schools.com">W3Schools.com</a>',
    correctOption: '<a href="http://www.w3schools.com">W3Schools</a>'
  },
  {
    question: 'Which character is used to indicate an end tag?',
    option1: '*',
    option2: '/',
    option3: '<',
    correctOption: "/"
  }
];

function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (hasStarted && !showResult && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      handleNext();
    }
  }, [timeLeft, index, hasStarted, showResult]);

  const handleOptionClick = (selected) => {
    if (selected === questions[index].correctOption) {
      setScore(score + 1);
    }
    handleNext();
  };

  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex(index + 1);
      setTimeLeft(20);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setIndex(0);
    setScore(0);
    setTimeLeft(20);
    setShowResult(false);
    setHasStarted(false);
  };

  const startQuiz = () => {
    setHasStarted(true);
  };

  return (
    <div className="quiz-container">
      {!hasStarted ? (
        <div className="start-screen">
          <h1>🚀 Welcome to the HTML Mastery Quiz</h1>
          <p>Test your knowledge of HTML basics in a timed challenge!</p>
          <ul>
            <li>✅ 9 carefully selected questions</li>
            <li>⏳ 20 seconds per question</li>
            <li>📊 Score shown at the end</li>
          </ul>
          <button className="start-btn" onClick={startQuiz}>Start Quiz</button>
        </div>
      ) : !showResult ? (
        <div className="question-card">
          <h2 className="question">{questions[index].question}</h2>
          <div className="options">
            <button onClick={() => handleOptionClick(questions[index].option1)}>{questions[index].option1}</button>
            <button onClick={() => handleOptionClick(questions[index].option2)}>{questions[index].option2}</button>
            <button onClick={() => handleOptionClick(questions[index].option3)}>{questions[index].option3}</button>
          </div>
          <div className="timer">⏰ {timeLeft} seconds</div>
          <div className="progress">Question {index + 1} / {questions.length}</div>
        </div>
      ) : (
        <div className="result">
          <h2>Quiz Completed ✅</h2>
          <p>Your Score: {score} / {questions.length}</p>
          <button className="restart-btn" onClick={restartQuiz}>🔄 Restart Quiz</button>
        </div>
      )}
    </div>
  );
}


export default App;
